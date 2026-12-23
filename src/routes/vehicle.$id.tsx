import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { formatDZD, formatDZDArabic } from "@/lib/format";
import { calculateDeal, calculateGrandScore } from "@/lib/pricing";
import { Flag, Calendar, Gauge, Fuel, Cog, Gavel, Phone, MessageCircle, Lock, Pencil, Trash2, MapPin, Crown, CircleCheck, RotateCcw, Star, TrendingDown, Heart, Eye, Bookmark } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { ChatDialog } from "@/components/ChatDialog";
import { AppointmentBooking } from "@/components/AppointmentBooking";
import { PremiumPaywallModal } from "@/components/PremiumPaywallModal";
import { ref, get, onValue, off, push, set, remove } from "firebase/database";
import { auth as firebaseAuth, FIREBASE_DATABASE_URL, getFirebaseActorId, realtimeDb } from "@/lib/firebase";
import { getFirebaseStore, normalizeVehicleImages } from "@/lib/firebase-data";
import { addVehicleComment, readVehicleFavoriteState, readVehicleLikeState, recordVehicleViewOnce, subscribeVehicleComments, type VehicleComment } from "@/lib/vehicle-engagement";
import { isVerifiedShowroom } from "@/lib/listing-interactions";

function normalizeAlgPhone(raw: string): string {
  const digits = (raw ?? "").replace(/\D/g, "");
  if (digits.startsWith("213")) return `+${digits}`;
  if (digits.startsWith("0")) return `+213${digits.slice(1)}`;
  return `+213${digits}`;
}

function toWhatsApp(raw: string): string {
  return normalizeAlgPhone(raw).replace(/\D/g, "");
}

export const Route = createFileRoute("/vehicle/$id")({
  component: VehicleDetail,
});

type Vehicle = {
  id: string;
  brand: string;
  model: string;
  title?: string;
  year: number;
  mileage: number;
  fuel_type: string;
  transmission: string;
  wilaya: string;
  phone: string;
  sellerPhone: string;
  sellerId: string;
  images: string[];
  video_url: string | null;
  price_type: "fixed" | "auction";
  fixed_price: number | null;
  starting_price: number | null;
  current_highest_bid: number | null;
  current_highest_bidder: string | null;
  auction_ends_at: string | null;
  status: string;
  description?: string;
  engine_type?: string;
  views?: number;
  previous_price?: number | null;
  [key: string]: unknown;
};

type OwnerProfile = {
  phone: string;
  first_name: string;
  last_name: string;
  showroom_name?: string;
  bio?: string;
  avatar_url?: string;
  subscription_status: string;
  subscription_until?: string;
  subscription_tier?: string;
  is_showroom?: boolean;
  is_verified?: boolean;
  verification_status?: string;
  instagram?: string;
};

function VehicleDetail() {
  const { id } = Route.useParams();
  const auth = useAuth();
  const user = auth?.user;
  const access = auth?.access ?? "locked";
  const [v, setV] = useState<Vehicle | null>(null);
  const [vehicleLoadError, setVehicleLoadError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [activeSlide, setActiveSlide] = useState(0);
  const [paywallOpen, setPaywallOpen] = useState(false);
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [reporting, setReporting] = useState(false);
  const [owner, setOwner] = useState<OwnerProfile | null>(null);
  const [allVehicles, setAllVehicles] = useState<any[]>([]);
  const [viewCount, setViewCount] = useState<number | null>(null);
  const [inquiryCount, setInquiryCount] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  const [commentOpen, setCommentOpen] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [commentSubmitting, setCommentSubmitting] = useState(false);
  const [comments, setComments] = useState<VehicleComment[]>([]);

  useEffect(() => {
    setActiveSlide(0);
    carouselApi?.scrollTo(0, true);
  }, [id, carouselApi]);

  useEffect(() => {
    if (!carouselApi) return;
    const syncSlide = () => setActiveSlide(carouselApi.selectedScrollSnap());
    syncSlide();
    carouselApi.on("select", syncSlide);
    carouselApi.on("reInit", syncSlide);
    return () => {
      carouselApi.off("select", syncSlide);
      carouselApi.off("reInit", syncSlide);
    };
  }, [carouselApi]);

  useEffect(() => {
    const database = realtimeDb;
    if (!id || !database || !firebaseAuth?.currentUser || firebaseAuth.currentUser.isAnonymous) {
      setViewCount(null);
      return;
    }
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;
    void getFirebaseActorId().then(async (actorId) => {
      if (cancelled) return;
      if (!actorId || firebaseAuth?.currentUser?.uid !== actorId) return;
      const viewsRef = ref(database, "vehicle_views");
      const handleViews = (snapshot: { val: () => unknown }) => {
        const raw = snapshot.val();
        const rows = raw && typeof raw === "object" ? Object.values(raw as Record<string, unknown>) : [];
        setViewCount(rows.filter((row) => (row as Record<string, unknown>)?.vehicle_id === id).length);
      };
      onValue(viewsRef, handleViews, (error) => {
        console.error("[v0] Vehicle views read failed", error);
        setViewCount(null);
      });
      unsubscribe = () => off(viewsRef, "value", handleViews);
      await recordVehicleViewOnce(id, actorId);
    }).catch((error) => console.error("[v0] Failed to record vehicle view", error));
    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [id, user?.uid]);

  useEffect(() => {
    if (!id || !realtimeDb || !firebaseAuth?.currentUser || firebaseAuth.currentUser.isAnonymous) {
      setComments([]);
      return;
    }
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;
    void getFirebaseActorId().then((actorId) => {
      if (cancelled) return;
      if (!actorId || firebaseAuth?.currentUser?.uid !== actorId) return;
      unsubscribe = subscribeVehicleComments(id, setComments, (error) => {
        console.error("[v0] Vehicle comments read failed", error);
        toast.error("تعذر تحميل التعليقات من قاعدة البيانات.");
      });
    }).catch((error) => {
      console.error("[v0] Failed to subscribe to vehicle comments", error);
      toast.error("تعذر تحميل التعليقات من قاعدة البيانات.");
    });
    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [id, user?.uid]);

  const submitComment = useCallback(async () => {
    const text = commentText.trim();
    const actorId = firebaseAuth?.currentUser?.uid;
    if (!id || !text || commentSubmitting) return;
    if (!actorId || !realtimeDb) {
      toast.error("يرجى تسجيل الدخول للمتابعة.");
      return;
    }

    setCommentSubmitting(true);
    try {
      const confirmedActorId = await getFirebaseActorId();
      if (confirmedActorId !== actorId || firebaseAuth?.currentUser?.uid !== actorId) throw new Error("Firebase authentication changed during comment submission");
      await addVehicleComment(id, actorId, text);
      setCommentText("");
    } catch (error) {
      console.error("[v0] Firebase comment write failed", error);
      toast.error("تعذر إرسال التعليق. تحقق من صلاحيات قاعدة البيانات ثم أعد المحاولة.");
    } finally {
      setCommentSubmitting(false);
    }
  }, [commentText, commentSubmitting, id]);

  // Inquiry counts use the Firebase compatibility layer; favorites use RTDB directly.
  useEffect(() => {
    if (!id) return;
    const client = getFirebaseStore();
    client?.from("vehicle_inquiries").select("vehicle_id", { count: "exact", head: true }).eq("vehicle_id", id).then(({ count }) => {
      if (count !== null && count !== undefined) setInquiryCount(count);
    }).catch(() => { /* non-blocking */ });

    const database = realtimeDb;
    if (!database || !firebaseAuth?.currentUser || firebaseAuth.currentUser.isAnonymous) {
      setIsFavorited(false);
      return;
    }
    let unsubscribe: (() => void) | undefined;
    let cancelled = false;
    void getFirebaseActorId().then((authenticatedUid) => {
      if (cancelled) return;
      const uid = firebaseAuth?.currentUser?.uid;
      if (!uid || uid !== authenticatedUid) return;
      const favoriteRef = ref(database, `vehicleFavorites/${id}/${uid}`);
      const listener = (snapshot: { exists: () => boolean }) => setIsFavorited(snapshot.exists());
      onValue(favoriteRef, listener, (error) => {
        console.error("[v0] Favorite status read failed", error);
        toast.error("تعذر قراءة حالة الحفظ. تحقق من صلاحيات قاعدة البيانات.");
      });
      unsubscribe = () => off(favoriteRef, "value", listener);
    }).catch((error) => console.error("[v0] Firebase sign-in failed", error));
    return () => { cancelled = true; unsubscribe?.(); };
  }, [id, user?.uid]);

  const recordInquiry = useCallback((type: "call" | "whatsapp" | "viber" | "chat") => {
    if (!id) return;
    const client = getFirebaseStore();
    if (!client) return;
    const inquirerId = user?.id ?? user?.phone ?? null;
    client.from("vehicle_inquiries").insert({ vehicle_id: id, inquirer_id: inquirerId, inquiry_type: type }).then(() => {
      setInquiryCount(prev => prev + 1);
    }).catch(() => { /* non-blocking */ });
  }, [id, user?.id, user?.phone]);

  const toggleFavorite = useCallback(async () => {
    const database = realtimeDb;
    if (!id || !database || !firebaseAuth?.currentUser || firebaseAuth.currentUser.isAnonymous) {
      toast.error("يرجى تسجيل الدخول للمتابعة.");
      return;
    }
    const next = !isFavorited;
    let uid: string | null = null;
    setIsFavorited(next);
    try {
      const authenticatedUid = await getFirebaseActorId();
      uid = firebaseAuth?.currentUser?.uid ?? null;
      if (!uid || uid !== authenticatedUid) throw new Error("Firebase authentication is not ready");
      const favoriteRef = ref(database, `vehicleFavorites/${id}/${uid}`);
      if (next) await set(favoriteRef, { user_id: uid, vehicle_id: id, created_at: new Date().toISOString() });
      else await remove(favoriteRef);
      toast.success(next ? "Added to saved listings" : "Removed from saved listings");
    } catch (error) {
      let actual = !next;
      if (uid) {
        try { actual = await readVehicleFavoriteState(id, uid); }
        catch (readError) { console.error("[v0] Favorite state refresh failed", readError); }
      }
      setIsFavorited(actual);
      console.error("[v0] Favorite write failed", error);
      toast.error("تعذر تحديث المحفوظات. تحقق من صلاحيات قاعدة البيانات.");
    }
  }, [isFavorited, id]);

  // Load like count (public read) and liked status from Firebase Realtime Database.
  useEffect(() => {
    const database = realtimeDb;
    if (!id) return;
    if (!database) {
      let cancelled = false;
      fetch(`${FIREBASE_DATABASE_URL}/vehicleLikes/${encodeURIComponent(id)}.json`)
        .then((res) => (res.ok ? res.json() : null))
        .then((raw: unknown) => {
          if (cancelled) return;
          const users = raw && typeof raw === "object" && !Array.isArray(raw) ? Object.keys(raw as Record<string, unknown>) : [];
          setLikeCount(users.length);
          setHasLiked(false);
        })
        .catch(() => { /* non-blocking */ });
      return () => { cancelled = true; };
    }
    const uid = firebaseAuth?.currentUser && !firebaseAuth.currentUser.isAnonymous ? firebaseAuth.currentUser.uid : null;
    const likesRef = ref(database, `vehicleLikes/${id}`);
    const handleLikes = (snapshot: { val: () => unknown }) => {
      const raw = snapshot.val();
      const users = raw && typeof raw === "object" ? Object.keys(raw as Record<string, unknown>) : [];
      setLikeCount(users.length);
      setHasLiked(uid ? users.includes(uid) : false);
    };
    onValue(likesRef, handleLikes, (error) => {
      console.error("[v0] Likes read failed", error);
    });
    return () => off(likesRef, "value", handleLikes);
  }, [id, user?.uid]);

  const toggleLike = useCallback(async () => {
    const database = realtimeDb;
    if (!id || !database || !firebaseAuth?.currentUser || firebaseAuth.currentUser.isAnonymous) {
      toast.error("يرجى تسجيل الدخول للمتابعة.");
      return;
    }
    const wasLiked = hasLiked;
    const previousCount = likeCount;
    const next = !wasLiked;
    let uid: string | null = null;
    setHasLiked(next);
    setLikeCount((count) => Math.max(0, count + (next ? 1 : -1)));
    try {
      const authenticatedUid = await getFirebaseActorId();
      uid = firebaseAuth?.currentUser?.uid ?? null;
      if (!uid || uid !== authenticatedUid) throw new Error("Firebase authentication is not ready");
      const likeRef = ref(database, `vehicleLikes/${id}/${uid}`);
      if (next) await set(likeRef, { user_id: uid, vehicle_id: id, created_at: new Date().toISOString() });
      else await remove(likeRef);
    } catch (error) {
      let actual = { count: previousCount, liked: wasLiked };
      if (uid) {
        try { actual = await readVehicleLikeState(id, uid); }
        catch (readError) { console.error("[v0] Like state refresh failed", readError); }
      }
      setHasLiked(actual.liked);
      setLikeCount(actual.count);
      console.error("[v0] Like write failed", error);
      toast.error("تعذر تحديث الإعجاب. تحقق من تسجيل الدخول وصلاحيات قاعدة البيانات.");
    }
  }, [hasLiked, id, likeCount]);

  useEffect(() => {
    if (!realtimeDb) {
      let cancelled = false;
      fetch(`${FIREBASE_DATABASE_URL}/vehicles.json`)
        .then((res) => (res.ok ? res.json() : null))
        .then((data: unknown) => {
          if (cancelled) return;
          if (!data || typeof data !== "object" || Array.isArray(data)) {
            setAllVehicles([]);
            return;
          }
          const list = Object.entries(data as Record<string, unknown>)
            .filter(([, value]) => value && typeof value === "object")
            .map(([vid, value]) => ({ id: vid, ...(value as Record<string, unknown>) }));
          setAllVehicles(list);
        })
        .catch(() => {
          if (!cancelled) setAllVehicles([]);
        });
      return () => { cancelled = true; };
    }
    const allRef = ref(realtimeDb, "vehicles");
    const handleAll = (snap: { exists?: () => boolean; val: () => unknown }) => {
      try {
        if (snap.exists && !snap.exists()) {
          setAllVehicles([]);
          return;
        }
        const data = snap.val();
        if (!data || typeof data !== "object" || Array.isArray(data)) {
          setAllVehicles([]);
          return;
        }
        const list = Object.entries(data)
          .filter(([, value]) => value && typeof value === "object")
          .map(([vid, value]) => ({ id: vid, ...(value as Record<string, unknown>) }));
        setAllVehicles(list);
      } catch (error) {
        console.error("[v0] Failed to load related vehicles", error);
        setAllVehicles([]);
      }
    };
    try {
      onValue(allRef, handleAll);
    } catch (error) {
      console.error("[v0] Failed to subscribe to related vehicles", error);
      setAllVehicles([]);
    }
    return () => {
      try { off(allRef, "value", handleAll); } catch (error) { console.error("[v0] Failed to clean up related vehicles", error); }
    };
  }, []);

  useEffect(() => {
    if (typeof id !== "string" || id.trim().length === 0) {
      setV(null);
      return;
    }

    setVehicleLoadError(false);

    if (!realtimeDb) {
      let cancelled = false;
      const loadFromRest = async () => {
        try {
          const response = await fetch(`${FIREBASE_DATABASE_URL}/vehicles/${encodeURIComponent(id)}.json`);
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
          const data = await response.json();
          if (cancelled) return;
          if (!data || typeof data !== "object" || Array.isArray(data)) {
            setVehicleLoadError(true);
            setV(null);
            return;
          }
          const row = data as Record<string, any>;
          setVehicleLoadError(false);
          setInquiryCount(Number(row.inquiry_count ?? row.inquiries ?? 0));
          setV({
            ...row,
            id,
            brand: row.brand || "Unknown",
            model: row.model || "",
            year: row.year || 0,
            mileage: row.mileage ?? 0,
            fuel_type: row.fuel_type || "N/A",
            transmission: row.transmission || "N/A",
            wilaya: row.wilaya || "N/A",
            phone: row.phone || "",
            sellerPhone: row.seller_phone || row.sellerPhone || "",
            sellerId: row.seller_id || row.sellerId || "",
            images: normalizeVehicleImages(row),
            video_url: row.video_url || null,
            fixed_price: row.fixed_price ?? null,
            starting_price: row.starting_price ?? null,
            current_highest_bid: row.current_highest_bid ?? null,
            current_highest_bidder: row.current_highest_bidder ?? null,
            auction_ends_at: row.auction_ends_at ?? null,
            status: row.status || "active",
            price_type: row.price_type === "auction" ? "auction" : "fixed",
          } as Vehicle);
        } catch (error) {
          console.error("[v0] Failed to fetch vehicle via REST", error);
          if (!cancelled) {
            setVehicleLoadError(true);
            setV(null);
          }
        }
      };
      void loadFromRest();
      return () => { cancelled = true; };
    }

    let vehicleRef: ReturnType<typeof ref> | null = null;
    const timeout = window.setTimeout(() => {
      setVehicleLoadError(true);
    }, 8000);
    const handleSnapshot = (snapshot: { exists?: () => boolean; val: () => unknown }) => {
      try {
        if (snapshot.exists && !snapshot.exists()) {
          window.clearTimeout(timeout);
          setVehicleLoadError(true);
          setV(null);
          return;
        }
        const raw = snapshot.val();
        if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
          setV(null);
          return;
        }
        const data = raw as Record<string, any>;
        if (data) {
          window.clearTimeout(timeout);
          setVehicleLoadError(false);
          if (!realtimeDb) setLikeCount(Number(data.likes ?? 0));
          setInquiryCount(Number(data.inquiry_count ?? data.inquiries ?? 0));
          setV({
            ...data,
            id,
            brand: data.brand || "Unknown",
            model: data.model || "",
            year: data.year || 0,
            mileage: data.mileage ?? 0,
            fuel_type: data.fuel_type || "N/A",
            transmission: data.transmission || "N/A",
            wilaya: data.wilaya || "N/A",
            phone: data.phone || "",
            sellerPhone: data.sellerPhone || "",
            sellerId: data.sellerId || "",
            images: normalizeVehicleImages(data),
            video_url: data.video_url || null,
            fixed_price: data.fixed_price ?? null,
            starting_price: data.starting_price ?? null,
            current_highest_bid: data.current_highest_bid ?? null,
            current_highest_bidder: data.current_highest_bidder ?? null,
            auction_ends_at: data.auction_ends_at ?? null,
            status: data.status || "active",
            price_type: data.price_type === "auction" ? "auction" : "fixed",
          } as Vehicle);
        } else setV(null);
      } catch (err) {
        console.error("Error loading vehicle:", err);
        setV(null);
      }
    };
    try {
      vehicleRef = ref(realtimeDb, `vehicles/${id}`);
      onValue(vehicleRef, handleSnapshot, () => {
        window.clearTimeout(timeout);
        setVehicleLoadError(true);
        setV(null);
      });
    } catch (error) {
      window.clearTimeout(timeout);
      console.error("[v0] Failed to subscribe to vehicle detail", error);
      setVehicleLoadError(true);
      setV(null);
    }
    return () => {
      window.clearTimeout(timeout);
      try { if (vehicleRef) off(vehicleRef, "value", handleSnapshot); } catch (error) { console.error("[v0] Failed to clean up vehicle detail", error); }
    };
  }, [id, retryKey]);

  useEffect(() => {
    if (!v?.sellerPhone && !v?.sellerId) return;
    let cancelled = false;
    async function loadOwner() {
      const sellerId = v?.sellerId || "";
      const sellerPhone = (v?.sellerPhone || "").replace(/^admin-/, "");
      const phoneKey = sellerPhone || sellerId.replace(/^admin-/, "");
      const normalizeDigits = (val: string) => val.replace(/\D/g, "").replace(/^213/, "0");
      try {
        let profilesObj: Record<string, any> | null = null;
        if (realtimeDb) {
          const snap = await get(ref(realtimeDb, "publicProfiles"));
          if (snap.exists()) profilesObj = snap.val() as Record<string, any>;
        } else {
          const res = await fetch(`${FIREBASE_DATABASE_URL}/publicProfiles.json`);
          if (res.ok) {
            const json = await res.json();
            if (json && typeof json === "object" && !Array.isArray(json)) profilesObj = json as Record<string, any>;
          }
        }
        let data: Record<string, any> | null = null;
        if (profilesObj) {
          if (sellerId && profilesObj[sellerId]) {
            data = profilesObj[sellerId];
          } else if (phoneKey && profilesObj[phoneKey]) {
            data = profilesObj[phoneKey];
          } else if (phoneKey) {
            const targetDigits = normalizeDigits(phoneKey);
            const match = Object.values(profilesObj).find(
              (entry): entry is Record<string, any> =>
                Boolean(entry && typeof entry === "object" && typeof entry.phone === "string" && targetDigits && normalizeDigits(entry.phone) === targetDigits),
            );
            if (match) data = match;
          }
        }
        if (cancelled) return;
        if (data) {
          setOwner({
            phone: data.phone || phoneKey,
            first_name: data.first_name || "",
            last_name: data.last_name || "",
            showroom_name: data.showroom_name,
            bio: data.bio,
            avatar_url: data.avatar_url,
            subscription_status: data.subscription_status || "trial",
            subscription_until: data.subscription_until,
            subscription_tier: data.subscription_tier,
            is_showroom: data.is_showroom === true || data.subscription_tier === "dealer" || data.subscription_tier === "showroom",
            is_verified: data.is_verified === true,
            verification_status: typeof data.verification_status === "string" ? data.verification_status : undefined,
            instagram: data.instagram,
          });
        } else if (phoneKey) {
          setOwner({
            phone: phoneKey,
            first_name: "",
            last_name: "",
            subscription_status: "trial",
          });
        }
      } catch (err) {
        console.error("Error loading owner profile:", err);
      }
    }
    void loadOwner();
    return () => { cancelled = true; };
  }, [v?.sellerPhone, v?.sellerId]);

  if (!v) {
    return (
      <div className="py-24 text-center space-y-4">
        <p className="text-muted-foreground">{vehicleLoadError ? "This listing is unavailable or could not be loaded." : "Loading vehicle..."}</p>
        {vehicleLoadError && (
          <Button variant="gold" onClick={() => { setVehicleLoadError(false); setRetryKey((k) => k + 1); }}>
            Retry
          </Button>
        )}
      </div>
    );
  }

  const isSeller = user?.id === v.sellerId;
  const canSeeContact = access === "active" || isSeller;
  const ownerVerified = isVerifiedShowroom(owner);
  const ownerName = owner
    ? (owner.showroom_name || `${owner.first_name ?? ""} ${owner.last_name ?? ""}`.trim() || "Seller")
    : "Seller";

  const handleReport = async () => {
    if (!reportReason.trim()) { toast.error("Please describe the issue"); return; }
    if (!realtimeDb) { toast.error("يرجى تسجيل الدخول للمتابعة."); return; }
    setReporting(true);
    try {
      const reportRef = push(ref(realtimeDb, "reports"));
      await set(reportRef, {
        id: reportRef.key,
        contentType: "vehicle",
        contentId: v.id,
        contentTitle: `${v.brand} ${v.model} (${v.year})`,
        reporterId: user?.id || "anonymous",
        reporterPhone: user?.phone || "anonymous",
        reason: reportReason.trim(),
        status: "pending",
        createdAt: new Date().toISOString(),
      });
      toast.success("Report submitted. Admin will review it.");
      setShowReportDialog(false);
      setReportReason("");
    } catch (err) {
      toast.error("Failed to submit report");
    } finally {
      setReporting(false);
    }
  };

  const handleDelete = async () => {
    if (!realtimeDb) { toast.error("يرجى تسجيل الدخول للمتابعة."); return; }
    if (!confirm("Delete this listing permanently?")) return;
    try {
      await remove(ref(realtimeDb, `vehicles/${v.id}`));
      toast.success("Listing deleted");
      window.location.href = "/";
    } catch (err) {
      toast.error("Failed to delete listing");
    }
  };

  const handleMarkSold = async () => {
    if (!realtimeDb) { toast.error("يرجى تسجيل الدخول للمتابعة."); return; }
    try {
      await set(ref(realtimeDb, `vehicles/${v.id}/status`), "sold");
      toast.success("Vehicle marked as sold");
      setV((prev) => prev ? { ...prev, status: "sold" } : prev);
    } catch (err) {
      toast.error("Failed to update listing");
    }
  };

  const handleRelist = async () => {
    if (!realtimeDb) { toast.error("يرجى تسجيل الدخول للمتابعة."); return; }
    try {
      await set(ref(realtimeDb, `vehicles/${v.id}/status`), "pending");
      toast.success("Listing submitted for review");
      setV((prev) => prev ? { ...prev, status: "pending" } : prev);
    } catch (err) {
      toast.error("Failed to re-list vehicle");
    }
  };

  const gallery = normalizeVehicleImages(v);
  const fallbackImage = "/my-logo.png.PNG";

  return (
    <div className="pb-20">
      {/* Gallery */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6">
        {gallery.length > 0 ? (
          <>
          <Carousel key={`${id}-${gallery.length}`} className="w-full" opts={{ loop: gallery.length > 1 }} setApi={setCarouselApi}>
            <CarouselContent>
              {gallery.map((url, i) => (
                <CarouselItem key={`${url}-${i}`}>
                  <div className="relative">
                    <img
                      src={url}
                      alt={`${v.brand} ${v.model} — صورة ${i + 1} من ${gallery.length}`}
                      className="w-full aspect-[4/3] object-contain rounded-xl bg-charcoal"
                      onError={(event) => {
                        const image = event.currentTarget;
                        if (image.dataset.fallbackApplied === "true") return;
                        image.dataset.fallbackApplied = "true";
                        image.src = fallbackImage;
                      }}
                    />
                    <div className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] text-white">
                      {activeSlide + 1} / {gallery.length}
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            {gallery.length > 1 && (
              <>
                <CarouselPrevious className="left-2 bg-black/70 border-gold/40 text-gold hover:bg-black/90" />
                <CarouselNext className="right-2 bg-black/70 border-gold/40 text-gold hover:bg-black/90" />
              </>
            )}
          </Carousel>
          {gallery.length > 1 && (
            <div className="mt-2 grid grid-cols-5 gap-1.5 sm:gap-2" dir="ltr">
              {gallery.map((url, i) => (
                <button
                  key={`thumb-${url}-${i}`}
                  type="button"
                  onClick={() => {
                    setActiveSlide(i);
                    carouselApi?.scrollTo(i);
                  }}
                  className={`overflow-hidden rounded-md border-2 transition ${
                    activeSlide === i
                      ? "border-gold ring-2 ring-gold/40"
                      : "border-transparent opacity-75 hover:opacity-100 hover:border-gold/60"
                  }`}
                  aria-label={`صورة ${i + 1}`}
                  aria-pressed={activeSlide === i}
                >
                  <img
                    src={url}
                    alt=""
                    className="aspect-square w-full object-cover"
                    loading="lazy"
                    onError={(event) => {
                      const image = event.currentTarget;
                      if (image.dataset.fallbackApplied === "true") return;
                      image.dataset.fallbackApplied = "true";
                      image.src = fallbackImage;
                    }}
                  />
                </button>
              ))}
            </div>
          )}
          </>
        ) : (
          <div className="w-full aspect-[4/3] bg-charcoal rounded-xl grid place-items-center">
            <img src="/my-logo.png.PNG" alt="No image" className="h-24 w-24 opacity-30" />
          </div>
        )}
      </div>

      {/* Details */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl">{v.title || `${v.brand} ${v.model}`}</h1>
            <div className="text-sm text-muted-foreground mt-1">{v.year} · {v.wilaya}</div>
          </div>
          <div className="text-right">
            {v.previous_price && v.previous_price > (v.fixed_price ?? 0) && (
              <div className="text-sm text-muted-foreground line-through">{formatDZD(v.previous_price)}</div>
            )}
            {v.price_type === "fixed" && v.fixed_price ? (
              <div className="text-2xl gold-text font-display">{formatDZD(v.fixed_price)}</div>
            ) : v.price_type === "auction" ? (
              <div className="text-2xl gold-text font-display">{formatDZD(v.current_highest_bid || v.starting_price || 0)}</div>
            ) : null}
            <div className="text-[10px] text-muted-foreground">{formatDZDArabic(v.price_type === "fixed" ? (v.fixed_price ?? 0) : (v.current_highest_bid || v.starting_price || 0))}</div>
            {v.previous_price && v.previous_price > (v.fixed_price ?? 0) && (
              <div className="text-xs text-green-400 flex items-center gap-1 justify-end mt-1">
                <TrendingDown className="h-3 w-3" /> Save {formatDZD(v.previous_price - (v.fixed_price ?? 0))}
              </div>
            )}
            {v.price_type === "auction" && <div className="text-xs text-muted-foreground uppercase tracking-widest">Last reported bid</div>}
            {v.price_type === "fixed" && <div className="text-xs text-muted-foreground uppercase tracking-widest">Price</div>}
          </div>
        </div>

        {/* Owner actions */}
        {isSeller && (
          <div className="mb-4 flex gap-2 flex-wrap">
            {v.status !== "sold" && (
              <Button variant="outline" size="sm" asChild>
                <Link to="/edit-listing/$id" params={{ id: v.id }}>
                  <Pencil className="h-4 w-4 mr-1" /> Edit
                </Link>
              </Button>
            )}
            {v.status === "active" && (
              <Button variant="gold" size="sm" onClick={handleMarkSold}>
                <CircleCheck className="h-4 w-4 mr-1" /> Mark as Sold
              </Button>
            )}
            {v.status === "sold" && (
              <Button variant="outline" size="sm" onClick={handleRelist}>
                <RotateCcw className="h-4 w-4 mr-1" /> Re-list
              </Button>
            )}
            <Button variant="destructive" size="sm" onClick={handleDelete}>
              <Trash2 className="h-4 w-4 mr-1" /> Delete
            </Button>
          </div>
        )}

        {/* Engagement Stats Bar */}
        <div className="mb-4 flex items-center gap-4 flex-wrap">
          <button
            onClick={toggleLike}
            className="flex items-center gap-1.5 text-sm transition-transform active:scale-90"
            aria-label="Like"
          >
            <Heart className={`h-5 w-5 ${hasLiked ? "text-red-500 fill-red-500" : "text-muted-foreground"}`} />
            <span className={hasLiked ? "text-red-500" : "text-muted-foreground"}>{likeCount}</span>
          </button>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Eye className="h-4 w-4" /> {viewCount ?? v.views ?? 0} views
          </div>
          <button type="button" onClick={() => setCommentOpen(true)} className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-gold">
            <MessageCircle className="h-4 w-4" /> {comments.length} comments
          </button>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MessageCircle className="h-4 w-4" /> {inquiryCount} inquiries
          </div>
          <button
            onClick={toggleFavorite}
            className="flex items-center gap-1.5 text-sm transition-colors ml-auto"
            aria-label="Toggle watchlist"
          >
            <Bookmark className={`h-5 w-5 ${isFavorited ? "text-gold fill-gold" : "text-muted-foreground"}`} />
            <span className={isFavorited ? "text-gold" : "text-muted-foreground"}>
              {isFavorited ? "Saved" : "Save to watchlist"}
            </span>
          </button>
        </div>

        {v.status === "sold" && (
          <div className="mb-4 p-3 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium">
            This vehicle has been sold.
          </div>
        )}

        {/* Deal badge */}
        {v.price_type === "fixed" && v.fixed_price && allVehicles.length > 0 && (() => {
          const deal = calculateDeal(v.fixed_price, v.brand, v.model, v.year, allVehicles);
          if (!deal) return null;
          return (
            <div className="mb-4">
              <div className={`inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border ${deal.badgeClass}`} title={deal.tooltip}>
                {deal.rating === "great" && <Star className="h-3.5 w-3.5" />}
                <span className="font-medium">{deal.label}</span>
                <span className="text-muted-foreground">·</span>
                <span>{deal.labelAr}</span>
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">{deal.tooltip}</p>
            </div>
          );
        })()}

        {/* GRAND SCORE */}
        {(() => {
          const grandScore = calculateGrandScore(v);
          return (
            <div className="mb-5 rounded-xl border border-gold/25 bg-gold/5 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs uppercase tracking-widest text-gold">GRAND SCORE</div>
                  <div className="mt-1 text-sm font-medium">{grandScore.label} · {grandScore.labelAr}</div>
                </div>
                <div className="text-2xl font-display text-gold">{grandScore.score}<span className="text-sm text-muted-foreground">/100</span></div>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted/30"><div className="h-full rounded-full bg-gold transition-all" style={{ width: `${grandScore.score}%` }} /></div>
              {grandScore.factors.length > 0 && <p className="mt-2 text-xs text-muted-foreground">Based on: {grandScore.factors.join(" · ")}</p>}
            </div>
          );
        })()}

        {/* Specs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
          <Spec icon={Calendar} label="Year" value={String(v.year)} />
          <Spec icon={Gauge} label="Mileage" value={`${v.mileage?.toLocaleString() || 0} km`} />
          <Spec icon={Fuel} label="Fuel" value={v.fuel_type || "—"} />
          <Spec icon={Cog} label="Transmission" value={v.transmission || "—"} />
        </div>

        {v.description && (
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gold mb-2">Description</h3>
            <p className="text-sm text-muted-foreground whitespace-pre-wrap">{v.description}</p>
          </div>
        )}

  {v.video_url && (
  <div className="mb-6">
  <h3 className="text-sm font-semibold text-gold mb-2">Video</h3>
  <video
    src={v.video_url}
    controls
    playsInline
    preload="metadata"
    className="w-full rounded-xl max-h-[400px] bg-black"
    onError={(event) => {
      event.currentTarget.replaceWith(Object.assign(document.createElement("p"), {
        className: "rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground",
        textContent: "تعذر تشغيل الفيديو، يمكنك مشاهدة صور السيارة بدلًا منه.",
      }));
    }}
  />
  </div>
  )}

        {v.price_type === "auction" && v.status !== "sold" && (
          <div className="mb-6 premium-card rounded-xl p-4 border border-gold/20" role="status">
            <div className="flex items-center gap-2 mb-2">
              <Gavel className="h-5 w-5 text-gold" />
              <h3 className="font-display text-lg">Auction</h3>
            </div>
            <p className="text-sm text-muted-foreground">Bidding is temporarily unavailable while auction security is being completed.</p>
          </div>
        )}

        {/* Contact Owner - Privacy Locked / Disabled for Sold */}
        <div className="mb-6 premium-card rounded-xl p-4 border border-gold/20">
          <h3 className="text-sm font-semibold text-gold mb-3">Contact Owner</h3>
          {v.status === "sold" ? (
            <div className="flex flex-col items-center py-4 gap-3">
              <div className="rotate-[-12deg] border-2 border-gold bg-gold/20 backdrop-blur-md px-6 py-2 rounded-md gold-glow">
                <div className="font-display text-2xl gold-shine font-bold tracking-widest">SOLD</div>
                <div className="text-[10px] text-gold text-center tracking-[0.3em]">مباع</div>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                This vehicle has been sold. Contact buttons are disabled.
              </p>
            </div>
          ) : canSeeContact ? (
            <div className="flex gap-2 flex-wrap">
              <a href={`tel:${normalizeAlgPhone(v.phone)}`} onClick={() => recordInquiry("call")}>
                <Button variant="outline" size="sm">
                  <Phone className="h-4 w-4 mr-2" /> Call
                </Button>
              </a>
  <a href={`https://wa.me/${toWhatsApp(v.phone)}`} target="_blank" rel="noopener noreferrer" onClick={() => recordInquiry("whatsapp")}>
  <Button variant="outline" size="sm">
  <MessageCircle className="h-4 w-4 mr-2" /> WhatsApp
  </Button>
  </a>
  <a href={`viber://chat?number=${encodeURIComponent(normalizeAlgPhone(v.phone))}`} onClick={() => recordInquiry("viber")}>
  <Button variant="outline" size="sm" className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10">
  <Phone className="h-4 w-4 mr-2" /> Viber
  </Button>
  </a>
              {user && !isSeller && (
                <ChatDialog recipientId={v.sellerId} recipientPhone={v.sellerPhone} vehicleId={v.id} vehicleTitle={`${v.brand} ${v.model} (${v.year})`} onOpenChat={() => recordInquiry("chat")} />
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center py-4 gap-3">
              <Lock className="h-8 w-8 text-gold/50" />
              <p className="text-sm text-muted-foreground text-center">
                Subscribe to contact seller and view phone number
              </p>
              <Button asChild variant="gold" size="sm">
                <Link to="/plans"><Crown className="h-4 w-4 mr-1" /> Unlock Contact</Link>
              </Button>
            </div>
          )}
        </div>

        {/* Appointments */}
        {user && !isSeller && access === "active" && (
          <AppointmentBooking
            vehicleName={`${v.brand} ${v.model} (${v.year})`}
            sellerId={v.sellerId}
            sellerPhone={v.sellerPhone}
            vehicleId={v.id}
          />
        )}

        {/* Owner Profile Card */}
        {owner && (
          <div className="mt-8 premium-card rounded-xl p-5 border border-gold/20">
            <h3 className="text-xs uppercase tracking-widest text-gold mb-4">Listing Owner</h3>
            <Link to="/seller/$id" params={{ id: v.sellerId || owner.phone }} className="flex items-center gap-4 group">
              <div className="h-14 w-14 rounded-xl overflow-hidden gold-border bg-charcoal grid place-items-center shrink-0">
                {owner.avatar_url ? (
                  <img src={owner.avatar_url} alt={ownerName} className="h-full w-full object-cover" />
                ) : (
                  <span className="text-lg font-bold text-gold">{ownerName.charAt(0).toUpperCase()}</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-lg group-hover:text-gold transition truncate">{ownerName}</span>
                  {ownerVerified && owner.is_showroom && (
                    <svg className="h-5 w-5 text-gold shrink-0" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M9.5 21l-1.7-3.3L4 16l3.8-1.7L9.5 11l1.7 3.3L15 16l-3.8 1.7L9.5 21zM18 14l-1-2-1 2-2 1 2 1 1 2 1-2 2-1-2-1zM14.5 6l-1.3-2.5L12 6l-2.5 1.3L12 8.5l1.2 2.5L14.5 8.5l2.5-1.2L14.5 6z" />
                    </svg>
                  )}
                </div>
                {owner.bio && <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{owner.bio}</p>}
                <div className="text-xs text-muted-foreground mt-1 flex items-center gap-2">
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{v.wilaya}</span>
                  {owner.is_showroom && <span className="text-gold text-[10px] uppercase tracking-widest">Showroom</span>}
                </div>
              </div>
              <Button variant="ghost" size="sm" className="shrink-0">View Profile</Button>
            </Link>
          </div>
        )}
      </div>

      <PremiumPaywallModal open={paywallOpen} onOpenChange={setPaywallOpen} />

      {/* Report Button */}
      {!isSeller && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-8">
          <Button variant="outline" size="sm" onClick={() => setShowReportDialog(true)} className="text-muted-foreground hover:text-destructive border-border/60">
            <Flag className="h-4 w-4 mr-2" /> تبليغ (Report)
          </Button>
        </div>
      )}

      <Dialog open={commentOpen} onOpenChange={setCommentOpen}>
        <DialogContent className="max-w-md bg-background border-gold/40">
          <DialogHeader><DialogTitle>Comments</DialogTitle></DialogHeader>
          <div className="max-h-64 overflow-y-auto space-y-2">
            {comments.length === 0 ? <p className="text-sm text-muted-foreground">No comments yet.</p> : comments.map((comment) => <div key={comment.id} className="rounded-lg bg-charcoal px-3 py-2 text-sm">{comment.text}</div>)}
          </div>
          <div className="flex gap-2"><Input aria-label="Write a comment" value={commentText} onChange={(event) => setCommentText(event.target.value)} placeholder="Write a comment" onKeyDown={(event) => { if (event.key === "Enter" && !event.nativeEvent.isComposing && event.keyCode !== 229) void submitComment(); }} /><Button type="button" variant="gold" onClick={() => { void submitComment(); }} disabled={!commentText.trim() || commentSubmitting}>{commentSubmitting ? "Sending…" : "Post"}</Button></div>
        </DialogContent>
      </Dialog>

      {/* Report Dialog */}
      <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
        <DialogContent className="max-w-md bg-background border-gold/40">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive"><Flag className="h-5 w-5" /> Report Listing</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">Describe why you're reporting this listing. Admin will review it.</p>
          <Textarea
            value={reportReason}
            onChange={(e) => setReportReason(e.target.value)}
            placeholder="e.g. fake photos, scam, misleading info..."
            className="bg-charcoal min-h-[80px]"
          />
          <div className="flex gap-2">
            <Button variant="destructive" onClick={handleReport} disabled={reporting}>
              {reporting ? "Submitting..." : "Submit Report"}
            </Button>
            <Button variant="ghost" onClick={() => setShowReportDialog(false)}>Cancel</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function Spec({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="premium-card rounded-lg p-3 border border-gold/10">
      <Icon className="h-4 w-4 text-gold mb-1" />
      <div className="text-xs text-muted-foreground uppercase tracking-widest">{label}</div>
      <div className="text-sm font-medium mt-0.5">{value}</div>
    </div>
  );
}
