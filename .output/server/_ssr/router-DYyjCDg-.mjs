import { s as __toESM } from "../_runtime.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { Yt as redirect, a as lazyRouteComponent, c as Link, f as Outlet, i as createRouter, l as useNavigate, n as HeadContent, o as createFileRoute, p as useRouter, r as useRouterState, s as createRootRouteWithContext, t as Scripts } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { $ as ImagePlus, B as MessageCircle, Bt as Bell, E as Scale, F as PhoneCall, J as LoaderCircle, L as Music2, P as Phone, Pt as CarFront, Rt as Bot, T as Search, U as Mail, V as Megaphone, W as LogOut, X as Instagram, Y as Lightbulb, b as Shield, d as TriangleAlert, et as House, f as TrendingDown, ft as Facebook, g as Tag, h as ToggleLeft, j as Plus, k as RefreshCw, lt as Film, m as ToggleRight, p as Trash2, r as X, s as User, ut as FileText, v as Star, vt as Crown, w as Send, y as Sparkles, z as MessageSquare } from "../_libs/lucide-react.mjs";
import { c as require_jsx_runtime, i as Slot } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import "../_libs/firebase.mjs";
import { o as initializeApp } from "../_libs/@firebase/app+[...].mjs";
import { a as signInWithEmailAndPassword, i as sendPasswordResetEmail, n as getAuth, o as signOut, r as onIdTokenChanged, t as createUserWithEmailAndPassword } from "../_libs/firebase__auth.mjs";
import { a as createServerFn, n as getServerFnById, o as TSS_SERVER_FUNCTION, s as __exportAll } from "./server-rphssLpt.mjs";
import { a as onValue, c as query, f as serverTimestamp, i as off, l as ref, m as update, n as get, o as orderByChild, p as set, r as getDatabase, s as push, t as equalTo, u as remove } from "../_libs/@firebase/database+[...].mjs";
import { t as getFirestore } from "../_libs/@firebase/firestore+[...].mjs";
import { t as getStorage } from "../_libs/firebase__storage.mjs";
import { n as stringType, t as objectType } from "../_libs/zod.mjs";
import { n as toast, t as Toaster$1 } from "../_libs/sonner.mjs";
import { a as DialogOverlay$1, c as DialogTrigger$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { i as PopoverTrigger$1, n as PopoverContent$1, r as PopoverPortal, t as Popover$1 } from "../_libs/radix-ui__react-popover.mjs";
import { t as GoogleGenAI } from "../_libs/@google/genai.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-DYyjCDg-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-DdDT85Fo.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline",
			gold: "gold-gradient text-gold-foreground font-semibold shadow-[0_8px_30px_-8px_rgba(212,175,55,0.6)] hover:brightness-110 transition-all",
			"gold-outline": "border border-gold/60 text-gold bg-transparent hover:bg-gold/10 transition-colors"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ import_jsx_runtime.jsx(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var ErrorBoundary = class extends import_react.Component {
	constructor(props) {
		super(props);
		this.state = { hasError: false };
	}
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			error
		};
	}
	componentDidCatch(error, errorInfo) {
		console.error("ErrorBoundary caught:", error, errorInfo);
	}
	handleReset = () => {
		this.setState({
			hasError: false,
			error: void 0
		});
		window.location.href = "/";
	};
	handleReload = () => {
		window.location.reload();
	};
	render() {
		if (this.state.hasError) {
			if (this.props.fallback) return this.props.fallback;
			return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "min-h-screen bg-background flex items-center justify-center p-6",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "max-w-md text-center",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "h-16 w-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(TriangleAlert, { className: "h-8 w-8 text-destructive" })
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "font-display text-2xl mb-2",
							children: "Something went wrong"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-muted-foreground mb-6",
							children: "We encountered an unexpected error. Please try refreshing the page or go back to the home page."
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex gap-3 justify-center",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								variant: "gold",
								onClick: this.handleReload,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RefreshCw, { className: "h-4 w-4 mr-2" }), " Refresh"]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								variant: "outline",
								onClick: this.handleReset,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(House, { className: "h-4 w-4 mr-2" }), " Home"]
							})]
						})
					]
				})
			});
		}
		return this.props.children;
	}
};
function LoadingFallback() {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "flex items-center justify-center py-20",
		children: /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "animate-spin h-8 w-8 border-2 border-gold border-t-transparent rounded-full" })
	});
}
var isBrowser = typeof window !== "undefined" && typeof window.document !== "undefined";
var FIREBASE_DATABASE_URL = "https://grand-auto-luxe-default-rtdb.firebaseio.com";
var firebaseConfig = {
	apiKey: "AIzaSyCtJXG-YQMcaepXIxjRkuIwJKPxYQfUVl4",
	authDomain: "grand-auto-luxe.firebaseapp.com",
	databaseURL: "https://grand-auto-luxe-default-rtdb.firebaseio.com",
	projectId: "grand-auto-luxe",
	storageBucket: "grand-auto-luxe.firebasestorage.app",
	messagingSenderId: "813559742956",
	appId: "1:813559742956:web:28eb6494110409491200c9",
	measurementId: "G-3WW2H3FTP7"
};
var hasFirebaseConfig = [
	"apiKey",
	"projectId",
	"appId",
	"databaseURL"
].every((key) => typeof firebaseConfig[key] === "string" && firebaseConfig[key].length > 0);
var _app = null;
function getApp() {
	if (!hasFirebaseConfig) throw new Error("Firebase configuration is unavailable");
	if (_app) return _app;
	try {
		_app = initializeApp(firebaseConfig);
	} catch (e) {
		if (e instanceof Error && /already exists|duplicate-app/i.test(e.message)) _app = initializeApp(firebaseConfig, "secondary");
		else throw e;
	}
	return _app;
}
function safeInit(fn) {
	if (!isBrowser) return null;
	try {
		return fn();
	} catch (e) {
		console.warn("Firebase service init failed:", e);
		return null;
	}
}
var auth = safeInit(() => getAuth(getApp()));
safeInit(() => getFirestore(getApp()));
var realtimeDb = safeInit(() => getDatabase(getApp()));
safeInit(() => getStorage(getApp()));
async function getFirebaseActorId() {
	if (!auth) throw new Error("Firebase Authentication is unavailable");
	await auth.authStateReady();
	if (!auth.currentUser || auth.currentUser.isAnonymous) throw new Error("Please sign in to continue");
	return auth.currentUser.uid;
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var claimSchema = objectType({ idToken: stringType().min(100).max(1e4) });
var claimAdminByEmail = createServerFn({ method: "POST" }).validator((input) => claimSchema.parse(input)).handler(createSsrRpc("411d32d0eccc1fcb0b5866267afa9fbddf0fa57f74c028b98cb267f64da0ad45"));
function normalizePhone(raw) {
	let digits = String(raw ?? "").replace(/[^\d+]/g, "");
	if (digits.startsWith("+213")) digits = `0${digits.slice(4)}`;
	else if (digits.startsWith("00213")) digits = `0${digits.slice(5)}`;
	else if (digits.startsWith("213") && digits.length === 12) digits = `0${digits.slice(3)}`;
	else if (!digits.startsWith("0") && /^[567]\d{8}$/.test(digits)) digits = `0${digits}`;
	return digits.replace(/\D/g, "");
}
function resolveAuthIdentifier(identifier) {
	const trimmed = identifier.trim();
	if (trimmed.includes("@")) return trimmed.toLowerCase();
	const normalized = normalizePhone(trimmed);
	if (!/^0\d{8,9}$/.test(normalized)) throw new Error("invalid-identifier");
	return `${normalized}@grandauto.dz`;
}
var AuthContext = import_react.createContext(null);
function parseProfile(uid, value) {
	const dateString = (v) => typeof v === "number" ? new Date(v).toISOString() : typeof v === "string" ? v : "";
	return {
		...value,
		id: uid,
		phone: typeof value.phone === "string" ? value.phone : "",
		first_name: typeof value.first_name === "string" ? value.first_name : "",
		last_name: typeof value.last_name === "string" ? value.last_name : "",
		subscription_status: value.subscription_status === "active" || value.subscription_status === "pending" || value.subscription_status === "trial" ? value.subscription_status : "locked",
		subscription_tier: value.subscription_tier === "basic" || value.subscription_tier === "pro" || value.subscription_tier === "dealer" ? value.subscription_tier : null,
		subscription_until: typeof value.subscription_expires_at === "number" && Number.isFinite(value.subscription_expires_at) ? new Date(value.subscription_expires_at).toISOString() : null,
		trial_started_at: dateString(value.trial_started_at),
		is_banned: value.is_banned === true,
		role: value.role === "admin" && value.is_banned !== true ? "admin" : "user",
		created_at: dateString(value.created_at)
	};
}
function AuthProvider({ children }) {
	const [uid, setUid] = import_react.useState(null);
	const [profile, setProfile] = import_react.useState(null);
	const [hasAdminClaim, setHasAdminClaim] = import_react.useState(false);
	const [loading, setLoading] = import_react.useState(true);
	import_react.useEffect(() => {
		try {
			window.localStorage.removeItem("gal:session");
		} catch {}
		if (!auth) {
			setLoading(false);
			return;
		}
		let unsubscribeProfile;
		const unsubscribeAuth = onIdTokenChanged(auth, (firebaseUser) => {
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
			firebaseUser.getIdTokenResult().then((token) => {
				if (auth.currentUser?.uid === currentUid) setHasAdminClaim(token.claims.admin === true);
			}).catch(() => {
				if (auth.currentUser?.uid === currentUid) setHasAdminClaim(false);
			});
			setUid(currentUid);
			if (!realtimeDb) {
				setLoading(false);
				return;
			}
			setLoading(true);
			unsubscribeProfile = onValue(ref(realtimeDb, `users/${currentUid}`), (snapshot) => {
				setProfile(snapshot.exists() ? parseProfile(currentUid, snapshot.val()) : null);
				setLoading(false);
			}, () => {
				setProfile(null);
				setLoading(false);
			});
		}, () => {
			setUid(null);
			setProfile(null);
			setHasAdminClaim(false);
			setLoading(false);
		});
		return () => {
			unsubscribeProfile?.();
			unsubscribeAuth();
		};
	}, []);
	const signIn = import_react.useCallback(async (identifier, password) => {
		if (!auth) throw new Error("service-unavailable");
		const resolvedEmail = resolveAuthIdentifier(identifier);
		const credential = await signInWithEmailAndPassword(auth, resolvedEmail, password);
		let isAdmin = (await credential.user.getIdTokenResult()).claims.admin === true;
		if (!isAdmin && credential.user.emailVerified && credential.user.email) try {
			if ((await claimAdminByEmail({ data: { idToken: await credential.user.getIdToken(true) } })).ok) isAdmin = (await credential.user.getIdTokenResult(true)).claims.admin === true;
		} catch {}
		if (isAdmin && realtimeDb) try {
			const snapshot = await get(ref(realtimeDb, `users/${credential.user.uid}`));
			isAdmin = snapshot.exists() && parseProfile(credential.user.uid, snapshot.val()).role === "admin";
		} catch {
			isAdmin = false;
		}
		return {
			user: { uid: credential.user.uid },
			isAdmin
		};
	}, []);
	const resetPassword = import_react.useCallback(async (email) => {
		if (!auth) throw new Error("service-unavailable");
		try {
			await sendPasswordResetEmail(auth, email.trim());
		} catch (error) {
			const code = typeof error === "object" && error !== null && "code" in error ? error.code : void 0;
			if (code !== "auth/user-not-found" && code !== "auth/user-disabled") throw error;
		}
	}, []);
	const signUp = import_react.useCallback(async (email, password, data) => {
		if (!auth || !realtimeDb) throw new Error("service-unavailable");
		const firstName = data.first_name.trim();
		const lastName = data.last_name.trim();
		const phone = data.phone.trim();
		if (!firstName || !lastName || firstName.length > 80 || lastName.length > 80 || phone.length > 30) throw new Error("invalid-profile");
		const normalizedPhone = normalizePhone(phone);
		const resolvedEmail = email.trim() ? resolveAuthIdentifier(email) : /^0\d{8,9}$/.test(normalizedPhone) ? `${normalizedPhone}@grandauto.dz` : "";
		if (!resolvedEmail) throw new Error("invalid-profile");
		const credential = await createUserWithEmailAndPassword(auth, resolvedEmail, password);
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
				created_at: serverTimestamp()
			});
			await set(ref(realtimeDb, `publicProfiles/${credential.user.uid}`), {
				first_name: firstName,
				last_name: lastName,
				phone
			});
		} catch {
			await signOut(auth);
			throw new Error("profile-setup-failed");
		}
		return { user: { uid: credential.user.uid } };
	}, []);
	const signOut$1 = import_react.useCallback(async () => {
		if (auth) await signOut(auth);
	}, []);
	const reloadProfile = import_react.useCallback(async () => {
		if (!uid || !realtimeDb) return;
		const [snapshot, token] = await Promise.all([get(ref(realtimeDb, `users/${uid}`)), auth?.currentUser?.getIdTokenResult(true)]);
		setProfile(snapshot.exists() ? parseProfile(uid, snapshot.val()) : null);
		setHasAdminClaim(token?.claims.admin === true);
	}, [uid]);
	const isAdmin = hasAdminClaim && profile?.role === "admin" && !profile.is_banned;
	let access = "locked";
	let hoursLeft = 0;
	if (isAdmin) access = "active";
	else if (profile && !profile.is_banned) {
		const end = profile.subscription_status === "active" ? Date.parse(profile.subscription_until || "") : profile.subscription_status === "trial" ? Date.parse(profile.trial_started_at) + 2592e5 : NaN;
		if (end > Date.now()) {
			access = profile.subscription_status === "active" ? "active" : "trial";
			hoursLeft = Math.ceil((end - Date.now()) / 36e5);
		} else if (profile.subscription_status === "pending") access = "pending";
	}
	const user = import_react.useMemo(() => uid ? {
		id: uid,
		uid,
		phone: profile?.phone || ""
	} : null, [uid, profile?.phone]);
	const value = import_react.useMemo(() => ({
		user,
		profile,
		isAdmin,
		loading,
		access,
		hoursLeft,
		signIn,
		resetPassword,
		signUp,
		signOut: signOut$1,
		reloadProfile
	}), [
		user,
		profile,
		isAdmin,
		loading,
		access,
		hoursLeft,
		signIn,
		resetPassword,
		signUp,
		signOut$1,
		reloadProfile
	]);
	return /* @__PURE__ */ import_jsx_runtime.jsx(AuthContext.Provider, {
		value,
		children
	});
}
function useAuth() {
	const context = import_react.useContext(AuthContext);
	if (!context) throw new Error("useAuth must be used within AuthProvider");
	return context;
}
var Toaster = ({ ...props }) => {
	return /* @__PURE__ */ import_jsx_runtime.jsx(Toaster$1, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var KEY = "gal:compare";
var MAX_COMPARE = 4;
var ids = [];
var listeners = /* @__PURE__ */ new Set();
if (typeof window !== "undefined") try {
	ids = JSON.parse(localStorage.getItem(KEY) ?? "[]");
} catch {
	ids = [];
}
function emit() {
	if (typeof window !== "undefined") try {
		localStorage.setItem(KEY, JSON.stringify(ids));
	} catch {}
	listeners.forEach((fn) => fn());
}
var compareStore = {
	get: () => ids,
	toggle: (id) => {
		if (ids.includes(id)) ids = ids.filter((x) => x !== id);
		else if (ids.length < MAX_COMPARE) ids = [...ids, id];
		emit();
	},
	canAdd: () => ids.length < MAX_COMPARE,
	clear: () => {
		ids = [];
		emit();
	},
	remove: (id) => {
		ids = ids.filter((x) => x !== id);
		emit();
	}
};
function useCompare() {
	const [snap, setSnap] = import_react.useState([]);
	import_react.useEffect(() => {
		const fn = () => setSnap([...ids]);
		listeners.add(fn);
		fn();
		return () => {
			listeners.delete(fn);
		};
	}, []);
	return snap;
}
var Dialog = Dialog$1;
var DialogTrigger = DialogTrigger$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsxs(DialogPortal, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(DialogOverlay, {}), /* @__PURE__ */ import_jsx_runtime.jsxs(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ import_jsx_runtime.jsxs(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var fmt = new Intl.NumberFormat("fr-DZ");
var formatDZD = (n) => {
	if (n == null) return "—";
	if (n >= 1e4) {
		const millions = n * 100 / 1e6;
		if (millions >= 1e3) {
			const milliards = millions / 1e3;
			const rounded = Number.isInteger(milliards) ? milliards : Number(milliards.toFixed(2));
			return `${fmt.format(rounded)} Milliard DZD`;
		}
		const rounded = Number.isInteger(millions) ? millions : Number(millions.toFixed(1));
		return `${fmt.format(rounded)} Millions DZD`;
	}
	return `${fmt.format(n)} DZD`;
};
var formatDZDArabic = (n) => {
	if (n == null) return "—";
	if (n >= 1e4) {
		const millions = n * 100 / 1e6;
		if (millions >= 1e3) {
			const milliards = millions / 1e3;
			const rounded = Number.isInteger(milliards) ? milliards : Number(milliards.toFixed(2));
			return `${fmt.format(rounded)} مليار`;
		}
		const rounded = Number.isInteger(millions) ? millions : Number(millions.toFixed(1));
		return `${fmt.format(rounded)} مليون`;
	}
	return `${fmt.format(n)} دج`;
};
var parseAlgerianInput = (input) => {
	const cleaned = input.trim().replace(/[,\s]/g, "").replace(/DZD|دج|DA/gi, "").replace(/centimes?/gi, "");
	const num = Number(cleaned);
	if (isNaN(num)) return 0;
	const lower = input.toLowerCase();
	const hasMillion = /million|مليون/.test(lower);
	if (/milliard|مليار|billion/.test(lower)) return num * 1e7;
	if (hasMillion) return num * 1e4;
	if (num < 1e5) return num * 1e4;
	return num;
};
var millionCentimesToDZD = (m) => {
	return Math.round(m * 1e6 / 100);
};
var SUBSCRIPTION_PRICES = {
	individualMonthly: 1e3,
	showroomMonthly: 2500,
	pinPerDay: 500
};
var SUBSCRIPTION_PLANS = {
	"individual-monthly": {
		id: "individual-monthly",
		tier: "basic",
		price: SUBSCRIPTION_PRICES.individualMonthly,
		name: "خطة فردية",
		nameEn: "Individual Plan",
		period: "شهري"
	},
	"showroom-monthly": {
		id: "showroom-monthly",
		tier: "dealer",
		price: SUBSCRIPTION_PRICES.showroomMonthly,
		name: "خطة معرض",
		nameEn: "Showroom Plan",
		period: "شهري"
	}
};
var MIN_SAMPLE = 3;
function calculateGrandScore(vehicle) {
	let score = 35;
	const factors = [];
	if ((vehicle.images?.length ?? 0) >= 5) {
		score += 15;
		factors.push("5+ photos");
	} else if ((vehicle.images?.length ?? 0) >= 1) {
		score += 8;
		factors.push("Photos added");
	}
	if ((vehicle.description?.trim().length ?? 0) >= 80) {
		score += 15;
		factors.push("Detailed description");
	} else if ((vehicle.description?.trim().length ?? 0) >= 20) {
		score += 8;
		factors.push("Description added");
	}
	if (vehicle.mileage !== null && vehicle.mileage !== void 0) {
		score += 8;
		factors.push("Mileage provided");
	}
	if (vehicle.documents_status && vehicle.documents_status !== "Unknown") {
		score += 12;
		factors.push("Documents status");
	}
	if (vehicle.year && vehicle.year >= 2e3) {
		score += 7;
		factors.push("Year provided");
	}
	if (vehicle.phone) {
		score += 8;
		factors.push("Contact available");
	}
	const bounded = Math.min(100, score);
	return {
		score: bounded,
		label: bounded >= 80 ? "Excellent" : bounded >= 60 ? "Good" : "Needs details",
		labelAr: bounded >= 80 ? "ممتاز" : bounded >= 60 ? "جيد" : "يحتاج تفاصيل",
		factors
	};
}
function calculateDeal(price, brand, model, year, allVehicles) {
	if (!price || price <= 0) return null;
	const priceOf = (v) => v.price_type === "fixed" ? v.fixed_price ?? 0 : v.current_highest_bid ?? v.starting_price ?? 0;
	const similar = allVehicles.filter((v) => v.brand === brand && v.model === model && v.year === year && (v.status === "active" || v.status === "sold") && priceOf(v) > 0);
	if (similar.length < MIN_SAMPLE) return null;
	const avg = similar.reduce((sum, v) => sum + priceOf(v), 0) / similar.length;
	const diff = (price - avg) / avg * 100;
	if (diff <= -5) return {
		rating: "great",
		label: "Great Price",
		labelAr: "سعر ممتاز",
		badgeClass: "bg-green-500/20 text-green-400 border-green-500/40",
		diffPercent: Math.abs(diff),
		averagePrice: avg,
		similarCount: similar.length,
		tooltip: `This price is ${Math.abs(diff).toFixed(0)}% below average for ${brand} ${model} ${year} (${similar.length} listings compared).`
	};
	if (diff > 5) return {
		rating: "above",
		label: "Above Market",
		labelAr: "أعلى من السوق",
		badgeClass: "bg-zinc-500/20 text-zinc-300 border-zinc-500/40",
		diffPercent: diff,
		averagePrice: avg,
		similarCount: similar.length,
		tooltip: `This price is ${diff.toFixed(0)}% above average for ${brand} ${model} ${year} (${similar.length} listings compared).`
	};
	return {
		rating: "fair",
		label: "Fair Price",
		labelAr: "سعر عادل",
		badgeClass: "bg-gold/20 text-gold border-gold/40",
		diffPercent: diff,
		averagePrice: avg,
		similarCount: similar.length,
		tooltip: `This price is within ±5% of the average for ${brand} ${model} ${year} (${similar.length} listings compared).`
	};
}
function CompareTray() {
	const ids = useCompare();
	const [open, setOpen] = import_react.useState(false);
	if (ids.length === 0) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "fixed z-40 premium-card gold-border rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3 flex items-center gap-2 sm:gap-3 shadow-[0_10px_40px_-10px_rgba(212,175,55,0.5)] backdrop-blur-xl bg-background/90",
		style: {
			top: "50%",
			left: "50%",
			transform: "translate(-50%, -50%)"
		},
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-1.5 text-[10px] sm:text-xs uppercase tracking-widest text-gold whitespace-nowrap",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(Scale, { className: "h-4 w-4 shrink-0" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "hidden sm:inline",
						children: "Compare ·"
					}),
					" ",
					ids.length,
					"/4"
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				variant: "gold",
				size: "sm",
				disabled: ids.length < 2,
				onClick: () => setOpen(true),
				className: "text-xs sm:text-sm",
				children: "Start Comparison"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				variant: "ghost",
				size: "icon",
				className: "h-7 w-7 sm:h-8 sm:w-8 shrink-0",
				onClick: () => compareStore.clear(),
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-3.5 w-3.5 sm:h-4 sm:w-4 text-destructive" })
			})
		]
	}), /* @__PURE__ */ import_jsx_runtime.jsx(Dialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogContent, {
			className: "sm:max-w-6xl max-w-[95vw] bg-background border-gold/40 p-0 overflow-hidden",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx(DialogHeader, {
				className: "px-4 sm:px-5 pt-4 sm:pt-5 pb-3 border-b border-border/60",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogTitle, {
					className: "font-display text-lg sm:text-xl gold-text flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Scale, { className: "h-5 w-5 text-gold" }), " Luxury Compare"]
				})
			}), /* @__PURE__ */ import_jsx_runtime.jsx(CompareTable, { ids })]
		})
	})] });
}
var ROWS = [
	{
		label: "Year",
		key: "year",
		format: (v) => v ? String(v) : "—"
	},
	{
		label: "Mileage",
		key: "mileage",
		format: (v) => v ? `${Number(v).toLocaleString()} km` : "—"
	},
	{
		label: "Fuel",
		key: "fuel_type",
		format: (v) => v ? String(v) : "—"
	},
	{
		label: "Transmission",
		key: "transmission",
		format: (v) => v ? String(v) : "—"
	},
	{
		label: "Engine",
		key: "engine_type",
		format: (v) => v ? String(v) : "—"
	},
	{
		label: "Wilaya",
		key: "wilaya",
		format: (v) => v ? String(v) : "—"
	},
	{
		label: "Condition",
		key: "paint_condition",
		format: (v) => v ? String(v) : "—"
	}
];
function priceOf(v) {
	return v.price_type === "fixed" ? v.fixed_price ?? 0 : v.current_highest_bid ?? v.starting_price ?? 0;
}
function DealIndicator({ v, allVehicles }) {
	const deal = calculateDeal(priceOf(v), v.brand, v.model, v.year, allVehicles);
	if (!deal) return /* @__PURE__ */ import_jsx_runtime.jsx("span", {
		className: "text-xs text-muted-foreground",
		children: "—"
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border ${deal.badgeClass}`,
		title: deal.tooltip,
		children: [
			deal.rating === "great" && /* @__PURE__ */ import_jsx_runtime.jsx(Star, { className: "h-2.5 w-2.5" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "font-medium",
				children: deal.label
			}),
			deal.diffPercent !== 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
				className: "text-muted-foreground text-[9px]",
				children: [
					deal.diffPercent > 0 ? "+" : "",
					deal.diffPercent.toFixed(0),
					"%"
				]
			})
		]
	});
}
function PriceDropIndicator({ v }) {
	const price = priceOf(v);
	if (!(v.previous_price && v.previous_price > price)) return null;
	const savings = v.previous_price - price;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex items-center gap-1 text-[10px] text-green-400 mt-0.5",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(TrendingDown, { className: "h-2.5 w-2.5" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "line-through text-muted-foreground",
				children: formatDZD(v.previous_price)
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["Save ", formatDZD(savings)] })
		]
	});
}
function DocumentsStatus({ v }) {
	const status = v.documents_status;
	if (!status) return /* @__PURE__ */ import_jsx_runtime.jsx("span", {
		className: "text-xs text-muted-foreground",
		children: "—"
	});
	const isClean = status.toLowerCase().includes("clean") || status.toLowerCase().includes("ok") || status.toLowerCase().includes("yes");
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border ${isClean ? "bg-green-500/15 text-green-400 border-green-500/40" : "bg-zinc-500/15 text-zinc-300 border-zinc-500/40"}`,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(FileText, { className: "h-2.5 w-2.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: "font-medium",
			children: status
		})]
	});
}
function CompareTable({ ids }) {
	const [vehicles, setVehicles] = import_react.useState([]);
	const [allVehicles, setAllVehicles] = import_react.useState([]);
	const [loading, setLoading] = import_react.useState(true);
	const [error, setError] = import_react.useState(null);
	const [highlight, setHighlight] = import_react.useState(false);
	import_react.useEffect(() => {
		async function load() {
			if (!realtimeDb) {
				setLoading(false);
				setError("Database unavailable");
				return;
			}
			setLoading(true);
			setError(null);
			const loaded = [];
			try {
				const allSnap = await get(ref(realtimeDb, "vehicles"));
				const all = [];
				if (allSnap.exists()) {
					const data = allSnap.val();
					for (const [vid, val] of Object.entries(data)) all.push({
						id: vid,
						brand: val.brand || "",
						model: val.model || "",
						year: val.year || 0,
						mileage: val.mileage || 0,
						fuel_type: val.fuel_type || "",
						transmission: val.transmission || "",
						engine_type: val.engine_type,
						wilaya: val.wilaya || "",
						paint_condition: val.paint_condition,
						documents_status: val.documents_status,
						photos: val.photos || [],
						images: val.images || [],
						price_type: val.price_type || "fixed",
						fixed_price: val.fixed_price,
						current_highest_bid: val.current_highest_bid,
						starting_price: val.starting_price,
						previous_price: val.previous_price ?? null,
						status: val.status || "active"
					});
				}
				setAllVehicles(all);
				for (const id of ids) {
					const snap = await get(ref(realtimeDb, `vehicles/${id}`));
					if (snap.exists()) {
						const data = snap.val();
						loaded.push({
							id,
							brand: data.brand || "",
							model: data.model || "",
							year: data.year || 0,
							mileage: data.mileage || 0,
							fuel_type: data.fuel_type || "",
							transmission: data.transmission || "",
							engine_type: data.engine_type,
							wilaya: data.wilaya || "",
							paint_condition: data.paint_condition,
							documents_status: data.documents_status,
							photos: data.photos || [],
							images: data.images || [],
							price_type: data.price_type || "fixed",
							fixed_price: data.fixed_price,
							current_highest_bid: data.current_highest_bid,
							starting_price: data.starting_price,
							previous_price: data.previous_price ?? null,
							status: data.status || "active"
						});
					}
				}
				setVehicles(loaded);
			} catch (err) {
				console.error("Error loading vehicles for comparison:", err);
				setError("Failed to load vehicles");
			}
			setLoading(false);
		}
		load();
	}, [ids]);
	if (loading) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "py-10 text-center text-muted-foreground text-sm",
		children: "Loading comparison…"
	});
	if (error) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "py-10 text-center text-destructive text-sm",
		children: error
	});
	if (vehicles.length === 0) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "py-10 text-center text-muted-foreground text-sm",
		children: "No vehicles found."
	});
	const differingLabels = highlight ? new Set(ROWS.filter((row) => {
		const values = vehicles.map((v) => {
			const val = v[row.key];
			return row.format ? row.format(val) : String(val ?? "—");
		});
		return new Set(values).size > 1;
	}).map((r) => r.label)) : /* @__PURE__ */ new Set();
	const priceValues = vehicles.map((v) => priceOf(v));
	const priceDiffers = highlight && new Set(priceValues).size > 1;
	Math.max(...priceValues);
	const minPrice = Math.min(...priceValues.filter((p) => p > 0));
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "overflow-x-auto max-h-[70vh]",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center justify-end gap-2 px-4 sm:px-5 py-2 border-b border-border/40 sticky top-0 bg-background z-20",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-xs text-muted-foreground",
					children: "Highlight differences"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					onClick: () => setHighlight(!highlight),
					className: "text-gold",
					children: highlight ? /* @__PURE__ */ import_jsx_runtime.jsx(ToggleRight, { className: "h-6 w-6" }) : /* @__PURE__ */ import_jsx_runtime.jsx(ToggleLeft, { className: "h-6 w-6" })
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("table", {
				className: "hidden sm:table w-full text-sm",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("thead", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
					className: "border-b border-border/60",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("th", {
						className: "w-28 lg:w-32 sticky left-0 bg-background z-10 px-3 py-2 text-left text-xs uppercase tracking-widest text-muted-foreground font-medium",
						children: "Vehicle"
					}), vehicles.map((v) => /* @__PURE__ */ import_jsx_runtime.jsx("th", {
						className: "px-3 py-2 align-bottom min-w-[140px] lg:min-w-[170px]",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "aspect-[4/3] rounded-lg overflow-hidden bg-charcoal mb-2 relative",
									children: [(v.photos?.[0] || v.images?.[0]) && /* @__PURE__ */ import_jsx_runtime.jsx("img", {
										src: v.photos?.[0] || v.images?.[0],
										className: "h-full w-full object-cover",
										alt: `${v.brand} ${v.model}`
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										onClick: () => compareStore.remove(v.id),
										className: "absolute top-1.5 right-1.5 h-6 w-6 rounded-full bg-black/70 hover:bg-black grid place-items-center transition",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-3 w-3 text-gold" })
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "font-display text-sm leading-tight",
									children: [
										v.brand,
										" ",
										v.model
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-xs text-muted-foreground mt-0.5",
									children: v.year
								})
							]
						})
					}, v.id))]
				}) }), /* @__PURE__ */ import_jsx_runtime.jsxs("tbody", { children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
						className: `border-b border-border/40 ${priceDiffers ? "bg-gold/10" : ""}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("td", {
							className: "px-3 py-2.5 text-xs uppercase tracking-widest text-muted-foreground font-medium sticky left-0 bg-background z-10",
							children: "Price"
						}), vehicles.map((v) => {
							const p = priceOf(v);
							const isBest = highlight && priceDiffers && p === minPrice && p > 0;
							return /* @__PURE__ */ import_jsx_runtime.jsxs("td", {
								className: "px-3 py-2.5",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: isBest ? "text-green-400 font-display font-bold" : "font-medium",
										children: [p ? formatDZD(p) : "—", isBest && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-[10px] text-green-400/70 ml-1",
											children: "★ Best"
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-[9px] text-muted-foreground",
										children: p ? formatDZDArabic(p) : ""
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(PriceDropIndicator, { v })
								]
							}, v.id);
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
						className: "border-b border-border/40",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("td", {
							className: "px-3 py-2.5 text-xs uppercase tracking-widest text-muted-foreground font-medium sticky left-0 bg-background z-10",
							children: "Market Deal"
						}), vehicles.map((v) => /* @__PURE__ */ import_jsx_runtime.jsx("td", {
							className: "px-3 py-2.5",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(DealIndicator, {
								v,
								allVehicles
							})
						}, v.id))]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
						className: "border-b border-border/40",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("td", {
							className: "px-3 py-2.5 text-xs uppercase tracking-widest text-muted-foreground font-medium sticky left-0 bg-background z-10",
							children: "Documents"
						}), vehicles.map((v) => /* @__PURE__ */ import_jsx_runtime.jsx("td", {
							className: "px-3 py-2.5",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(DocumentsStatus, { v })
						}, v.id))]
					}),
					ROWS.map((r) => {
						const isDiff = differingLabels.has(r.label);
						return /* @__PURE__ */ import_jsx_runtime.jsxs("tr", {
							className: `border-b border-border/40 ${isDiff ? "bg-gold/10" : ""}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("td", {
								className: "px-3 py-2.5 text-xs uppercase tracking-widest text-muted-foreground font-medium sticky left-0 bg-background z-10",
								children: r.label
							}), vehicles.map((v) => {
								const val = v[r.key];
								const formatted = r.format ? r.format(val) : String(val ?? "—");
								return /* @__PURE__ */ import_jsx_runtime.jsx("td", {
									className: "px-3 py-2.5",
									children: formatted
								}, v.id);
							})]
						}, r.label);
					})
				] })]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "sm:hidden divide-y divide-border/40",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex gap-2 p-3 overflow-x-auto no-scrollbar",
						children: vehicles.map((v) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "shrink-0 w-32",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "relative aspect-[4/3] rounded-lg overflow-hidden bg-charcoal mb-1.5",
									children: [(v.photos?.[0] || v.images?.[0]) && /* @__PURE__ */ import_jsx_runtime.jsx("img", {
										src: v.photos?.[0] || v.images?.[0],
										className: "h-full w-full object-cover",
										alt: `${v.brand} ${v.model}`
									}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										onClick: () => compareStore.remove(v.id),
										className: "absolute top-1 right-1 h-5 w-5 rounded-full bg-black/70 grid place-items-center",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-3 w-3 text-gold" })
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "font-display text-xs leading-tight truncate",
									children: [
										v.brand,
										" ",
										v.model
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-[10px] text-muted-foreground",
									children: v.year
								})
							]
						}, v.id))
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: `flex items-start gap-2 px-3 py-2.5 ${priceDiffers ? "bg-gold/10" : ""}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "w-20 shrink-0 text-[10px] uppercase tracking-widest text-muted-foreground font-medium pt-0.5",
							children: "Price"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex gap-2 flex-1 overflow-x-auto no-scrollbar",
							children: vehicles.map((v) => {
								const p = priceOf(v);
								const isBest = highlight && priceDiffers && p === minPrice && p > 0;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-[80px]",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: `text-xs ${isBest ? "text-green-400 font-bold" : "font-medium"}`,
										children: [p ? formatDZD(p) : "—", isBest && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-[9px] text-green-400/70 ml-0.5",
											children: "★"
										})]
									}), /* @__PURE__ */ import_jsx_runtime.jsx(PriceDropIndicator, { v })]
								}, v.id);
							})
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-start gap-2 px-3 py-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "w-20 shrink-0 text-[10px] uppercase tracking-widest text-muted-foreground font-medium pt-0.5",
							children: "Deal"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex gap-2 flex-1 overflow-x-auto no-scrollbar",
							children: vehicles.map((v) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "min-w-[80px]",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(DealIndicator, {
									v,
									allVehicles
								})
							}, v.id))
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-start gap-2 px-3 py-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "w-20 shrink-0 text-[10px] uppercase tracking-widest text-muted-foreground font-medium pt-0.5",
							children: "Docs"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "flex gap-2 flex-1 overflow-x-auto no-scrollbar",
							children: vehicles.map((v) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "min-w-[80px]",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(DocumentsStatus, { v })
							}, v.id))
						})]
					}),
					ROWS.map((r) => {
						const isDiff = differingLabels.has(r.label);
						return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: `flex items-center gap-2 px-3 py-2.5 ${isDiff ? "bg-gold/10" : ""}`,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "w-20 shrink-0 text-[10px] uppercase tracking-widest text-muted-foreground font-medium",
								children: r.label
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex gap-2 flex-1 overflow-x-auto no-scrollbar",
								children: vehicles.map((v) => {
									const val = v[r.key];
									const formatted = r.format ? r.format(val) : String(val ?? "—");
									return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "min-w-[80px] text-xs",
										children: formatted
									}, v.id);
								})
							})]
						}, r.label);
					})
				]
			})
		]
	});
}
var Popover = Popover$1;
var PopoverTrigger = PopoverTrigger$1;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(PopoverPortal, { children: /* @__PURE__ */ import_jsx_runtime.jsx(PopoverContent$1, {
	ref,
	align,
	sideOffset,
	className: cn("z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)", className),
	...props
}) }));
PopoverContent.displayName = PopoverContent$1.displayName;
function NotificationBell() {
	const { user } = useAuth();
	const [items, setItems] = import_react.useState([]);
	const [open, setOpen] = import_react.useState(false);
	const load = import_react.useCallback(() => {
		if (!user || !realtimeDb) {
			setItems([]);
			return;
		}
		const userNotifRef = ref(realtimeDb, `users/${user.uid}/notifications`);
		const broadcastRef = ref(realtimeDb, "broadcasts");
		const handleNotifs = (snap) => {
			const personal = [];
			if (snap.exists()) {
				const data = snap.val();
				for (const [id, n] of Object.entries(data)) personal.push({
					id,
					title: typeof n?.title === "string" ? n.title : "Notification",
					body: typeof n?.body === "string" ? n.body : null,
					read: Boolean(n?.read),
					created_at: typeof n?.created_at === "string" ? n.created_at : (/* @__PURE__ */ new Date()).toISOString(),
					kind: "personal"
				});
			}
			get(broadcastRef).then((bSnap) => {
				const broadcasts = [];
				if (bSnap.exists()) {
					const bData = bSnap.val();
					for (const [id, b] of Object.entries(bData)) broadcasts.push({
						id: `b-${id}`,
						title: typeof b?.title === "string" ? b.title : "Broadcast",
						body: typeof b?.body === "string" ? b.body : null,
						read: false,
						created_at: typeof b?.created_at === "string" ? b.created_at : (/* @__PURE__ */ new Date()).toISOString(),
						kind: "broadcast"
					});
				}
				const merged = [...personal, ...broadcasts].sort((a, z) => +new Date(z.created_at) - +new Date(a.created_at));
				setItems(merged);
			}).catch(() => {
				const merged = personal.sort((a, z) => +new Date(z.created_at) - +new Date(a.created_at));
				setItems(merged);
			});
		};
		const handleError = () => {
			setItems([]);
		};
		onValue(userNotifRef, handleNotifs, handleError);
		return () => off(userNotifRef, "value", handleNotifs);
	}, [user]);
	import_react.useEffect(() => {
		const unsub = load();
		return () => {
			if (unsub) unsub();
		};
	}, [load]);
	const unread = items.filter((n) => !n.read && n.kind === "personal").length;
	const markAllRead = async () => {
		if (!user || !realtimeDb) return;
		try {
			const userNotifRef = ref(realtimeDb, `users/${user.uid}/notifications`);
			const snap = await get(userNotifRef);
			if (snap.exists()) {
				const data = snap.val();
				for (const [id, n] of Object.entries(data)) if (!n.read) await update(ref(realtimeDb, `users/${user.uid}/notifications/${id}`), { read: true });
			}
			setItems(items.map((n) => n.kind === "personal" ? {
				...n,
				read: true
			} : n));
		} catch (e) {
			console.error("Error marking notifications as read:", e);
		}
	};
	if (!user) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsxs(Popover, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
				className: "relative h-9 w-9 grid place-items-center rounded-md hover:bg-gold-soft/40 transition",
				"aria-label": "Notifications",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: "h-4 w-4 text-gold" }), unread > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full gold-gradient text-gold-foreground text-[10px] font-bold grid place-items-center",
					children: unread > 9 ? "9+" : unread
				})]
			})
		}), /* @__PURE__ */ import_jsx_runtime.jsxs(PopoverContent, {
			align: "end",
			className: "w-80 bg-charcoal border-gold/40 p-0 max-h-[70vh] overflow-y-auto",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between p-3 border-b border-border sticky top-0 bg-charcoal z-10",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "text-sm font-semibold gold-text",
						children: "Notifications"
					}), unread > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						onClick: markAllRead,
						className: "text-[11px] text-gold/80 hover:text-gold",
						children: "Mark all read"
					})]
				}),
				items.length === 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "p-8 text-center text-xs text-muted-foreground",
					children: "No notifications"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "divide-y divide-border/60",
					children: items.map((n) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: `p-3 ${n.read ? "opacity-70" : "bg-gold-soft/20"}`,
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "text-sm font-semibold flex items-center gap-1",
								children: [n.kind === "broadcast" && /* @__PURE__ */ import_jsx_runtime.jsx(Megaphone, { className: "h-3 w-3 text-gold inline" }), n.title]
							}),
							n.body && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-xs text-muted-foreground mt-0.5 line-clamp-3",
								children: n.body
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[10px] text-gold/60 mt-1 uppercase tracking-widest",
								children: new Date(n.created_at).toLocaleString()
							})
						]
					}, n.id))
				})
			]
		})]
	});
}
var TEN_MINUTES_MS = 6e5;
var STORAGE_KEY = "gal:reminder:lastShown";
function getLastShown() {
	if (typeof window === "undefined") return Date.now();
	try {
		const stored = sessionStorage.getItem(STORAGE_KEY);
		return stored ? Number(stored) : 0;
	} catch {
		return 0;
	}
}
function setLastShown(ts) {
	if (typeof window === "undefined") return;
	try {
		sessionStorage.setItem(STORAGE_KEY, String(ts));
	} catch {}
}
function SubscriptionReminderModal({ shouldShow }) {
	const [open, setOpen] = import_react.useState(false);
	const navigate = useNavigate();
	import_react.useEffect(() => {
		if (!shouldShow) {
			setOpen(false);
			return;
		}
		const check = () => {
			if (Date.now() - getLastShown() >= TEN_MINUTES_MS) setOpen(true);
		};
		check();
		const interval = setInterval(check, 3e4);
		return () => clearInterval(interval);
	}, [shouldShow]);
	const handleClose = import_react.useCallback(() => {
		setLastShown(Date.now());
		setOpen(false);
	}, []);
	const handleSubscribe = import_react.useCallback(() => {
		setLastShown(Date.now());
		setOpen(false);
		navigate({ to: "/plans" });
	}, [navigate]);
	if (!shouldShow) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsx(Dialog, {
		open,
		onOpenChange: (v) => {
			if (!v) handleClose();
		},
		children: /* @__PURE__ */ import_jsx_runtime.jsx(DialogContent, {
			className: "max-w-md bg-background border-gold/40 overflow-hidden p-0",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						onClick: handleClose,
						className: "absolute top-3 right-3 z-10 h-8 w-8 rounded-full bg-background/60 hover:bg-background/90 grid place-items-center text-muted-foreground hover:text-foreground transition",
						"aria-label": "Close",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "gold-gradient h-1.5 w-full" }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "p-6 text-center",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "h-16 w-16 mx-auto mb-4 rounded-full bg-gold/10 grid place-items-center shadow-[0_0_30px_rgba(212,175,55,0.2)]",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className: "h-8 w-8 text-gold" })
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
								className: "font-display text-2xl gold-text mb-2",
								children: "Upgrade to Premium!"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-muted-foreground leading-relaxed mb-5",
								children: "Unlock unlimited direct chats, reveal seller phone numbers instantly, and get exclusive access to premium listings."
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex items-center justify-center gap-2 mb-5",
								children: /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "inline-flex items-center gap-1.5 text-xs text-gold border border-gold/30 rounded-full px-3 py-1.5 bg-gold-soft/20",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(Tag, { className: "h-3 w-3" }),
										" Use code ",
										/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
											className: "font-bold",
											children: "START30"
										}),
										" for 30 days free!"
									]
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-2 mb-5 text-left",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 text-sm text-foreground/80",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-4 w-4 text-gold shrink-0" }), " Unlimited direct chats with sellers"]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 text-sm text-foreground/80",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-4 w-4 text-gold shrink-0" }), " Instant phone number reveal"]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 text-sm text-foreground/80",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-4 w-4 text-gold shrink-0" }), " Exclusive premium listings access"]
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								variant: "gold",
								className: "w-full mb-2",
								onClick: handleSubscribe,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className: "h-4 w-4 mr-2" }), " Subscribe Now"]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								onClick: handleClose,
								className: "text-xs text-muted-foreground hover:text-foreground transition",
								children: "Maybe later"
							})
						]
					})
				]
			})
		})
	});
}
var TABLE_PATHS = {
	vehicle_likes: "vehicleLikes",
	vehicle_favorites: "vehicleFavorites"
};
function tableQuery(table) {
	const tablePath = TABLE_PATHS[table] ?? table;
	const filters = {};
	let selected = "*";
	let operation = "select";
	let orderBy = null;
	let rowLimit = null;
	let updateValues = null;
	const execute = async () => {
		const database = realtimeDb;
		if (!database) return {
			data: null,
			error: /* @__PURE__ */ new Error("Firebase Realtime Database is not configured")
		};
		try {
			const raw = (await get(ref(database, tablePath))).val();
			let matches = (raw && typeof raw === "object" && !Array.isArray(raw) ? Object.entries(raw).flatMap(([id, value]) => {
				if ((table === "vehicle_likes" || table === "vehicle_favorites") && value && typeof value === "object") return Object.entries(value).map(([userId, record]) => ({
					id: `${id}/${userId}`,
					vehicle_id: id,
					user_id: userId,
					...record && typeof record === "object" ? record : {}
				}));
				return [{
					id,
					...value && typeof value === "object" ? value : {}
				}];
			}) : []).filter((row) => Object.entries(filters).every(([key, filter]) => {
				const actual = row[key];
				return filter.operator === "in" ? Array.isArray(filter.value) && filter.value.includes(actual) : actual === filter.value;
			}));
			if (orderBy) {
				const { key, ascending } = orderBy;
				matches = [...matches].sort((left, right) => {
					const a = left[key];
					const b = right[key];
					const comparison = typeof a === "number" && typeof b === "number" ? a - b : String(a ?? "").localeCompare(String(b ?? ""), void 0, { numeric: true });
					return ascending ? comparison : -comparison;
				});
			}
			if (rowLimit !== null) matches = matches.slice(0, rowLimit);
			if (operation !== "select" && Object.keys(filters).length === 0) return {
				data: null,
				error: /* @__PURE__ */ new Error("A filter is required for database updates and deletes")
			};
			if (operation === "delete") {
				await Promise.all(matches.map((row) => remove(ref(database, `${tablePath}/${row.id}`))));
				return {
					data: null,
					error: null,
					count: matches.length
				};
			}
			if (operation === "update") {
				const patch = updateValues;
				if (!patch || Object.keys(patch).length === 0) return {
					data: null,
					error: /* @__PURE__ */ new Error("Update values are required")
				};
				await Promise.all(matches.map((row) => update(ref(database, `${tablePath}/${row.id}`), patch)));
				return {
					data: null,
					error: null,
					count: matches.length
				};
			}
			const data = selected === "*" ? matches : matches.map((row) => Object.fromEntries(selected.split(",").map((key) => [key.trim(), row[key.trim()]])));
			return {
				data,
				error: null,
				count: data.length
			};
		} catch (error) {
			return {
				data: null,
				error: error instanceof Error ? error : /* @__PURE__ */ new Error("Firebase operation failed")
			};
		}
	};
	const query = {
		select(columns = "*", _options) {
			selected = columns;
			operation = "select";
			return query;
		},
		eq(key, value) {
			filters[key] = {
				operator: "eq",
				value
			};
			return query;
		},
		in(key, values) {
			filters[key] = {
				operator: "in",
				value: values
			};
			return query;
		},
		order(key, options) {
			orderBy = {
				key,
				ascending: options?.ascending ?? true
			};
			return query;
		},
		limit(value) {
			rowLimit = Number.isFinite(value) ? Math.max(0, Math.floor(value)) : null;
			return query;
		},
		maybeSingle: async () => {
			const result = await execute();
			return {
				data: Array.isArray(result.data) ? result.data[0] ?? null : null,
				error: result.error
			};
		},
		then(resolve, reject) {
			return execute().then(resolve, reject);
		},
		insert: async (values) => {
			const database = realtimeDb;
			if (!database) return {
				data: null,
				error: /* @__PURE__ */ new Error("Firebase Realtime Database is not configured")
			};
			try {
				await Promise.all((Array.isArray(values) ? values : [values]).map((value) => {
					if ((table === "vehicle_likes" || table === "vehicle_favorites") && typeof value.vehicle_id === "string" && typeof value.user_id === "string") return set(ref(database, `${tablePath}/${value.vehicle_id}/${value.user_id}`), value);
					return set(push(ref(database, tablePath)), value);
				}));
				return {
					data: null,
					error: null
				};
			} catch (error) {
				return {
					data: null,
					error: error instanceof Error ? error : /* @__PURE__ */ new Error("Firebase insert failed")
				};
			}
		},
		delete() {
			operation = "delete";
			return query;
		},
		update(values) {
			operation = "update";
			updateValues = values;
			return query;
		},
		upsert(values) {
			return query.insert(values);
		},
		throwOnError() {
			return query;
		}
	};
	return query;
}
function getFirebaseStore() {
	return realtimeDb ? { from: (table) => tableQuery(table) } : null;
}
async function fetchPlatformSettings() {
	if (!realtimeDb) return null;
	const value = (await get(ref(realtimeDb, "site_settings"))).val();
	return value && typeof value === "object" ? value : null;
}
function normalizeVehicleImages(...values) {
	const urls = /* @__PURE__ */ new Set();
	const visited = /* @__PURE__ */ new WeakSet();
	const imageKeys = /* @__PURE__ */ new Set([
		"images",
		"photos",
		"image_urls",
		"imageUrls",
		"photo_urls",
		"photoUrls",
		"image",
		"photo",
		"url",
		"secure_url",
		"secureUrl",
		"downloadURL",
		"downloadUrl",
		"src",
		"image_url",
		"imageUrl",
		"photo_url",
		"photoUrl",
		"download_url",
		"thumbnail",
		"thumbnail_url",
		"thumbnailUrl",
		"path"
	]);
	const visit = (value, inMedia = false) => {
		if (typeof value === "string") {
			const text = value.trim();
			if (!text) return;
			if (text.startsWith("[") || text.startsWith("{")) try {
				visit(JSON.parse(text), inMedia);
				return;
			} catch {}
			if (/^data:image\//i.test(text)) {
				urls.add(text);
				return;
			}
			for (const part of text.split(/\n+|\|+|,\s*(?=https?:\/\/|blob:)/i)) {
				const url = part.trim();
				if (/^(https?:\/\/|blob:)\S+$/i.test(url)) urls.add(url);
			}
			return;
		}
		if (!value || typeof value !== "object" || visited.has(value)) return;
		visited.add(value);
		if (Array.isArray(value)) {
			value.forEach((item) => visit(item, true));
			return;
		}
		for (const [key, child] of Object.entries(value)) if (imageKeys.has(key)) visit(child, true);
		else if (inMedia) visit(child, true);
	};
	values.forEach((value) => visit(value));
	return [...urls];
}
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ import_jsx_runtime.jsx("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
var EMPTY_SETTINGS = {
	whatsapp_number: "",
	viber_number: "",
	support_phone: "",
	facebook_url: "",
	instagram_url: "",
	tiktok_url: "",
	baridi_mob_number: "",
	appointment_email: "",
	gmail_address: ""
};
function CustomerServiceFooter() {
	const [settings, setSettings] = import_react.useState(EMPTY_SETTINGS);
	const [feedbackOpen, setFeedbackOpen] = import_react.useState(false);
	const [feedbackText, setFeedbackText] = import_react.useState("");
	const [feedbackCategory, setFeedbackCategory] = import_react.useState("general");
	const [submittingFeedback, setSubmittingFeedback] = import_react.useState(false);
	const auth = useAuth();
	const user = auth?.user;
	auth?.access;
	const [language, setLanguage] = import_react.useState(() => {
		if (typeof document === "undefined") return "ar";
		const saved = document.cookie.match(/(?:^|; )grand-auto-language=([^;]+)/)?.[1];
		return saved === "en" || saved === "fr" || saved === "ar" ? saved : document.documentElement.lang || "ar";
	});
	const changeLanguage = (nextLanguage) => {
		setLanguage(nextLanguage);
		if (typeof document !== "undefined") {
			document.documentElement.lang = nextLanguage;
			document.documentElement.dir = nextLanguage === "ar" ? "rtl" : "ltr";
			document.cookie = `grand-auto-language=${nextLanguage}; Max-Age=31536000; Path=/; SameSite=Lax`;
		}
		window.dispatchEvent(new CustomEvent("grand-auto-language", { detail: nextLanguage }));
	};
	import_react.useEffect(() => {
		fetchPlatformSettings().then((supaData) => {
			if (supaData) setSettings((prev) => ({
				...prev,
				...supaData
			}));
		}).catch(() => {});
		if (!realtimeDb) return;
		const settingsRef = ref(realtimeDb, "site_settings");
		const handle = (snapshot) => {
			const data = snapshot.val() || {};
			if (Object.keys(data).length > 0) setSettings({
				whatsapp_number: data.whatsapp_number || "",
				viber_number: data.viber_number || data.viber || "",
				support_phone: data.support_phone || "",
				facebook_url: data.facebook_url || "",
				instagram_url: data.instagram_url || "",
				tiktok_url: data.tiktok_url || "",
				baridi_mob_number: data.baridi_mob_number || "",
				appointment_email: data.appointment_email || "",
				gmail_address: data.gmail_address || ""
			});
		};
		onValue(settingsRef, handle, () => {});
		return () => off(settingsRef, "value", handle);
	}, []);
	const whatsappLink = settings.whatsapp_number ? `https://wa.me/${settings.whatsapp_number.replace(/\D/g, "")}` : "#";
	const viberLink = settings.viber_number ? `viber://chat?number=${encodeURIComponent(settings.viber_number.replace(/[^+\d]/g, ""))}` : "#";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("footer", {
		className: "border-t border-border/60 bg-charcoal/40 py-8 mt-auto",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-1 md:grid-cols-3 gap-8",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: "/my-logo.png.PNG",
								alt: "GRAND Auto Luxe",
								className: "h-11 w-11 shrink-0 rounded-lg object-contain"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "font-display text-lg leading-none tracking-wide",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "gold-shine font-bold",
										children: "GRAND"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "gold-text",
										children: "A"
									}),
									" ",
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "gold-text",
										children: "Auto Luxe"
									})
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[10px] uppercase tracking-[0.2em] text-gold/70",
								children: "Algeria · Premium"
							})] })]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-muted-foreground",
							children: "A vehicle marketplace for browsing listings and connecting with sellers across Algeria."
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "font-semibold text-sm uppercase tracking-wider",
							children: "Quick Links"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("nav", {
							className: "flex flex-col gap-2 text-sm",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									onClick: () => setFeedbackOpen(true),
									className: "text-muted-foreground hover:text-gold transition-colors text-left flex items-center gap-1.5",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Lightbulb, { className: "h-3.5 w-3.5" }), " اقتراحات · Suggest Improvements"]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/plans",
									className: "text-muted-foreground hover:text-gold transition-colors",
									children: "Subscription Plans · الاشتراكات"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/privacy",
									className: "text-muted-foreground hover:text-gold transition-colors",
									children: "Privacy & Disclaimer · الخصوصية"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/auth",
									className: "text-muted-foreground hover:text-gold transition-colors",
									children: "Sign In / Register"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: "/reels",
									className: "text-muted-foreground hover:text-gold transition-colors",
									children: "Reels"
								})
							]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "font-semibold text-sm uppercase tracking-wider",
								children: "Customer Service"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-wrap gap-3",
								children: [
									settings.whatsapp_number && /* @__PURE__ */ import_jsx_runtime.jsx("a", {
										href: whatsappLink,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "h-10 w-10 rounded-full bg-green-600/10 hover:bg-green-600/20 flex items-center justify-center transition-colors group",
										title: "WhatsApp",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-5 w-5 text-green-600 group-hover:scale-110 transition-transform" })
									}),
									settings.viber_number && /* @__PURE__ */ import_jsx_runtime.jsx("a", {
										href: viberLink,
										className: "h-10 w-10 rounded-full bg-purple-600/10 hover:bg-purple-600/20 flex items-center justify-center transition-colors group",
										title: "Viber",
										"aria-label": "تواصل عبر Viber",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(PhoneCall, { className: "h-5 w-5 text-purple-500 group-hover:scale-110 transition-transform" })
									}),
									settings.instagram_url && /* @__PURE__ */ import_jsx_runtime.jsx("a", {
										href: settings.instagram_url,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "h-10 w-10 rounded-full bg-pink-600/10 hover:bg-pink-600/20 flex items-center justify-center transition-colors group",
										title: "Instagram",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Instagram, { className: "h-5 w-5 text-pink-600 group-hover:scale-110 transition-transform" })
									}),
									settings.facebook_url && /* @__PURE__ */ import_jsx_runtime.jsx("a", {
										href: settings.facebook_url,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "h-10 w-10 rounded-full bg-blue-600/10 hover:bg-blue-600/20 flex items-center justify-center transition-colors group",
										title: "Facebook",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Facebook, { className: "h-5 w-5 text-blue-600 group-hover:scale-110 transition-transform" })
									}),
									settings.tiktok_url && /* @__PURE__ */ import_jsx_runtime.jsx("a", {
										href: settings.tiktok_url,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "h-10 w-10 rounded-full bg-gray-600/10 hover:bg-gray-600/20 flex items-center justify-center transition-colors group",
										title: "TikTok",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Music2, { className: "h-5 w-5 text-gray-800 dark:text-gray-200 group-hover:scale-110 transition-transform" })
									}),
									settings.gmail_address && /* @__PURE__ */ import_jsx_runtime.jsx("a", {
										href: `mailto:${settings.gmail_address}`,
										className: "h-10 w-10 rounded-full bg-red-600/10 hover:bg-red-600/20 flex items-center justify-center transition-colors group",
										title: "Email",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Mail, { className: "h-5 w-5 text-red-600 group-hover:scale-110 transition-transform" })
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "space-y-1.5",
								children: [
									settings.support_phone && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-4 w-4 text-gold/70" }), /* @__PURE__ */ import_jsx_runtime.jsx("a", {
											href: `tel:${settings.support_phone}`,
											className: "hover:text-gold transition-colors",
											children: settings.support_phone
										})]
									}),
									settings.whatsapp_number && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-4 w-4 text-green-600/70" }), /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
											href: whatsappLink,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "hover:text-green-600 transition-colors",
											children: ["تواصل عبر WhatsApp: ", settings.whatsapp_number]
										})]
									}),
									settings.viber_number && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(PhoneCall, { className: "h-4 w-4 text-purple-500/80" }), /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
											href: viberLink,
											className: "hover:text-purple-500 transition-colors",
											children: ["تواصل عبر Viber: ", settings.viber_number]
										})]
									}),
									settings.gmail_address && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Mail, { className: "h-4 w-4 text-red-600/70" }), /* @__PURE__ */ import_jsx_runtime.jsx("a", {
											href: `mailto:${settings.gmail_address}`,
											className: "hover:text-red-600 transition-colors",
											children: settings.gmail_address
										})]
									}),
									settings.baridi_mob_number && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-xs font-medium text-gold/70",
											children: "CCP:"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: settings.baridi_mob_number })]
									})
								]
							})
						]
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mt-8 pt-6 border-t border-border/40 flex flex-col items-center gap-3 text-center text-xs text-muted-foreground",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("label", {
					className: "flex items-center gap-2",
					htmlFor: "site-language",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "لغة الموقع / Site language" }), /* @__PURE__ */ import_jsx_runtime.jsxs("select", {
						id: "site-language",
						value: language,
						onChange: (event) => changeLanguage(event.target.value),
						className: "rounded-md border border-gold/30 bg-charcoal px-2 py-1 text-foreground",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: "ar",
								children: "العربية"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: "en",
								children: "English"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("option", {
								value: "fr",
								children: "Français"
							})
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "gold-text font-semibold",
						children: "GRAND Auto Luxe"
					}),
					" · Made in Algeria · ",
					(/* @__PURE__ */ new Date()).getFullYear()
				] })]
			})]
		}), /* @__PURE__ */ import_jsx_runtime.jsx(Dialog, {
			open: feedbackOpen,
			onOpenChange: setFeedbackOpen,
			children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogContent, {
				className: "max-w-md bg-background border-gold/40",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(DialogHeader, { children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogTitle, {
					className: "gold-text flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Lightbulb, { className: "h-5 w-5" }), " اقتراحات · Suggest Improvements"]
				}) }), !user ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "py-4 text-center",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm text-muted-foreground mb-3",
						children: "Please sign in to submit feedback."
					}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						variant: "gold",
						size: "sm",
						asChild: true,
						children: /* @__PURE__ */ import_jsx_runtime.jsx("a", {
							href: "/auth",
							children: "Sign In"
						})
					})]
				}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("select", {
							value: feedbackCategory,
							onChange: (e) => setFeedbackCategory(e.target.value),
							className: "w-full h-10 rounded-md border border-border bg-charcoal px-3 text-sm",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "general",
									children: "General Feedback"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "bug",
									children: "Bug Report"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "feature",
									children: "Feature Request"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "ui",
									children: "UI/UX Improvement"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("option", {
									value: "other",
									children: "Other"
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							value: feedbackText,
							onChange: (e) => setFeedbackText(e.target.value),
							placeholder: "Share your thoughts on how we can improve...",
							className: "bg-charcoal min-h-[100px]",
							maxLength: 500
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "text-[10px] text-muted-foreground",
							children: [feedbackText.length, "/500"]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							variant: "gold",
							className: "w-full",
							disabled: submittingFeedback || !feedbackText.trim(),
							onClick: async () => {
								setSubmittingFeedback(true);
								try {
									const fbRef = push(ref(realtimeDb, "feedback"));
									await set(fbRef, {
										id: fbRef.key,
										userId: user.id,
										userPhone: user.phone,
										category: feedbackCategory,
										message: feedbackText.trim(),
										status: "pending",
										createdAt: (/* @__PURE__ */ new Date()).toISOString()
									});
									toast.success("Thank you! Your feedback has been submitted.");
									setFeedbackText("");
									setFeedbackOpen(false);
								} catch (err) {
									toast.error("Failed to submit feedback");
								} finally {
									setSubmittingFeedback(false);
								}
							},
							children: submittingFeedback ? "Submitting..." : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Send, { className: "h-4 w-4 mr-2" }), " Submit Feedback"] })
						})
					]
				})]
			})
		})]
	});
}
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ import_jsx_runtime.jsx("input", {
		type,
		className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
var SUGGESTIONS = [
	"ساعدني أختار سيارة",
	"كيف أنشر إعلان؟",
	"ما هي نصائح شراء سيارة؟",
	"ما أفضل سيارة في الجزائر؟"
];
function GrandouAssistant() {
	const [open, setOpen] = import_react.useState(false);
	const [message, setMessage] = import_react.useState("");
	const [messages, setMessages] = import_react.useState([]);
	const [pending, setPending] = import_react.useState(false);
	const [image, setImage] = import_react.useState(null);
	const fileInputRef = import_react.useRef(null);
	import_react.useEffect(() => {
		const handleListingAnalysis = (event) => {
			const detail = event.detail;
			if (!detail?.prompt) return;
			setOpen(true);
			setMessage(detail.prompt);
		};
		window.addEventListener("grandou:analyze-listing", handleListingAnalysis);
		return () => window.removeEventListener("grandou:analyze-listing", handleListingAnalysis);
	}, []);
	const send = async (preset) => {
		const text = (preset ?? message).trim();
		if (!text && !image || pending) return;
		const sentImage = image;
		const nextMessages = [...messages, {
			role: "user",
			text: text || "حلّل هذه الصورة",
			imageUrl: sentImage?.previewUrl
		}];
		setMessages([...nextMessages, {
			role: "model",
			text: ""
		}]);
		setMessage("");
		setImage(null);
		setPending(true);
		try {
			const response = await fetch("/api/grandou", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					message: text,
					history: messages.map(({ role, text: historyText }) => ({
						role,
						text: historyText
					})),
					image: sentImage ? {
						mimeType: sentImage.mimeType,
						data: sentImage.data,
						url: sentImage.cloudinaryUrl
					} : void 0
				})
			});
			if (!response.ok || !response.body) {
				const result = await response.json().catch(() => null);
				throw new Error(result?.error || "Grandou request failed");
			}
			const reader = response.body.getReader();
			const decoder = new TextDecoder("utf-8");
			let streamedText = "";
			while (true) {
				const { value, done } = await reader.read();
				if (done) break;
				streamedText += decoder.decode(value, { stream: true });
				const cleanText = Array.from(streamedText).filter((ch) => {
					const code = ch.charCodeAt(0);
					return code !== 65533 && (code >= 32 || code === 9 || code === 10 || code === 13);
				}).join("");
				setMessages([...nextMessages, {
					role: "model",
					text: cleanText
				}]);
			}
			streamedText += decoder.decode();
			if (!streamedText.trim()) throw new Error("Empty Grandou response");
		} catch (error) {
			console.error("[v0] Grandou chat request failed", error);
			setMessages([...nextMessages, {
				role: "model",
				text: "تعذر الاتصال بالمساعد الآن. حاول مرة أخرى بعد قليل."
			}]);
		} finally {
			setPending(false);
		}
	};
	const handleImage = (file) => {
		if (!file || !file.type.startsWith("image/") || file.size > 8388608) return;
		const reader = new FileReader();
		reader.onload = async () => {
			const result = String(reader.result);
			try {
				const localData = result;
				setImage({
					mimeType: file.type,
					data: localData.split(",")[1] ?? "",
					previewUrl: localData
				});
			} catch (error) {
				console.error("[v0] Grandou image upload failed", error);
				setImage(null);
			}
		};
		reader.readAsDataURL(file);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [!open && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
		type: "button",
		onClick: () => setOpen(true),
		"aria-label": "افتح مساعد Grandou",
		className: "fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-40 flex items-center gap-2 rounded-full border border-gold/60 bg-charcoal px-4 py-2.5 text-sm font-semibold text-gold shadow-[0_8px_32px_rgba(212,175,55,0.22)] transition-transform hover:scale-105 md:bottom-6",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-4 w-4" }), " Grandou"]
	}), open && /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		dir: "rtl",
		"aria-label": "مساعد Grandou",
		className: "fixed inset-x-3 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 flex max-h-[min(680px,calc(100vh-7rem))] flex-col overflow-hidden rounded-2xl border border-gold/35 bg-background shadow-2xl sm:inset-x-auto sm:right-5 sm:w-[390px] md:bottom-6",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
				className: "flex items-center justify-between border-b border-border/70 bg-charcoal/80 px-4 py-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid h-10 w-10 place-items-center rounded-xl gold-gradient text-gold-foreground",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Bot, { className: "h-5 w-5" })
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "font-display text-base text-gold",
						children: "Grandou"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[11px] text-muted-foreground",
						children: "مساعدك الذكي للسيارات"
					})] })]
				}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					variant: "ghost",
					size: "icon",
					onClick: () => setOpen(false),
					"aria-label": "إغلاق Grandou",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" })
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "min-h-64 flex-1 space-y-3 overflow-y-auto p-4",
				children: [
					messages.length === 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-4 py-5 text-center",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(CarFront, { className: "mx-auto h-9 w-9 text-gold" }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "font-display text-lg",
								children: "مرحبًا، أنا Grandou"
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: "كيف أساعدك في رحلتك لشراء أو بيع سيارة؟"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "flex flex-wrap justify-center gap-2",
								children: SUGGESTIONS.map((item) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									type: "button",
									onClick: () => send(item),
									className: "rounded-full border border-gold/30 px-3 py-2 text-xs text-gold transition-colors hover:bg-gold/10",
									children: item
								}, item))
							})
						]
					}),
					messages.map((item, index) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: `max-w-[88%] rounded-2xl px-3 py-2 text-sm leading-6 ${item.role === "user" ? "mr-auto bg-gold text-gold-foreground" : "ml-auto border border-border bg-card"}`,
						children: item.text
					}, `${item.role}-${index}`)),
					pending && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "ml-auto flex items-center gap-2 text-xs text-muted-foreground",
						role: "status",
						"aria-live": "polite",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "h-4 w-4 animate-spin text-gold" }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Grandou يكتب" }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "inline-flex gap-0.5 text-gold",
								"aria-hidden": "true",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "animate-bounce [animation-delay:-0.2s]",
										children: "."
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "animate-bounce [animation-delay:-0.1s]",
										children: "."
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "animate-bounce",
										children: "."
									})
								]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				onSubmit: (event) => {
					event.preventDefault();
					if (!event.nativeEvent.isComposing) send();
				},
				className: "border-t border-border/70 p-3",
				children: [image && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mb-2 flex items-center gap-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: image.previewUrl,
						alt: "الصورة المرفقة",
						className: "h-12 w-12 rounded-lg object-cover"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => setImage(null),
						className: "text-gold",
						children: "إزالة الصورة"
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex gap-2",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							ref: fileInputRef,
							type: "file",
							accept: "image/*",
							className: "sr-only",
							onChange: (event) => handleImage(event.target.files?.[0])
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							type: "button",
							size: "icon",
							variant: "outline",
							onClick: () => fileInputRef.current?.click(),
							"aria-label": "إرفاق صورة",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(ImagePlus, { className: "h-4 w-4" })
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							value: message,
							onChange: (event) => setMessage(event.target.value),
							placeholder: "اكتب سؤالك أو أرفق صورة...",
							"aria-label": "رسالتك إلى Grandou",
							className: "bg-charcoal text-right",
							disabled: pending
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							type: "submit",
							size: "icon",
							variant: "gold",
							disabled: pending || !message.trim() && !image,
							"aria-label": "إرسال",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Send, { className: "h-4 w-4" })
						})
					]
				})]
			})
		]
	})] });
}
function useMessages(uid) {
	const [state, setState] = import_react.useState(null);
	import_react.useEffect(() => {
		if (!uid || !realtimeDb) return;
		const database = realtimeDb;
		let active = true;
		let failed = false;
		let sent = null;
		let received = null;
		const publish = () => {
			if (!active || failed || sent === null || received === null) return;
			const messages = Object.entries({
				...sent,
				...received
			}).map(([id, value]) => ({
				...value,
				id
			})).filter((message) => message.senderId === uid || message.recipientId === uid);
			setState({
				uid,
				messages,
				loading: false,
				error: false
			});
		};
		setState({
			uid,
			messages: [],
			loading: true,
			error: false
		});
		const fail = () => {
			failed = true;
			if (active) setState({
				uid,
				messages: [],
				loading: false,
				error: true
			});
		};
		const sentQuery = query(ref(database, "messages"), orderByChild("senderId"), equalTo(uid));
		const receivedQuery = query(ref(database, "messages"), orderByChild("recipientId"), equalTo(uid));
		const unsubscribeSent = onValue(sentQuery, (snapshot) => {
			sent = snapshot.val() || {};
			publish();
		}, fail);
		const unsubscribeReceived = onValue(receivedQuery, (snapshot) => {
			received = snapshot.val() || {};
			publish();
		}, fail);
		return () => {
			active = false;
			unsubscribeSent();
			unsubscribeReceived();
		};
	}, [uid]);
	if (!uid) return {
		messages: [],
		loading: false,
		error: false
	};
	if (!realtimeDb) return {
		messages: [],
		loading: false,
		error: true
	};
	return state?.uid === uid ? state : {
		messages: [],
		loading: true,
		error: false
	};
}
function AppShell() {
	const auth = useAuth();
	const navigate = useNavigate();
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const isAdminStable = auth?.isAdmin ?? false;
	const user = auth?.user ?? null;
	const profile = auth?.profile ?? null;
	const signOut = auth?.signOut ?? (async () => {});
	const access = auth?.access ?? "locked";
	const hoursLeft = auth?.hoursLeft ?? 0;
	const isAuthPage = pathname === "/auth";
	const { messages } = useMessages(user?.uid);
	const unreadMsgs = messages.filter((message) => message.recipientId === user?.uid && !message.readAt).length;
	const showReminder = !!user && access !== "active" && !isAdminStable && !isAuthPage && ![
		"/paywall",
		"/checkout",
		"/plans",
		"/post",
		"/post-reel"
	].includes(pathname);
	const isActive = (path) => {
		if (path === "/") return pathname === "/";
		return pathname.startsWith(path);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "min-h-screen flex flex-col bg-background",
		children: [
			!isAuthPage && /* @__PURE__ */ import_jsx_runtime.jsx("header", {
				className: "sticky top-0 z-40 border-b border-border/40 backdrop-blur-xl bg-background/80",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "h-14 flex items-center px-4",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
						to: "/",
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: "/my-logo.png.PNG",
							alt: "GRAND Auto Luxe",
							className: "h-9 w-9 shrink-0 rounded-lg object-contain"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "font-display text-base leading-none tracking-wide",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "gold-shine font-bold",
								children: "GRAND Auto Luxe"
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("main", {
				className: "flex-1 pb-16 md:pb-0",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Outlet, {})
			}),
			!isAuthPage && /* @__PURE__ */ import_jsx_runtime.jsx("nav", {
				className: "fixed bottom-0 left-0 right-0 z-50 md:hidden border-t border-border/60 backdrop-blur-xl bg-background/95",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-around h-14 px-2 safe-bottom",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(NavButton, {
							icon: CarFront,
							label: "Home",
							to: "/",
							active: isActive("/")
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(NavButton, {
							icon: Search,
							label: "Search",
							to: "/brands",
							active: isActive("/brands")
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(NavButton, {
							icon: Plus,
							label: "Add",
							to: "/post",
							active: isActive("/post"),
							accent: true
						}),
						user && /* @__PURE__ */ import_jsx_runtime.jsx(NavButton, {
							icon: MessageSquare,
							label: "Messages",
							to: "/messages",
							active: isActive("/messages")
						}),
						isAdminStable && /* @__PURE__ */ import_jsx_runtime.jsx(NavButton, {
							icon: Shield,
							label: "Admin",
							to: "/admin",
							active: isActive("/admin")
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(NavButton, {
							icon: Film,
							label: "Reels",
							to: "/reels",
							active: isActive("/reels")
						}),
						user ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(NavButton, {
							icon: User,
							label: "Profile",
							to: "/seller/$id",
							params: { id: user?.uid ?? "" },
							active: isActive("/seller")
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							"aria-label": "Sign out",
							onClick: () => {
								signOut();
								navigate({ to: "/auth" });
							},
							className: "flex flex-col items-center justify-center gap-0.5 flex-1 h-full text-muted-foreground",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(LogOut, { className: "h-5 w-5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[9px] leading-none",
								children: "خروج"
							})]
						})] }) : /* @__PURE__ */ import_jsx_runtime.jsx(NavButton, {
							icon: User,
							label: "Sign in",
							to: "/auth",
							active: isActive("/auth")
						})
					]
				})
			}),
			!isAuthPage && /* @__PURE__ */ import_jsx_runtime.jsxs("nav", {
				className: "hidden md:flex fixed bottom-0 left-0 right-0 z-50 border-t border-border/60 backdrop-blur-xl bg-background/95 items-center justify-center gap-4 h-14",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						asChild: true,
						variant: "ghost",
						size: "sm",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(CarFront, { className: "h-4 w-4" }), " Home"]
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						asChild: true,
						variant: "ghost",
						size: "sm",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/brands",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "h-4 w-4" }), " Discover"]
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						asChild: true,
						variant: "gold-outline",
						size: "sm",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/post",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "h-4 w-4" }), " List Vehicle"]
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						asChild: true,
						variant: "ghost",
						size: "sm",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/reels",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-4 w-4" }), " Reels"]
						})
					}),
					user && /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						asChild: true,
						variant: "ghost",
						size: "sm",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/seller/$id",
							params: { id: user?.uid ?? "" },
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(User, { className: "h-4 w-4" }), " Profile"]
						})
					}),
					user && /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						asChild: true,
						variant: "ghost",
						size: "icon",
						className: "relative",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/messages",
							"aria-label": "Messages",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageSquare, { className: "h-4 w-4 text-gold" }), unreadMsgs > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold grid place-items-center",
								children: unreadMsgs > 9 ? "9+" : unreadMsgs
							})]
						})
					}),
					user && /* @__PURE__ */ import_jsx_runtime.jsx(NotificationBell, {}),
					isAdminStable && /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						asChild: true,
						variant: "ghost",
						size: "sm",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/admin",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Shield, { className: "h-4 w-4" }), " Dashboard"]
						})
					}),
					user ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-sm text-muted-foreground truncate max-w-[120px]",
							children: profile?.first_name
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							variant: "ghost",
							size: "icon",
							onClick: () => {
								signOut();
								navigate({ to: "/auth" });
							},
							children: /* @__PURE__ */ import_jsx_runtime.jsx(LogOut, { className: "h-4 w-4" })
						})]
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						asChild: true,
						variant: "gold",
						size: "sm",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
							to: "/auth",
							children: "Sign in"
						})
					}),
					user && access === "trial" && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "text-xs text-gold font-semibold px-3 py-1 rounded-full border border-gold/40 bg-gold-soft",
						children: [
							"Trial · ",
							hoursLeft,
							"h left"
						]
					})
				]
			}),
			!isAuthPage && /* @__PURE__ */ import_jsx_runtime.jsx(CustomerServiceFooter, {}),
			!isAuthPage && /* @__PURE__ */ import_jsx_runtime.jsx(CompareTray, {}),
			!isAuthPage && ![
				"/plans",
				"/checkout",
				"/post",
				"/post-reel"
			].includes(pathname) && /* @__PURE__ */ import_jsx_runtime.jsx(GrandouAssistant, {}),
			/* @__PURE__ */ import_jsx_runtime.jsx(SubscriptionReminderModal, { shouldShow: showReminder }),
			/* @__PURE__ */ import_jsx_runtime.jsx(Toaster, { theme: "dark" })
		]
	});
}
function NavButton({ icon: Icon, label, to, params, active, accent }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
		to,
		params,
		className: "flex flex-col items-center justify-center gap-0.5 flex-1 h-full",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: `grid place-items-center transition-transform ${accent ? "h-8 w-8 rounded-full gold-gradient" : ""} ${active && !accent ? "scale-110" : ""}`,
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: `h-5 w-5 ${accent ? "text-gold-foreground" : active ? "text-gold" : "text-muted-foreground"}` })
		}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
			className: `text-[9px] leading-none ${active ? "text-gold font-medium" : "text-muted-foreground"}`,
			children: label
		})]
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-6",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	import_react.useEffect(() => {
		reportLovableError(error instanceof Error ? error : new Error(String(error)), { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$20 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "GRAND Auto Luxe — Premium Algerian Vehicle Marketplace" },
			{
				name: "description",
				content: "Browse vehicle listings and connect with car sellers across Algeria on GRAND Auto Luxe."
			},
			{
				name: "author",
				content: "GRAND Auto Luxe"
			},
			{
				property: "og:title",
				content: "GRAND Auto Luxe"
			},
			{
				property: "og:description",
				content: "Browse vehicle listings and connect with car sellers across Algeria."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "icon",
				href: "/my-logo.png.PNG",
				type: "image/png"
			},
			{
				rel: "shortcut icon",
				href: "/my-logo.png.PNG",
				type: "image/png"
			},
			{
				rel: "apple-touch-icon",
				href: "/my-logo.png.PNG"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700&family=Playfair+Display:wght@600;700;900&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("html", {
		lang: "ar",
		dir: "rtl",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("head", { children: /* @__PURE__ */ import_jsx_runtime.jsx(HeadContent, {}) }), /* @__PURE__ */ import_jsx_runtime.jsxs("body", { children: [children, /* @__PURE__ */ import_jsx_runtime.jsx(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$20.useRouteContext();
	import_react.useEffect(() => {
		const applyLanguage = (event) => {
			const language = event.detail;
			if (language !== "ar" && language !== "en" && language !== "fr") return;
			document.documentElement.lang = language;
			document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
		};
		window.addEventListener("grand-auto-language", applyLanguage);
		return () => window.removeEventListener("grand-auto-language", applyLanguage);
	}, []);
	return /* @__PURE__ */ import_jsx_runtime.jsx(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ import_jsx_runtime.jsx(ErrorBoundary, { children: /* @__PURE__ */ import_jsx_runtime.jsx(AuthProvider, { children: /* @__PURE__ */ import_jsx_runtime.jsx(import_react.Suspense, {
			fallback: /* @__PURE__ */ import_jsx_runtime.jsx(LoadingFallback, {}),
			children: /* @__PURE__ */ import_jsx_runtime.jsx(AppShell, {})
		}) }) })
	});
}
var $$splitComponentImporter$17 = () => import("./routes-seZyAMYQ.mjs");
var Route$19 = createFileRoute("/")({
	head: () => ({ meta: [{ title: "GRAND Auto Luxe — Premium Algerian Vehicle Marketplace" }, {
		name: "description",
		content: "Browse vehicle listings across Algeria, compare available details and contact sellers directly."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$17, "component")
});
var $$splitComponentImporter$16 = () => import("./admin-ClB0fwTh.mjs");
var Route$18 = createFileRoute("/admin")({
	head: () => ({ meta: [{ title: "Admin · GRAND Auto Luxe" }] }),
	component: lazyRouteComponent($$splitComponentImporter$16, "component")
});
var $$splitComponentImporter$15 = () => import("./auth-IMkCRrb4.mjs");
var Route$17 = createFileRoute("/auth")({
	head: () => ({ meta: [{ title: "Sign in · GRAND Auto Luxe" }] }),
	component: lazyRouteComponent($$splitComponentImporter$15, "component")
});
var $$splitComponentImporter$14 = () => import("./brands-6KNQtAVF.mjs");
var Route$16 = createFileRoute("/brands")({
	head: () => ({ meta: [
		{ title: "Discover — GRAND Auto Luxe" },
		{
			name: "description",
			content: "Search vehicles, brands, and showrooms across Algeria. Smart pricing, budget filters, and real-time discovery."
		},
		{
			property: "og:title",
			content: "Discover — GRAND Auto Luxe"
		},
		{
			property: "og:description",
			content: "Premium vehicle and showroom discovery across all 58 wilayas."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./checkout-C0dRUaap.mjs");
var Route$15 = createFileRoute("/checkout")({
	head: () => ({ meta: [{ title: "Activation · GRAND Auto Luxe" }] }),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./messages-BLAYoy8S.mjs");
var Route$14 = createFileRoute("/messages")({
	head: () => ({ meta: [{ title: "Messages · GRAND Auto Luxe" }] }),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./my-appointments-DNmFENBa.mjs");
var Route$13 = createFileRoute("/my-appointments")({
	head: () => ({ meta: [{ title: "My Appointments · GRAND Auto Luxe" }] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./my-listings-C11k1DHc.mjs");
var Route$12 = createFileRoute("/my-listings")({
	head: () => ({ meta: [{ title: "My Listings · GRAND Auto Luxe" }] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./plans-CdUcOhf3.mjs");
var Route$11 = createFileRoute("/plans")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./post-BIb7wvtZ.mjs");
var Route$10 = createFileRoute("/post")({
	head: () => ({ meta: [{ title: "List your vehicle · GRAND Auto Luxe" }] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./post-reel-DhP2Dqm6.mjs");
var Route$9 = createFileRoute("/post-reel")({
	head: () => ({ meta: [{ title: "نشر ريلز · GRAND Auto Luxe" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./post-story-Cbd2FZEl.mjs");
var Route$8 = createFileRoute("/post-story")({
	head: () => ({ meta: [{ title: "Post Story · GRAND Auto Luxe" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./privacy-DNdw-x9Q.mjs");
var Route$7 = createFileRoute("/privacy")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./reels-L9sVbIlX.mjs");
var Route$6 = createFileRoute("/reels")({
	head: () => ({ meta: [{ title: "Reels · GRAND Auto Luxe" }] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./unified-inbox-CZl5-2U_.mjs");
var Route$5 = createFileRoute("/unified-inbox")({
	head: () => ({ meta: [{ title: "Unified Inbox · GRAND Auto Luxe" }] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var SYSTEM_PROMPT = `أنت Grandou، مساعد ذكي متخصص في السيارات داخل الجزائر. أجب بالعربية وباختصار مفيد. ساعد المستخدم في اختيار السيارات، مقارنة الأسعار، قطع الغيار، كتابة الإعلانات والتنقل داخل المنصة. لا تجب عن مواضيع خارج السيارات والمنصة.`;
var Route$4 = createFileRoute("/api/grandou")({ server: { handlers: { POST: async ({ request }) => {
	try {
		const maxImageBytes = 8388608;
		if (Number(request.headers.get("content-length") || 0) > maxImageBytes * 1.5) return Response.json({
			ok: false,
			error: "الطلب أكبر من الحد المسموح."
		}, { status: 413 });
		const body = await request.json().catch(() => null);
		const message = typeof body?.message === "string" ? body.message.trim() : "";
		if (message.length > 4e3) return Response.json({
			ok: false,
			error: "الرسالة أطول من الحد المسموح."
		}, { status: 413 });
		if (!message && !body?.image?.data && !body?.image?.url) return Response.json({
			ok: false,
			error: "الرسالة أو الصورة مطلوبة."
		}, { status: 400 });
		const apiKey = process.env.GEMINI_API_KEY;
		if (!apiKey) return Response.json({
			ok: false,
			error: "المساعد غير متاح حاليًا. تحقق من إعدادات الذكاء الاصطناعي."
		}, { status: 503 });
		const ai = new GoogleGenAI({
			apiKey,
			httpOptions: { headers: { "User-Agent": "aistudio-build" } }
		});
		const history = Array.isArray(body?.history) ? body.history.filter((item) => (item?.role === "user" || item?.role === "model") && typeof item.text === "string").slice(-12).map((item) => ({
			role: item.role,
			text: item.text.slice(0, 2e3)
		})) : [];
		const contentBlocks = [];
		if (message) contentBlocks.push({
			type: "text",
			text: message
		});
		if (typeof body?.image?.url === "string") {
			let imageUrl;
			try {
				imageUrl = new URL(body.image.url);
			} catch {
				return Response.json({
					ok: false,
					error: "رابط الصورة غير صالح."
				}, { status: 400 });
			}
			if (imageUrl.protocol !== "https:" || imageUrl.hostname !== "res.cloudinary.com" || imageUrl.username || imageUrl.password) return Response.json({
				ok: false,
				error: "مصدر الصورة غير مسموح."
			}, { status: 400 });
			const imageResponse = await fetch(imageUrl, {
				signal: AbortSignal.timeout(12e3),
				redirect: "error"
			});
			if (!imageResponse.ok) throw new Error("Cloudinary image unavailable");
			const mimeType = (imageResponse.headers.get("content-type") || "image/jpeg").split(";")[0].trim().toLowerCase();
			if (!(/* @__PURE__ */ new Set([
				"image/jpeg",
				"image/png",
				"image/webp",
				"image/avif",
				"image/gif"
			])).has(mimeType)) return Response.json({
				ok: false,
				error: "نوع الصورة غير مدعوم."
			}, { status: 415 });
			if (Number(imageResponse.headers.get("content-length") || 0) > maxImageBytes) return Response.json({
				ok: false,
				error: "حجم الصورة أكبر من الحد المسموح."
			}, { status: 413 });
			const reader = imageResponse.body?.getReader();
			if (!reader) throw new Error("Image response body unavailable");
			const chunks = [];
			let totalBytes = 0;
			while (true) {
				const { done, value } = await reader.read();
				if (done) break;
				totalBytes += value.byteLength;
				if (totalBytes > maxImageBytes) {
					await reader.cancel();
					return Response.json({
						ok: false,
						error: "حجم الصورة أكبر من الحد المسموح."
					}, { status: 413 });
				}
				chunks.push(value);
			}
			const data = Buffer.concat(chunks.map((chunk) => Buffer.from(chunk))).toString("base64");
			contentBlocks.push({
				type: "image",
				mime_type: mimeType,
				data
			});
		} else if (body?.image?.data && typeof body.image.data === "string" && typeof body.image.mimeType === "string") {
			if (!(/* @__PURE__ */ new Set([
				"image/jpeg",
				"image/png",
				"image/webp",
				"image/avif",
				"image/gif"
			])).has(body.image.mimeType.toLowerCase())) return Response.json({
				ok: false,
				error: "نوع الصورة غير مدعوم."
			}, { status: 415 });
			if (body.image.data.length > Math.ceil(maxImageBytes * 4 / 3) + 4 || !/^[A-Za-z0-9+/]*={0,2}$/.test(body.image.data)) return Response.json({
				ok: false,
				error: "بيانات الصورة غير صالحة أو كبيرة جدًا."
			}, { status: 413 });
			const imageBytes = Buffer.from(body.image.data, "base64");
			if (!imageBytes.byteLength || imageBytes.byteLength > maxImageBytes) return Response.json({
				ok: false,
				error: "حجم الصورة أكبر من الحد المسموح."
			}, { status: 413 });
			contentBlocks.push({
				type: "image",
				mime_type: body.image.mimeType.toLowerCase(),
				data: imageBytes.toString("base64")
			});
		}
		const input = history.length > 0 ? [...history.map((item) => ({
			type: item.role === "model" ? "model_output" : "user_input",
			content: [{
				type: "text",
				text: item.text
			}]
		})), {
			type: "user_input",
			content: contentBlocks
		}] : contentBlocks;
		const retryable = (error) => {
			const candidate = error;
			return [
				408,
				429,
				500,
				502,
				503,
				504
			].includes(Number(candidate?.status ?? candidate?.code ?? candidate?.cause?.status));
		};
		const encoder = new TextEncoder();
		const readable = new ReadableStream({ async start(controller) {
			for (let attempt = 0; attempt < 3; attempt += 1) {
				let sentAnyText = false;
				try {
					const stream = await ai.interactions.create({
						model: "gemini-helium",
						input,
						system_instruction: SYSTEM_PROMPT,
						generation_config: { thinking_level: "low" },
						stream: true,
						store: false
					});
					for await (const event of stream) if (event.event_type === "step.delta" && event.delta.type === "text" && event.delta.text) {
						sentAnyText = true;
						controller.enqueue(encoder.encode(event.delta.text));
					}
					controller.close();
					return;
				} catch (error) {
					if (attempt < 2 && !sentAnyText && retryable(error)) {
						await new Promise((resolve) => setTimeout(resolve, 400 * 2 ** attempt));
						continue;
					}
					console.error("[Grandou] stream failed", error instanceof Error ? error.message : "unknown error");
					controller.enqueue(encoder.encode("تعذر إكمال الرد. أعد المحاولة بعد لحظات."));
					controller.close();
					return;
				}
			}
			controller.close();
		} });
		return new Response(readable, { headers: {
			"Content-Type": "text/plain; charset=utf-8",
			"Cache-Control": "no-cache, no-transform"
		} });
	} catch (error) {
		console.error("[v0] Grandou API failed", error instanceof Error ? error.message : "unknown error");
		return Response.json({
			ok: false,
			error: "تعذر الاتصال بالمساعد الآن. حاول مرة أخرى بعد قليل."
		}, { status: 502 });
	}
} } } });
var Route$3 = createFileRoute("/car/$id")({ beforeLoad: ({ params }) => {
	throw redirect({
		to: "/vehicle/$id",
		params: { id: params.id }
	});
} });
var $$splitComponentImporter$2 = () => import("./edit-listing._id-Cpx14dND.mjs");
var Route$2 = createFileRoute("/edit-listing/$id")({
	head: () => ({ meta: [{ title: "Edit Listing · GRAND Auto Luxe" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./seller._id-HZyTP3Iz.mjs");
var Route$1 = createFileRoute("/seller/$id")({
	head: () => ({ meta: [{ title: "Profile · GRAND Auto Luxe" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./vehicle._id-BCdP2F09.mjs");
var Route = createFileRoute("/vehicle/$id")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var rootRouteChildren = {
	IndexRoute: Route$19.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$20
	}),
	AdminRoute: Route$18.update({
		id: "/admin",
		path: "/admin",
		getParentRoute: () => Route$20
	}),
	AuthRoute: Route$17.update({
		id: "/auth",
		path: "/auth",
		getParentRoute: () => Route$20
	}),
	BrandsRoute: Route$16.update({
		id: "/brands",
		path: "/brands",
		getParentRoute: () => Route$20
	}),
	CheckoutRoute: Route$15.update({
		id: "/checkout",
		path: "/checkout",
		getParentRoute: () => Route$20
	}),
	MessagesRoute: Route$14.update({
		id: "/messages",
		path: "/messages",
		getParentRoute: () => Route$20
	}),
	MyAppointmentsRoute: Route$13.update({
		id: "/my-appointments",
		path: "/my-appointments",
		getParentRoute: () => Route$20
	}),
	MyListingsRoute: Route$12.update({
		id: "/my-listings",
		path: "/my-listings",
		getParentRoute: () => Route$20
	}),
	PlansRoute: Route$11.update({
		id: "/plans",
		path: "/plans",
		getParentRoute: () => Route$20
	}),
	PostRoute: Route$10.update({
		id: "/post",
		path: "/post",
		getParentRoute: () => Route$20
	}),
	PostReelRoute: Route$9.update({
		id: "/post-reel",
		path: "/post-reel",
		getParentRoute: () => Route$20
	}),
	PostStoryRoute: Route$8.update({
		id: "/post-story",
		path: "/post-story",
		getParentRoute: () => Route$20
	}),
	PrivacyRoute: Route$7.update({
		id: "/privacy",
		path: "/privacy",
		getParentRoute: () => Route$20
	}),
	ReelsRoute: Route$6.update({
		id: "/reels",
		path: "/reels",
		getParentRoute: () => Route$20
	}),
	UnifiedInboxRoute: Route$5.update({
		id: "/unified-inbox",
		path: "/unified-inbox",
		getParentRoute: () => Route$20
	}),
	ApiGrandouRoute: Route$4.update({
		id: "/api/grandou",
		path: "/api/grandou",
		getParentRoute: () => Route$20
	}),
	CarIdRoute: Route$3.update({
		id: "/car/$id",
		path: "/car/$id",
		getParentRoute: () => Route$20
	}),
	EditListingIdRoute: Route$2.update({
		id: "/edit-listing/$id",
		path: "/edit-listing/$id",
		getParentRoute: () => Route$20
	}),
	SellerIdRoute: Route$1.update({
		id: "/seller/$id",
		path: "/seller/$id",
		getParentRoute: () => Route$20
	}),
	VehicleIdRoute: Route.update({
		id: "/vehicle/$id",
		path: "/vehicle/$id",
		getParentRoute: () => Route$20
	})
};
var routeTree = Route$20._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
export { useAuth as A, DialogContent as C, DialogTrigger as D, DialogTitle as E, Button as F, cn as I, auth as M, getFirebaseActorId as N, compareStore as O, realtimeDb as P, Dialog as S, DialogHeader as T, calculateGrandScore as _, useMessages as a, millionCentimesToDZD as b, fetchPlatformSettings as c, Popover as d, PopoverContent as f, calculateDeal as g, SUBSCRIPTION_PRICES as h, Route$2 as i, FIREBASE_DATABASE_URL as j, useCompare as k, getFirebaseStore as l, SUBSCRIPTION_PLANS as m, Route as n, Input as o, PopoverTrigger as p, Route$1 as r, Textarea as s, router_exports as t, normalizeVehicleImages as u, formatDZD as v, DialogDescription as w, parseAlgerianInput as x, formatDZDArabic as y };
