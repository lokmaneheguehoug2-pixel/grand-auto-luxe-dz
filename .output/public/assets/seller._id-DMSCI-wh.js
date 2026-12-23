import { $t as Crown, A as DialogHeader, C as formatDZD, D as Dialog, Ft as Tag, Gt as MessageCircle, Mt as TriangleAlert, O as DialogContent, Pt as Trash2, St as set, Ut as Phone, Yt as Instagram, Zt as Film, at as toast, cn as require_react, ct as auth, ft as get, gt as push, in as Link, j as DialogTitle, ln as __toESM, lt as getFirebaseActorId, n as Route, nn as createLucideIcon, o as Input, on as require_jsx_runtime, ot as useAuth, s as Textarea, st as FIREBASE_DATABASE_URL, u as normalizeVehicleImages, ut as realtimeDb, vt as ref, wt as Button, yt as remove } from "./index-Bj2UtqPW.js";
import { t as Car } from "./car-B7NYyo03.js";
import { t as Pencil } from "./pencil-C5ktLCh3.js";
import { t as Heart } from "./heart-CcejAIMT.js";
import { t as Lock } from "./lock-BiOXXuYK.js";
import { t as Play } from "./play-ZnEaJDjr.js";
import { t as Eye } from "./eye-2cyaNQ_7.js";
import { t as Flag } from "./flag-D0TPrGMp.js";
import { t as Clock } from "./clock-wLRpvyGM.js";
import { t as Bookmark } from "./bookmark-DqtOS-q0.js";
import { t as PremiumPaywallModal } from "./PremiumPaywallModal-m9-PVHtz.js";
import { t as uploadImageToCloudinary } from "./cloudinary-DDCw24Jw.js";
import { t as ChatDialog } from "./ChatDialog-w2TFZwVC.js";
import { n as isActivePaidSubscription, r as isVerifiedShowroom } from "./listing-interactions-gbWLCqy3.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Camera = createLucideIcon("camera", [["path", {
	d: "M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z",
	key: "18u6gg"
}], ["circle", {
	cx: "12",
	cy: "13",
	r: "3",
	key: "1vg3eu"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Grid3x3 = createLucideIcon("grid-3x3", [
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "3",
		rx: "2",
		key: "afitv7"
	}],
	["path", {
		d: "M3 9h18",
		key: "1pudct"
	}],
	["path", {
		d: "M3 15h18",
		key: "5xshup"
	}],
	["path", {
		d: "M9 3v18",
		key: "fh3hqa"
	}],
	["path", {
		d: "M15 3v18",
		key: "14nvp0"
	}]
]);
// src/routes/seller.$id.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TWENTY_FOUR_HOURS_MS = 864e5;
function SellerProfile() {
	const { id } = Route.useParams();
	const { user, profile: me, access, isAdmin } = useAuth();
	const isOwnProfile = !!user && user.uid === id;
	const [profile, setProfile] = import_react.useState(null);
	const [vehicles, setVehicles] = import_react.useState([]);
	const [reels, setReels] = import_react.useState([]);
	const [stories, setStories] = import_react.useState([]);
	const [loading, setLoading] = import_react.useState(true);
	const [activeTab, setActiveTab] = import_react.useState("listings");
	const [savedVehicles, setSavedVehicles] = import_react.useState([]);
	const [showEditProfile, setShowEditProfile] = import_react.useState(false);
	const [editBio, setEditBio] = import_react.useState("");
	const [editFirstName, setEditFirstName] = import_react.useState("");
	const [editLastName, setEditLastName] = import_react.useState("");
	const [editPhone, setEditPhone] = import_react.useState("");
	const [editShowroomName, setEditShowroomName] = import_react.useState("");
	const [editAvatar, setEditAvatar] = import_react.useState(null);
	const [savingProfile, setSavingProfile] = import_react.useState(false);
	const [chatOpen, setChatOpen] = import_react.useState(false);
	const [paywallOpen, setPaywallOpen] = import_react.useState(false);
	const [showReportDialog, setShowReportDialog] = import_react.useState(false);
	const [reportReason, setReportReason] = import_react.useState("");
	const [reporting, setReporting] = import_react.useState(false);
	import_react.useEffect(() => {
		let cancelled = false;
		async function fetchJson(path) {
			try {
				const res = await fetch(`${FIREBASE_DATABASE_URL}/${path}.json`);
				if (!res.ok) return null;
				const json = await res.json();
				return json && typeof json === "object" && !Array.isArray(json) ? json : null;
			} catch {
				return null;
			}
		}
		async function load() {
			setLoading(true);
			try {
				const phoneKey = id;
				const normalizeDigits = (val) => val.replace(/\D/g, "").replace(/^213/, "0");
				const targetDigits = normalizeDigits(id);
				const matchesId = (a, b) => Boolean(a === id || b === id || targetDigits && a && normalizeDigits(a) === targetDigits || targetDigits && b && normalizeDigits(b) === targetDigits);
				let allProfilesData = null;
				let allVehiclesData = null;
				let allReelsData = null;
				let allStoriesData = null;
				if (realtimeDb) {
					const [pSnap, vSnap, rSnap, sSnap] = await Promise.all([
						get(ref(realtimeDb, "publicProfiles")).catch(() => null),
						get(ref(realtimeDb, "vehicles")).catch(() => null),
						get(ref(realtimeDb, "reels")).catch(() => null),
						get(ref(realtimeDb, "stories")).catch(() => null)
					]);
					allProfilesData = pSnap?.exists() ? pSnap.val() : null;
					allVehiclesData = vSnap?.exists() ? vSnap.val() : null;
					allReelsData = rSnap?.exists() ? rSnap.val() : null;
					allStoriesData = sSnap?.exists() ? sSnap.val() : null;
				} else [allProfilesData, allVehiclesData, allReelsData, allStoriesData] = await Promise.all([
					fetchJson("publicProfiles"),
					fetchJson("vehicles"),
					fetchJson("reels"),
					fetchJson("stories")
				]);
				if (cancelled) return;
				let sellerVehicles = [];
				if (allVehiclesData) {
					sellerVehicles = Object.entries(allVehiclesData).filter(([, v]) => Boolean(v && matchesId(v.sellerId, v.sellerPhone))).map(([vid, v]) => v ? {
						...v,
						id: vid
					} : null).filter((v) => Boolean(v?.id)).sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
					setVehicles(sellerVehicles);
				} else setVehicles([]);
				let sellerReels = [];
				if (allReelsData) {
					sellerReels = Object.entries(allReelsData).filter(([, r]) => Boolean(r && matchesId(r.authorId, r.authorPhone))).map(([rid, r]) => ({
						...r,
						id: rid
					})).sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
					setReels(sellerReels);
				} else setReels([]);
				let sellerStories = [];
				if (allStoriesData) {
					const now = Date.now();
					sellerStories = Object.entries(allStoriesData).filter(([, s]) => Boolean(s && matchesId(s.authorId, s.authorPhone)) && now - new Date(s.createdAt).getTime() < TWENTY_FOUR_HOURS_MS).map(([sid, s]) => ({
						...s,
						id: sid
					})).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
					setStories(sellerStories);
				} else setStories([]);
				let matchedProfile = null;
				if (allProfilesData) {
					const direct = allProfilesData[id];
					if (direct && typeof direct === "object") matchedProfile = direct;
					else if (targetDigits) {
						const found = Object.values(allProfilesData).find((entry) => Boolean(entry && typeof entry === "object" && typeof entry.phone === "string" && normalizeDigits(String(entry.phone)) === targetDigits));
						if (found) matchedProfile = found;
					}
				}
				if (matchedProfile) {
					setProfile({
						id,
						phone: matchedProfile.phone || "",
						first_name: matchedProfile.first_name || "",
						last_name: matchedProfile.last_name || "",
						showroom_name: matchedProfile.showroom_name,
						bio: matchedProfile.bio,
						avatar_url: matchedProfile.avatar_url,
						avatar_updated_at: matchedProfile.avatar_updated_at,
						subscription_status: matchedProfile.subscription_status || "trial",
						subscription_until: matchedProfile.subscription_until,
						subscription_tier: matchedProfile.subscription_tier,
						is_showroom: matchedProfile.subscription_tier === "dealer" || matchedProfile.subscription_tier === "showroom",
						instagram: matchedProfile.instagram
					});
					setEditBio(matchedProfile.bio || "");
					setEditFirstName(matchedProfile.first_name || "");
					setEditLastName(matchedProfile.last_name || "");
					setEditPhone(matchedProfile.phone || phoneKey);
					setEditShowroomName(matchedProfile.showroom_name || "");
				} else if (sellerVehicles.length > 0 || sellerReels.length > 0 || sellerStories.length > 0) setProfile({
					id,
					phone: phoneKey.replace(/^admin-/, ""),
					first_name: "",
					last_name: "",
					showroom_name: void 0,
					bio: void 0,
					avatar_url: void 0,
					avatar_updated_at: void 0,
					subscription_status: "trial",
					subscription_until: void 0,
					subscription_tier: void 0,
					is_showroom: false,
					instagram: void 0
				});
				else setProfile(null);
			} catch (err) {
				console.error("[Profile] Error loading seller profile:", err);
			}
			if (!cancelled) setLoading(false);
		}
		load();
		return () => {
			cancelled = true;
		};
	}, [id]);
	isActivePaidSubscription(profile);
	const verified = isVerifiedShowroom(profile);
	const daysUntilExpiry = profile?.subscription_until ? Math.ceil((new Date(profile.subscription_until).getTime() - Date.now()) / 864e5) : null;
	const name = profile ? profile.showroom_name || `${profile.first_name ?? ""} ${profile.last_name ?? ""}`.trim() || "Seller" : "Seller";
	const username = profile?.phone || id;
	const canChangeAvatar = import_react.useCallback(() => {
		if (!profile?.avatar_updated_at) return true;
		const oneMonthAgo = Date.now() - 2592e6;
		return new Date(profile.avatar_updated_at).getTime() < oneMonthAgo;
	}, [profile]);
	const saveProfile = async () => {
		setSavingProfile(true);
		try {
			if (!user || user.uid !== id || !realtimeDb) throw new Error("Not authorized");
			const phoneKey = user.uid;
			if (editBio !== (profile?.bio || "")) await set(ref(realtimeDb, `publicProfiles/${phoneKey}/bio`), editBio.trim() || null);
			if (editFirstName !== (profile?.first_name || "")) {
				await set(ref(realtimeDb, `users/${phoneKey}/first_name`), editFirstName.trim());
				await set(ref(realtimeDb, `publicProfiles/${phoneKey}/first_name`), editFirstName.trim());
			}
			if (editLastName !== (profile?.last_name || "")) {
				await set(ref(realtimeDb, `users/${phoneKey}/last_name`), editLastName.trim());
				await set(ref(realtimeDb, `publicProfiles/${phoneKey}/last_name`), editLastName.trim());
			}
			if (editPhone.trim() && editPhone !== (profile?.phone || "")) {
				await set(ref(realtimeDb, `users/${phoneKey}/phone`), editPhone.trim());
				await set(ref(realtimeDb, `publicProfiles/${phoneKey}/phone`), editPhone.trim());
			}
			if (profile?.is_showroom && editShowroomName !== (profile?.showroom_name || "")) await set(ref(realtimeDb, `publicProfiles/${phoneKey}/showroom_name`), editShowroomName.trim() || null);
			if (editAvatar && canChangeAvatar()) {
				const avatarUrl = await uploadImageToCloudinary(editAvatar);
				await set(ref(realtimeDb, `publicProfiles/${phoneKey}/avatar_url`), avatarUrl);
				await set(ref(realtimeDb, `publicProfiles/${phoneKey}/avatar_updated_at`), (/* @__PURE__ */ new Date()).toISOString());
			}
			setProfile((prev) => prev ? {
				...prev,
				bio: editBio,
				first_name: editFirstName,
				last_name: editLastName,
				phone: editPhone || prev.phone,
				showroom_name: editShowroomName || prev.showroom_name
			} : null);
			setShowEditProfile(false);
			toast.success("Profile updated");
		} catch (err) {
			toast.error("Failed to update profile");
		} finally {
			setSavingProfile(false);
		}
	};
	const deleteListing = async (vehicleId) => {
		if (!realtimeDb) {
			toast.error("يرجى تسجيل الدخول للمتابعة.");
			return;
		}
		if (!confirm("Delete this listing permanently?")) return;
		try {
			await remove(ref(realtimeDb, `vehicles/${vehicleId}`));
			setVehicles(vehicles.filter((v) => v.id !== vehicleId));
			toast.success("Listing deleted");
		} catch (err) {
			toast.error("Failed to delete listing");
		}
	};
	const markAsSold = async (vehicleId) => {
		if (!realtimeDb) {
			toast.error("يرجى تسجيل الدخول للمتابعة.");
			return;
		}
		try {
			await set(ref(realtimeDb, `vehicles/${vehicleId}/status`), "sold");
			setVehicles(vehicles.map((v) => v.id === vehicleId ? {
				...v,
				status: "sold"
			} : v));
			toast.success("Marked as sold");
		} catch (err) {
			toast.error("Failed to update listing");
		}
	};
	const handleReport = async () => {
		if (!reportReason.trim()) {
			toast.error("Please describe the issue");
			return;
		}
		if (!realtimeDb) {
			toast.error("يرجى تسجيل الدخول للمتابعة.");
			return;
		}
		setReporting(true);
		try {
			const reportRef = push(ref(realtimeDb, "reports"));
			await set(reportRef, {
				id: reportRef.key,
				contentType: "seller",
				contentId: id,
				contentTitle: `${profile?.first_name || ""} ${profile?.last_name || ""} (${profile?.phone || id})`,
				reporterId: user?.id || "anonymous",
				reporterPhone: user?.phone || "anonymous",
				reason: reportReason.trim(),
				status: "pending",
				createdAt: (/* @__PURE__ */ new Date()).toISOString()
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
	const getInstagramUrl = (username) => {
		if (!username) return null;
		const clean = username.replace("@", "").trim();
		if (clean.startsWith("http")) return clean;
		return `https://instagram.com/${clean}`;
	};
	const instagramUrl = profile?.instagram ? getInstagramUrl(profile.instagram) : null;
	const activeVehicles = vehicles.filter((v) => v.status === "active" || !v.status);
	const soldVehicles = vehicles.filter((v) => v.status === "sold");
	import_react.useEffect(() => {
		if (!isOwnProfile || activeTab !== "saved") return;
		if (!realtimeDb || !auth?.currentUser || auth.currentUser.isAnonymous) {
			setSavedVehicles([]);
			return;
		}
		let cancelled = false;
		const loadSaved = async () => {
			try {
				if (!realtimeDb) return;
				const actorId = await getFirebaseActorId();
				const [favoritesSnapshot, vehiclesSnapshot] = await Promise.all([get(ref(realtimeDb, "vehicleFavorites")), get(ref(realtimeDb, "vehicles"))]);
				const favorites = favoritesSnapshot.val();
				const allVehicles = vehiclesSnapshot.val();
				const saved = Object.entries(favorites ?? {}).filter(([, actors]) => actors && Object.prototype.hasOwnProperty.call(actors, actorId)).map(([vehicleId]) => vehicleId).map((vehicleId) => allVehicles?.[vehicleId] ? {
					...allVehicles[vehicleId],
					id: vehicleId
				} : null).filter(Boolean);
				if (!cancelled) setSavedVehicles(saved);
			} catch (error) {
				console.error("[v0] Failed to load saved vehicles", error);
				if (!cancelled) setSavedVehicles([]);
			}
		};
		loadSaved();
		return () => {
			cancelled = true;
		};
	}, [
		isOwnProfile,
		activeTab,
		user
	]);
	const canSeeContact = !!user && (access === "active" || isOwnProfile || isAdmin);
	if (loading) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-2xl mx-auto px-6 py-20 text-center text-muted-foreground",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "h-8 w-8 mx-auto mb-3 rounded-full border-2 border-gold/30 border-t-gold animate-spin" }), "Loading profile..."]
	});
	if (!profile) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-2xl mx-auto px-6 py-20 text-center",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "h-20 w-20 mx-auto mb-4 rounded-full bg-charcoal grid place-items-center",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Car, { className: "h-10 w-10 text-muted-foreground/30" })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "font-display text-2xl gold-text",
				children: "Profile not found"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-sm text-muted-foreground mt-2",
				children: "This user may not have any listings yet."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				asChild: true,
				variant: "gold",
				className: "mt-4",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
					to: "/",
					children: "Back to Home"
				})
			})
		]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-2xl mx-auto px-4 sm:px-6 py-6 sm:py-8",
		children: [
			isOwnProfile && access === "trial" && me && /* @__PURE__ */ import_jsx_runtime.jsx(TrialExpiryBanner, { trialStartedAt: me.trial_started_at }),
			isOwnProfile && profile?.subscription_status === "active" && daysUntilExpiry !== null && daysUntilExpiry > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: `rounded-xl border p-4 mb-6 flex items-center gap-3 ${daysUntilExpiry <= 3 ? "border-destructive bg-destructive/10" : daysUntilExpiry <= 7 ? "border-yellow-500/40 bg-yellow-500/10" : "border-gold/40 bg-gold-soft/20"}`,
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: `h-5 w-5 ${daysUntilExpiry <= 3 ? "text-destructive" : daysUntilExpiry <= 7 ? "text-yellow-500" : "text-gold"}` }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "font-medium",
						children: daysUntilExpiry <= 3 ? `Expiring soon: ${daysUntilExpiry} day${daysUntilExpiry !== 1 ? "s" : ""} left` : `Your subscription expires in ${daysUntilExpiry} days`
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-xs text-muted-foreground",
						children: ["Expires on ", new Date(profile.subscription_until).toLocaleDateString()]
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						variant: "gold",
						size: "sm",
						className: "ml-auto",
						asChild: true,
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/plans",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className: "h-4 w-4 mr-1" }), " Renew"]
						})
					})
				]
			}),
			isOwnProfile && profile?.subscription_status === "expired" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "rounded-xl border border-destructive bg-destructive/10 p-4 mb-6 flex items-center gap-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(TriangleAlert, { className: "h-5 w-5 text-destructive" }),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "font-medium text-destructive",
						children: "Your subscription has expired"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "text-xs text-muted-foreground",
						children: "Renew to continue posting and accessing premium features"
					})] }),
					/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						variant: "gold",
						size: "sm",
						className: "ml-auto",
						asChild: true,
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/plans",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className: "h-4 w-4 mr-1" }), " Renew Now"]
						})
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col items-center text-center",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative shrink-0 mb-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							onClick: () => isOwnProfile ? setShowEditProfile(true) : void 0,
							className: "h-28 w-28 sm:h-32 sm:w-32 rounded-full overflow-hidden gold-gradient grid place-items-center text-4xl font-display text-gold-foreground shadow-[0_0_40px_rgba(212,175,55,0.3)] transition-transform hover:scale-105 cursor-pointer",
							title: isOwnProfile ? "Edit profile" : "View profile",
							children: profile.avatar_url ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: profile.avatar_url,
								alt: name,
								className: "h-full w-full object-cover"
							}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: name.charAt(0).toUpperCase() })
						}), isOwnProfile && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							onClick: () => setShowEditProfile(true),
							className: "absolute bottom-0 right-0 h-9 w-9 rounded-full bg-background border-2 border-gold/50 grid place-items-center hover:bg-gold/10 transition shadow-lg",
							title: "Edit profile",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Camera, { className: "h-4 w-4 text-gold" })
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2 justify-center",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "font-display text-2xl sm:text-3xl",
							children: name
						}), verified && profile?.is_showroom && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							title: "Golden Verified Showroom",
							className: "inline-flex shrink-0",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("svg", {
								className: "h-7 w-7 text-gold",
								viewBox: "0 0 24 24",
								fill: "currentColor",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M9.5 21l-1.7-3.3L4 16l3.8-1.7L9.5 11l1.7 3.3L15 16l-3.8 1.7L9.5 21zM18 14l-1-2-1 2-2 1 2 1 1 2 1-2 2-1-2-1zM14.5 6l-1.3-2.5L12 6l-2.5 1.3L12 8.5l1.2 2.5L14.5 8.5l2.5-1.2L14.5 6z" })
							})
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
						className: "text-sm text-muted-foreground mt-0.5",
						children: ["@", username]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-2",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: `text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full border ${profile?.is_showroom ? "border-gold/40 bg-gold-soft/30 text-gold" : "border-border bg-charcoal text-muted-foreground"}`,
							children: profile?.is_showroom ? "Showroom Account" : "Individual Account"
						})
					}),
					profile?.bio && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm text-foreground/80 mt-4 max-w-md leading-relaxed",
						children: profile.bio
					}),
					instagramUrl && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-4",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
							href: instagramUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-1.5 text-sm text-pink-500 hover:text-pink-400 transition",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Instagram, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: profile.instagram })]
						})
					}),
					canSeeContact ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [profile.phone && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-4 flex flex-wrap items-center justify-center gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("a", {
							href: `tel:${profile.phone}`,
							className: "inline-flex items-center gap-1.5 text-sm text-gold hover:text-gold/80 transition",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: profile.phone })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
							href: `https://wa.me/${profile.phone.replace(/\D/g, "")}`,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex items-center gap-1.5 text-sm text-green-500 hover:text-green-400 transition",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "WhatsApp" })]
						})]
					}), !isOwnProfile && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(ChatDialog, {
							recipientId: id,
							recipientPhone: profile.phone,
							vehicleId: "",
							vehicleTitle: `Profile: ${name}`,
							autoOpen: chatOpen,
							onClose: () => setChatOpen(false)
						}), /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
							variant: "gold",
							size: "sm",
							className: "px-8",
							onClick: () => setChatOpen(true),
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-4 w-4 mr-2" }), " Message"]
						})]
					})] }) : !isOwnProfile && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-5 w-full max-w-sm mx-auto",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "premium-card gold-border rounded-xl p-5 text-center",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "h-12 w-12 mx-auto mb-3 rounded-full bg-gold/10 grid place-items-center",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "h-6 w-6 text-gold" })
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-muted-foreground mb-4",
									children: "Subscribe to contact seller and view phone number"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									asChild: true,
									variant: "gold",
									size: "sm",
									className: "w-full",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
										to: "/plans",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className: "h-4 w-4 mr-2" }), " Unlock Contact"]
									})
								})
							]
						})
					}),
					isOwnProfile && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-5 flex gap-2 flex-wrap justify-center",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => setShowEditProfile(true),
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "h-4 w-4 mr-1.5" }), " Edit Profile"]
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							variant: "ghost",
							size: "sm",
							asChild: true,
							children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
								to: "/plans",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className: "h-4 w-4 text-gold mr-1.5" }), " Upgrade"]
							})
						})]
					}),
					user && !isOwnProfile && access === "active" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-4 flex justify-center",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
							variant: "outline",
							size: "sm",
							onClick: () => setShowReportDialog(true),
							className: "text-muted-foreground hover:text-destructive border-border/60",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Flag, { className: "h-4 w-4 mr-2" }), " Report Profile"]
						})
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mt-8 border-t border-border/40",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex justify-around sticky top-16 z-30 bg-background/80 backdrop-blur-xl -mx-4 sm:-mx-6 px-4 sm:px-6",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(TabButton, {
							active: activeTab === "listings",
							onClick: () => setActiveTab("listings"),
							icon: Grid3x3,
							label: "Listings",
							count: activeVehicles.length
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(TabButton, {
							active: activeTab === "reels",
							onClick: () => setActiveTab("reels"),
							icon: Film,
							label: "Reels",
							count: reels.length
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(TabButton, {
							active: activeTab === "stories",
							onClick: () => setActiveTab("stories"),
							icon: Play,
							label: "Stories",
							count: stories.length
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(TabButton, {
							active: activeTab === "sold",
							onClick: () => setActiveTab("sold"),
							icon: Tag,
							label: "Sold",
							count: soldVehicles.length
						}),
						isOwnProfile && /* @__PURE__ */ import_jsx_runtime.jsx(TabButton, {
							active: activeTab === "saved",
							onClick: () => setActiveTab("saved"),
							icon: Bookmark,
							label: "Saved",
							count: savedVehicles.length
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mt-4",
					children: [
						activeTab === "listings" && /* @__PURE__ */ import_jsx_runtime.jsx("div", { children: activeVehicles.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
							icon: Car,
							text: "No active listings"
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3",
							children: activeVehicles.map((v) => /* @__PURE__ */ import_jsx_runtime.jsx(ProfileVehicleCard, {
								v,
								isOwner: isOwnProfile,
								onDelete: deleteListing,
								onMarkSold: markAsSold
							}, v.id))
						}) }),
						activeTab === "reels" && /* @__PURE__ */ import_jsx_runtime.jsx("div", { children: reels.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
							icon: Film,
							text: "No reels posted"
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-3 gap-1 sm:gap-2",
							children: reels.map((r) => /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
								to: "/reels",
								className: "group relative aspect-[9/16] rounded-lg overflow-hidden bg-charcoal",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("video", {
										src: r.videoUrl,
										className: "w-full h-full object-cover",
										muted: true,
										playsInline: true,
										preload: "metadata",
										onMouseEnter: (e) => e.currentTarget.play().catch(() => {}),
										onMouseLeave: (e) => {
											const vid = e.currentTarget;
											vid.pause();
											vid.currentTime = 0;
										}
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "absolute bottom-1 left-1 right-1 flex items-center gap-2 text-[10px] text-white",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "flex items-center gap-0.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: "h-3 w-3" }), r.likesCount || 0]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "flex items-center gap-0.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx(Eye, { className: "h-3 w-3" }), r.viewsCount || 0]
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "absolute top-1 right-1 bg-black/60 rounded-full p-0.5",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "h-3 w-3 text-white" })
									})
								]
							}, r.id))
						}) }),
						activeTab === "stories" && /* @__PURE__ */ import_jsx_runtime.jsx("div", { children: stories.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
							icon: Play,
							text: "No active stories"
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3",
							children: stories.map((s) => {
								const likeCount = s.likedBy?.length || 0;
								return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "relative aspect-[9/16] rounded-xl overflow-hidden bg-black gold-border group cursor-pointer",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("video", {
											src: s.videoUrl,
											className: "w-full h-full object-cover",
											muted: true,
											playsInline: true,
											preload: "metadata",
											onMouseEnter: (e) => e.currentTarget.play().catch(() => {}),
											onMouseLeave: (e) => {
												const vid = e.currentTarget;
												vid.pause();
												vid.currentTime = 0;
											}
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" }),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "absolute bottom-2 left-2 right-2",
											children: [s.caption && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
												className: "text-[10px] text-white/90 line-clamp-2 mb-1",
												children: s.caption
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-1.5 text-[10px] text-white/70",
												children: [
													/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: "h-3 w-3" }),
													likeCount,
													/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "ml-auto",
														children: new Date(s.createdAt).toLocaleTimeString([], {
															hour: "2-digit",
															minute: "2-digit"
														})
													})
												]
											})]
										})
									]
								}, s.id);
							})
						}) }),
						activeTab === "sold" && /* @__PURE__ */ import_jsx_runtime.jsx("div", { children: soldVehicles.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
							icon: Tag,
							text: "No sold listings"
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3",
							children: soldVehicles.map((v) => /* @__PURE__ */ import_jsx_runtime.jsx(ProfileVehicleCard, {
								v,
								isOwner: isOwnProfile,
								onDelete: deleteListing,
								onMarkSold: markAsSold
							}, v.id))
						}) }),
						activeTab === "saved" && isOwnProfile && /* @__PURE__ */ import_jsx_runtime.jsx("div", { children: savedVehicles.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx(EmptyState, {
							icon: Bookmark,
							text: "No saved vehicles yet"
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3",
							children: savedVehicles.map((v) => /* @__PURE__ */ import_jsx_runtime.jsx(ProfileVehicleCard, {
								v,
								isOwner: false,
								onDelete: () => {},
								onMarkSold: () => {}
							}, v.id))
						}) })
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Dialog, {
				open: showEditProfile,
				onOpenChange: setShowEditProfile,
				children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogContent, {
					className: "max-w-md bg-background border-gold/40",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(DialogHeader, { children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogTitle, {
						className: "gold-text flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "h-5 w-5" }), " Edit Profile"]
					}) }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block",
								children: "Profile Picture"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "h-16 w-16 rounded-full overflow-hidden gold-border bg-charcoal grid place-items-center",
									children: editAvatar ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
										src: URL.createObjectURL(editAvatar),
										alt: "",
										className: "h-full w-full object-cover"
									}) : profile?.avatar_url ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
										src: profile.avatar_url,
										alt: "",
										className: "h-full w-full object-cover"
									}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-xl font-bold text-gold",
										children: name.charAt(0)
									})
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "file",
									accept: "image/*",
									onChange: (e) => setEditAvatar(e.target.files?.[0] ?? null),
									className: "block w-full text-xs text-muted-foreground",
									disabled: !canChangeAvatar()
								}), !canChangeAvatar() && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-[10px] text-yellow-500 mt-1",
									children: "Can change once per month"
								})] })]
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "grid grid-cols-2 gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block",
									children: "First Name"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									value: editFirstName,
									onChange: (e) => setEditFirstName(e.target.value),
									placeholder: "First name",
									className: "bg-charcoal"
								})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block",
									children: "Last Name"
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									value: editLastName,
									onChange: (e) => setEditLastName(e.target.value),
									placeholder: "Last name",
									className: "bg-charcoal"
								})] })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block",
								children: "Phone Number"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								value: editPhone,
								onChange: (e) => setEditPhone(e.target.value),
								placeholder: "Phone number",
								className: "bg-charcoal"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("label", {
									className: "text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block",
									children: "Bio"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
									value: editBio,
									onChange: (e) => setEditBio(e.target.value),
									placeholder: "Tell buyers about yourself...",
									className: "bg-charcoal min-h-[80px]",
									maxLength: 200
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "text-[10px] text-muted-foreground mt-1",
									children: [editBio.length, "/200"]
								})
							] }),
							profile?.is_showroom && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
								className: "text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block",
								children: "Showroom Name"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								value: editShowroomName,
								onChange: (e) => setEditShowroomName(e.target.value),
								placeholder: "Your showroom name",
								className: "bg-charcoal"
							})] }),
							/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "gold",
								className: "w-full",
								disabled: savingProfile,
								onClick: saveProfile,
								children: savingProfile ? "Saving..." : "Save Changes"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(PremiumPaywallModal, {
				open: paywallOpen,
				onOpenChange: setPaywallOpen
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Dialog, {
				open: showReportDialog,
				onOpenChange: setShowReportDialog,
				children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogContent, {
					className: "max-w-md bg-background border-gold/40",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(DialogHeader, { children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogTitle, {
							className: "flex items-center gap-2 text-destructive",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Flag, { className: "h-5 w-5" }), " Report Profile"]
						}) }),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-muted-foreground",
							children: "Describe why you're reporting this profile. Admin will review it."
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							value: reportReason,
							onChange: (e) => setReportReason(e.target.value),
							placeholder: "e.g. fake account, scam, misleading info...",
							className: "bg-charcoal min-h-[80px]"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "destructive",
								onClick: handleReport,
								disabled: reporting,
								children: reporting ? "Submitting..." : "Submit Report"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "ghost",
								onClick: () => setShowReportDialog(false),
								children: "Cancel"
							})]
						})
					]
				})
			})
		]
	});
}
function TabButton({ active, onClick, icon: Icon, label, count }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
		onClick,
		className: `flex-1 flex flex-col items-center gap-1 py-3 transition relative ${active ? "text-gold" : "text-muted-foreground hover:text-foreground"}`,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "h-5 w-5" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "text-xs font-medium",
				children: label
			}),
			count > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "text-[10px] text-muted-foreground",
				children: count
			}),
			active && /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 gold-gradient rounded-full" })
		]
	});
}
function EmptyState({ icon: Icon, text }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "text-center text-muted-foreground py-16",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "h-12 w-12 mx-auto mb-3 text-muted-foreground/20" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "text-sm",
			children: text
		})]
	});
}
function ProfileVehicleCard({ v, isOwner, onDelete, onMarkSold }) {
	const cover = normalizeVehicleImages(v)[0];
	const price = v.price_type === "fixed" ? v.fixed_price : v.current_highest_bid ?? v.starting_price;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "group relative rounded-lg overflow-hidden bg-charcoal border border-gold/10 hover:border-gold/30 transition",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Link, {
				to: "/vehicle/$id",
				params: { id: v.id },
				children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "aspect-[4/3] overflow-hidden",
					children: cover ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: cover,
						className: "h-full w-full object-cover group-hover:scale-105 transition-transform duration-500",
						alt: `${v.brand} ${v.model}`,
						loading: "lazy"
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "h-full w-full grid place-items-center",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Car, { className: "h-8 w-8 text-muted-foreground/20" })
					})
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "p-2",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-xs font-medium truncate",
						children: [
							v.brand,
							" ",
							v.model
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: v.year }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "·" }),
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "truncate",
								children: v.wilaya
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "text-xs gold-text font-display font-bold mt-1",
						children: formatDZD(price ?? 0)
					})
				]
			}),
			v.status === "sold" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "absolute top-1 left-1 text-[9px] px-1.5 py-0.5 rounded-full bg-blue-500/90 text-white font-medium",
				children: "SOLD"
			}),
			isOwner && v.status !== "sold" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					onClick: () => onMarkSold(v.id),
					className: "h-6 w-6 rounded-full bg-black/70 grid place-items-center hover:bg-gold/80",
					title: "Mark sold",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Tag, { className: "h-3 w-3 text-white" })
				}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					onClick: () => onDelete(v.id),
					className: "h-6 w-6 rounded-full bg-black/70 grid place-items-center hover:bg-red-500/80",
					title: "Delete",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-3 w-3 text-white" })
				})]
			}),
			isOwner && v.status === "sold" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
					onClick: () => onDelete(v.id),
					className: "h-6 w-6 rounded-full bg-black/70 grid place-items-center hover:bg-red-500/80",
					title: "Delete",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-3 w-3 text-white" })
				})
			})
		]
	});
}
function TrialExpiryBanner({ trialStartedAt }) {
	const [hoursLeft, setHoursLeft] = import_react.useState(0);
	const [showPaywall, setShowPaywall] = import_react.useState(false);
	import_react.useEffect(() => {
		const calc = () => {
			const expiry = new Date(trialStartedAt).getTime() + 2592e5;
			setHoursLeft(Math.max(0, (expiry - Date.now()) / 36e5));
		};
		calc();
		const timer = setInterval(calc, 6e4);
		return () => clearInterval(timer);
	}, [trialStartedAt]);
	const daysLeft = Math.ceil(hoursLeft / 24);
	if (hoursLeft > 72) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `rounded-xl border p-4 mb-6 flex items-center justify-between ${daysLeft <= 1 ? "border-destructive bg-destructive/10" : "border-gold/40 bg-gold-soft/20"}`,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(TriangleAlert, { className: `h-5 w-5 ${daysLeft <= 1 ? "text-destructive" : "text-gold"}` }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "font-medium",
					children: daysLeft <= 1 ? "Last day!" : `${Math.floor(hoursLeft)}h left`
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "text-xs text-muted-foreground",
					children: "Upgrade to continue posting"
				})] })]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				variant: "gold",
				size: "sm",
				onClick: () => setShowPaywall(true),
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Tag, { className: "h-4 w-4" })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(PremiumPaywallModal, {
				open: showPaywall,
				onOpenChange: setShowPaywall
			})
		]
	});
}
export { SellerProfile as component };
