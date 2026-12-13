import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  createUserWithEmailAndPassword,
  onIdTokenChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from "firebase/auth";
import { get, onValue, ref, serverTimestamp, set } from "firebase/database";
import { auth, realtimeDb } from "@/lib/firebase";

export type SubscriptionTier =
  "individual" | "showroom" | "basic" | "pro" | "dealer" | null;
export type UserProfile = {
  id: string;
  phone: string;
  first_name: string;
  last_name: string;
  subscription_status: "trial" | "active" | "pending" | "locked" | "expired";
  subscription_tier: SubscriptionTier;
  subscription_until: string | null;
  trial_started_at: string;
  is_banned: boolean;
  is_showroom?: boolean;
  is_verified?: boolean;
  verification_status?: string;
  role: "admin" | "user";
  created_at: string;
};
export type SessionUser = { id: string; uid: string; phone: string };
type AuthState = {
  user: SessionUser | null;
  profile: UserProfile | null;
  isAdmin: boolean;
  loading: boolean;
  access: "trial" | "active" | "pending" | "locked";
  hoursLeft: number;
  signIn: (
    email: string,
    password: string,
  ) => Promise<{ user: { uid: string }; isAdmin: boolean }>;
  resetPassword: (email: string) => Promise<void>;
  signUp: (
    email: string,
    password: string,
    data: { first_name: string; last_name: string; phone: string },
  ) => Promise<{ user: { uid: string } }>;
  signOut: () => Promise<void>;
  reloadProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

function parseProfile(
  uid: string,
  value: Record<string, unknown>,
): UserProfile {
  const dateString = (v: unknown) =>
    typeof v === "number"
      ? new Date(v).toISOString()
      : typeof v === "string"
        ? v
        : "";
  return {
    ...value,
    id: uid,
    phone: typeof value.phone === "string" ? value.phone : "",
    first_name: typeof value.first_name === "string" ? value.first_name : "",
    last_name: typeof value.last_name === "string" ? value.last_name : "",
    subscription_status:
      value.subscription_status === "active" ||
      value.subscription_status === "pending" ||
      value.subscription_status === "trial"
        ? value.subscription_status
        : "locked",
    subscription_tier:
      value.subscription_tier === "basic" ||
      value.subscription_tier === "pro" ||
      value.subscription_tier === "dealer"
        ? value.subscription_tier
        : null,
    subscription_until:
      typeof value.subscription_expires_at === "number" &&
      Number.isFinite(value.subscription_expires_at)
        ? new Date(value.subscription_expires_at).toISOString()
        : null,
    trial_started_at: dateString(value.trial_started_at),
    is_banned: value.is_banned === true,
    role: value.role === "admin" && value.is_banned !== true ? "admin" : "user",
    created_at: dateString(value.created_at),
  } as UserProfile;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [uid, setUid] = useState<string | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const attemptedLegacyClaims = useRef(new Set<string>());
  const [hasAdminClaim, setHasAdminClaim] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    try {
      window.localStorage.removeItem("gal:session");
    } catch {
      /* Storage may be unavailable. */
    }
    if (!auth) {
      setLoading(false);
      return;
    }
    let unsubscribeProfile: (() => void) | undefined;
    const unsubscribeAuth = onIdTokenChanged(
      auth,
      (firebaseUser) => {
        unsubscribeProfile?.();
        setProfile(null);
        if (!firebaseUser || firebaseUser.isAnonymous) {
          setUid(null);
          setHasAdminClaim(false);
          setLoading(false);
          return;
        }
        const currentUid = firebaseUser.uid;
        setHasAdminClaim(false);
        void firebaseUser
          .getIdTokenResult()
          .then((token) => {
            if (auth.currentUser?.uid === currentUid) {
              setHasAdminClaim(token.claims.admin === true);
            }
            const isVerifiedLogin =
              token.claims.email_verified === true ||
              typeof token.claims.phone_number === "string";
            if (
              isVerifiedLogin &&
              !attemptedLegacyClaims.current.has(currentUid)
            ) {
              attemptedLegacyClaims.current.add(currentUid);
              void firebaseUser
                .getIdToken()
                .then((idToken) =>
                  fetch("/api/legacy-claim", {
                    method: "POST",
                    headers: { Authorization: `Bearer ${idToken}` },
                  }),
                )
                .then(async (response) => {
                  if (!response) return;
                  if (response.status >= 500 || response.status === 401) {
                    attemptedLegacyClaims.current.delete(currentUid);
                    return;
                  }
                  if (response.ok) {
                    const result = await response.json().catch(() => null);
                    if (result?.status === "admin-flow-required") {
                      attemptedLegacyClaims.current.delete(currentUid);
                    }
                  }
                })
                .catch(() => {
                  attemptedLegacyClaims.current.delete(currentUid);
                });
            }
          })
          .catch(() => {
            if (auth.currentUser?.uid === currentUid) setHasAdminClaim(false);
          });
        setUid(currentUid);
        if (!realtimeDb) {
          setLoading(false);
          return;
        }
        setLoading(true);
        unsubscribeProfile = onValue(
          ref(realtimeDb, `users/${currentUid}`),
          (snapshot) => {
            setProfile(
              snapshot.exists()
                ? parseProfile(currentUid, snapshot.val())
                : null,
            );
            setLoading(false);
          },
          () => {
            setProfile(null);
            setLoading(false);
          },
        );
      },
      () => {
        setUid(null);
        setProfile(null);
        setHasAdminClaim(false);
        setLoading(false);
      },
    );
    return () => {
      unsubscribeProfile?.();
      unsubscribeAuth();
    };
  }, []);
  const signIn = useCallback(async (email: string, password: string) => {
    if (!auth) throw new Error("service-unavailable");
    const credential = await signInWithEmailAndPassword(
      auth,
      email.trim(),
      password,
    );
    const token = await credential.user.getIdTokenResult();
    let isAdmin = token.claims.admin === true;
    if (isAdmin && realtimeDb) {
      try {
        const snapshot = await get(
          ref(realtimeDb, `users/${credential.user.uid}`),
        );
        isAdmin =
          snapshot.exists() &&
          parseProfile(credential.user.uid, snapshot.val()).role === "admin";
      } catch {
        isAdmin = false;
      }
    }
    return { user: { uid: credential.user.uid }, isAdmin };
  }, []);
  const resetPassword = useCallback(async (email: string) => {
    if (!auth) throw new Error("service-unavailable");
    try {
      await sendPasswordResetEmail(auth, email.trim());
    } catch (error: unknown) {
      const code =
        typeof error === "object" && error !== null && "code" in error
          ? error.code
          : undefined;
      if (code !== "auth/user-not-found" && code !== "auth/user-disabled")
        throw error;
    }
  }, []);
  const signUp = useCallback(
    async (
      email: string,
      password: string,
      data: { first_name: string; last_name: string; phone: string },
    ) => {
      if (!auth || !realtimeDb) throw new Error("service-unavailable");
      const firstName = data.first_name.trim();
      const lastName = data.last_name.trim();
      const phone = data.phone.trim();
      if (
        !firstName ||
        !lastName ||
        firstName.length > 80 ||
        lastName.length > 80 ||
        phone.length > 30
      )
        throw new Error("invalid-profile");
      const credential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );
      const userRef = ref(realtimeDb, `users/${credential.user.uid}`);
      try {
        await set(userRef, {
          id: credential.user.uid,
          phone,
          first_name: firstName,
          last_name: lastName,
          subscription_status: "trial",
          trial_started_at: serverTimestamp(),
          is_banned: false,
          role: "user",
          created_at: serverTimestamp(),
        });
        await set(ref(realtimeDb, `publicProfiles/${credential.user.uid}`), {
          first_name: firstName,
          last_name: lastName,
          phone,
        });
      } catch {
        await firebaseSignOut(auth);
        throw new Error("profile-setup-failed");
      }
      return { user: { uid: credential.user.uid } };
    },
    [],
  );
  const signOut = useCallback(async () => {
    if (auth) await firebaseSignOut(auth);
  }, []);
  const reloadProfile = useCallback(async () => {
    if (!uid || !realtimeDb) return;
    const [snapshot, token] = await Promise.all([
      get(ref(realtimeDb, `users/${uid}`)),
      auth?.currentUser?.getIdTokenResult(true),
    ]);
    setProfile(snapshot.exists() ? parseProfile(uid, snapshot.val()) : null);
    setHasAdminClaim(token?.claims.admin === true);
  }, [uid]);
  const isAdmin =
    hasAdminClaim && profile?.role === "admin" && !profile.is_banned;
  let access: AuthState["access"] = "locked";
  let hoursLeft = 0;
  if (isAdmin) {
    access = "active";
  } else if (profile && !profile.is_banned) {
    const end =
      profile.subscription_status === "active"
        ? Date.parse(profile.subscription_until || "")
        : profile.subscription_status === "trial"
          ? Date.parse(profile.trial_started_at) + 72 * 60 * 60 * 1000
          : NaN;
    if (end > Date.now()) {
      access = profile.subscription_status === "active" ? "active" : "trial";
      hoursLeft = Math.ceil((end - Date.now()) / 3600000);
    } else if (profile.subscription_status === "pending") access = "pending";
  }
  const user = useMemo(
    () => (uid ? { id: uid, uid, phone: profile?.phone || "" } : null),
    [uid, profile?.phone],
  );
  const value = useMemo(
    () => ({
      user,
      profile,
      isAdmin,
      loading,
      access,
      hoursLeft,
      signIn,
      resetPassword,
      signUp,
      signOut,
      reloadProfile,
    }),
    [
      user,
      profile,
      isAdmin,
      loading,
      access,
      hoursLeft,
      signIn,
      resetPassword,
      signUp,
      signOut,
      reloadProfile,
    ],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
