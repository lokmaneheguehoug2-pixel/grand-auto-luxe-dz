import { $t as Crown, A as DialogHeader, C as formatDZD, D as Dialog, Gt as MessageCircle, It as Star, Nt as TrendingDown, O as DialogContent, Pt as Trash2, S as calculateGrandScore, St as set, Ut as Phone, Wt as MessageSquare, at as toast, c as fetchPlatformSettings, cn as require_react, ct as auth, ft as get, gt as push, in as Link, j as DialogTitle, jt as User, k as DialogDescription, l as getFirebaseStore, ln as __toESM, lt as getFirebaseActorId, mt as onValue, nn as createLucideIcon, o as Input, on as require_jsx_runtime, ot as useAuth, pt as off, qt as Mail, s as Textarea, st as FIREBASE_DATABASE_URL, t as Route, u as normalizeVehicleImages, ut as realtimeDb, vt as ref, w as formatDZDArabic, wt as Button, x as calculateDeal, yt as remove } from "./index-Bj2UtqPW.js";
import { t as Flag } from "./flag-D0TPrGMp.js";
import { t as Calendar } from "./calendar-D3603q2W.js";
import { a as CarouselPrevious, c as Cog, i as CarouselNext, n as CarouselContent, o as Gauge, r as CarouselItem, s as Fuel, t as Carousel } from "./carousel-q8FusTaz.js";
import { t as Lock } from "./lock-BiOXXuYK.js";
import { t as Pencil } from "./pencil-C5ktLCh3.js";
import { t as MapPin } from "./map-pin-Dhi_jYku.js";
import { t as CircleCheck } from "./circle-check-C2NGqqMp.js";
import { t as RotateCcw } from "./rotate-ccw-Df2XVcsF.js";
import { t as Heart } from "./heart-CcejAIMT.js";
import { t as Eye } from "./eye-2cyaNQ_7.js";
import { t as Bookmark } from "./bookmark-DqtOS-q0.js";
import { t as ChatDialog } from "./ChatDialog-w2TFZwVC.js";
import { t as Clock } from "./clock-wLRpvyGM.js";
import { t as Loader } from "./loader-5sWdKBdz.js";
import { t as Label } from "./label-Dw8rM-9Z.js";
import { t as PremiumPaywallModal } from "./PremiumPaywallModal-m9-PVHtz.js";
import { i as recordVehicleViewOnce, n as readVehicleFavoriteState, o as subscribeVehicleComments, r as readVehicleLikeState, t as addVehicleComment } from "./vehicle-engagement-CQoxSAcb.js";
import { r as isVerifiedShowroom } from "./listing-interactions-gbWLCqy3.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Gavel = createLucideIcon("gavel", [
	["path", {
		d: "m14 13-8.381 8.38a1 1 0 0 1-3.001-3l8.384-8.381",
		key: "pgg06f"
	}],
	["path", {
		d: "m16 16 6-6",
		key: "vzrcl6"
	}],
	["path", {
		d: "m21.5 10.5-8-8",
		key: "a17d9x"
	}],
	["path", {
		d: "m8 8 6-6",
		key: "18bi4p"
	}],
	["path", {
		d: "m8.5 7.5 8 8",
		key: "1oyaui"
	}]
]);
// src/components/AppointmentBooking.tsx
var import_react$1 = /* @__PURE__ */ __toESM(require_react(), 1), import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AppointmentBooking({ vehicleId, sellerId, sellerPhone, vehicleName }) {
	const [open, setOpen] = import_react$1.useState(false);
	const [loading, setLoading] = import_react$1.useState(false);
	const [success, setSuccess] = import_react$1.useState(false);
	const [adminEmail, setAdminEmail] = import_react$1.useState("");
	const [form, setForm] = import_react$1.useState({
		client_name: "",
		client_phone: "",
		client_email: "",
		preferred_date: "",
		preferred_time: "",
		message: ""
	});
	import_react$1.useEffect(() => {
		get(ref(realtimeDb, "site_settings/appointment_email")).then((snap) => {
			if (snap.exists()) setAdminEmail(snap.val());
		}).catch(() => {});
		fetchPlatformSettings().then((data) => {
			if (data?.appointment_email) setAdminEmail(String(data.appointment_email));
		}).catch(() => {});
	}, []);
	const handleSubmit = async (e) => {
		e.preventDefault();
		if (!form.client_name || !form.client_phone) {
			toast.error("Please fill in your name and phone number");
			return;
		}
		if (!form.preferred_date || !form.preferred_time) {
			toast.error("Please select a date and time");
			return;
		}
		setLoading(true);
		try {
			const apptRef = push(ref(realtimeDb, "appointments"));
			const apptId = apptRef.key;
			await set(apptRef, {
				id: apptId,
				vehicle_id: vehicleId,
				seller_id: sellerId,
				seller_phone: sellerPhone || null,
				client_name: form.client_name,
				client_phone: form.client_phone,
				client_email: form.client_email || null,
				preferred_date: form.preferred_date,
				preferred_time: form.preferred_time,
				message: form.message || null,
				status: "pending",
				notification_email: adminEmail || null,
				created_at: (/* @__PURE__ */ new Date()).toISOString()
			});
			if (adminEmail) {
				const notifRef = push(ref(realtimeDb, "email_notifications"));
				await set(notifRef, {
					id: notifRef.key,
					to: adminEmail,
					subject: `New Viewing Appointment · ${vehicleName}`,
					body: `Client: ${form.client_name}\nPhone: ${form.client_phone}\nEmail: ${form.client_email || "N/A"}\nDate: ${form.preferred_date}\nTime: ${form.preferred_time}\nMessage: ${form.message || "N/A"}`,
					created_at: (/* @__PURE__ */ new Date()).toISOString(),
					sent: false
				});
			}
			setSuccess(true);
			toast.success("Appointment request sent successfully!");
			setTimeout(() => {
				setOpen(false);
				setSuccess(false);
				setForm({
					client_name: "",
					client_phone: "",
					client_email: "",
					preferred_date: "",
					preferred_time: "",
					message: ""
				});
			}, 2e3);
		} catch (err) {
			console.error(err);
			toast.error("Failed to send appointment request");
		} finally {
			setLoading(false);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
		variant: "gold",
		size: "lg",
		className: "w-full",
		onClick: () => setOpen(true),
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className: "h-5 w-5 mr-2" }), "Book a Viewing"]
	}), /* @__PURE__ */ import_jsx_runtime.jsx(Dialog, {
		open,
		onOpenChange: setOpen,
		children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogContent, {
			className: "sm:max-w-md",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs(DialogHeader, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs(DialogTitle, {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className: "h-5 w-5 text-gold" }), "Book a Viewing Appointment"]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs(DialogDescription, { children: ["Request a viewing for ", vehicleName] })] }), success ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex flex-col items-center py-8 gap-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "h-16 w-16 text-green-500" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-center font-medium",
						children: "Appointment Request Sent!"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-center text-sm text-muted-foreground",
						children: "The seller will contact you shortly."
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
							htmlFor: "client_name",
							children: "Your Name *"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(User, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								id: "client_name",
								placeholder: "Your full name",
								className: "pl-9",
								value: form.client_name,
								onChange: (e) => setForm({
									...form,
									client_name: e.target.value
								}),
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
							htmlFor: "client_phone",
							children: "Phone Number *"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								id: "client_phone",
								placeholder: "+213 555 00 00 00",
								className: "pl-9",
								value: form.client_phone,
								onChange: (e) => setForm({
									...form,
									client_phone: e.target.value
								}),
								required: true
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
							htmlFor: "client_email",
							children: "Email (optional)"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Mail, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								id: "client_email",
								type: "email",
								placeholder: "your@email.com",
								className: "pl-9",
								value: form.client_email,
								onChange: (e) => setForm({
									...form,
									client_email: e.target.value
								})
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
								htmlFor: "preferred_date",
								children: "Preferred Date *"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								id: "preferred_date",
								type: "date",
								value: form.preferred_date,
								onChange: (e) => setForm({
									...form,
									preferred_date: e.target.value
								}),
								min: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
								required: true
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "space-y-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
								htmlFor: "preferred_time",
								children: "Preferred Time *"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "relative",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
									id: "preferred_time",
									type: "time",
									className: "pl-9",
									value: form.preferred_time,
									onChange: (e) => setForm({
										...form,
										preferred_time: e.target.value
									}),
									required: true
								})]
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
							htmlFor: "message",
							children: "Message (optional)"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageSquare, { className: "absolute left-3 top-3 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
								id: "message",
								placeholder: "Any specific questions or requests...",
								className: "pl-9 min-h-[80px]",
								value: form.message,
								onChange: (e) => setForm({
									...form,
									message: e.target.value
								})
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						type: "submit",
						variant: "gold",
						className: "w-full",
						disabled: loading,
						children: loading ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Loader, { className: "h-4 w-4 mr-2 animate-spin" }), "Sending..."] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className: "h-4 w-4 mr-2" }), "Submit Request"] })
					})
				]
			})]
		})
	})] });
}
// src/routes/vehicle.$id.tsx?tsr-split=component
function normalizeAlgPhone(raw) {
	const digits = (raw ?? "").replace(/\D/g, "");
	if (digits.startsWith("213")) return `+${digits}`;
	if (digits.startsWith("0")) return `+213${digits.slice(1)}`;
	return `+213${digits}`;
}
function toWhatsApp(raw) {
	return normalizeAlgPhone(raw).replace(/\D/g, "");
}
function VehicleDetail() {
	const { id } = Route.useParams();
	const auth$1 = useAuth();
	const user = auth$1?.user;
	const access = auth$1?.access ?? "locked";
	const [v, setV] = import_react.useState(null);
	const [vehicleLoadError, setVehicleLoadError] = import_react.useState(false);
	const [retryKey, setRetryKey] = import_react.useState(0);
	const [carouselApi, setCarouselApi] = import_react.useState();
	const [activeSlide, setActiveSlide] = import_react.useState(0);
	const [paywallOpen, setPaywallOpen] = import_react.useState(false);
	const [showReportDialog, setShowReportDialog] = import_react.useState(false);
	const [reportReason, setReportReason] = import_react.useState("");
	const [reporting, setReporting] = import_react.useState(false);
	const [owner, setOwner] = import_react.useState(null);
	const [allVehicles, setAllVehicles] = import_react.useState([]);
	const [viewCount, setViewCount] = import_react.useState(null);
	const [inquiryCount, setInquiryCount] = import_react.useState(0);
	const [isFavorited, setIsFavorited] = import_react.useState(false);
	const [likeCount, setLikeCount] = import_react.useState(0);
	const [hasLiked, setHasLiked] = import_react.useState(false);
	const [commentOpen, setCommentOpen] = import_react.useState(false);
	const [commentText, setCommentText] = import_react.useState("");
	const [commentSubmitting, setCommentSubmitting] = import_react.useState(false);
	const [comments, setComments] = import_react.useState([]);
	import_react.useEffect(() => {
		setActiveSlide(0);
		carouselApi?.scrollTo(0, true);
	}, [id, carouselApi]);
	import_react.useEffect(() => {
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
	import_react.useEffect(() => {
		const database = realtimeDb;
		if (!id || !database || !auth?.currentUser || auth.currentUser.isAnonymous) {
			setViewCount(null);
			return;
		}
		let cancelled = false;
		let unsubscribe;
		getFirebaseActorId().then(async (actorId) => {
			if (cancelled) return;
			if (!actorId || auth?.currentUser?.uid !== actorId) return;
			const viewsRef = ref(database, "vehicle_views");
			const handleViews = (snapshot) => {
				const raw = snapshot.val();
				const rows = raw && typeof raw === "object" ? Object.values(raw) : [];
				setViewCount(rows.filter((row) => row?.vehicle_id === id).length);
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
	import_react.useEffect(() => {
		if (!id || !realtimeDb || !auth?.currentUser || auth.currentUser.isAnonymous) {
			setComments([]);
			return;
		}
		let cancelled = false;
		let unsubscribe;
		getFirebaseActorId().then((actorId) => {
			if (cancelled) return;
			if (!actorId || auth?.currentUser?.uid !== actorId) return;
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
	const submitComment = import_react.useCallback(async () => {
		const text = commentText.trim();
		const actorId = auth?.currentUser?.uid;
		if (!id || !text || commentSubmitting) return;
		if (!actorId || !realtimeDb) {
			toast.error("يرجى تسجيل الدخول للمتابعة.");
			return;
		}
		setCommentSubmitting(true);
		try {
			if (await getFirebaseActorId() !== actorId || auth?.currentUser?.uid !== actorId) throw new Error("Firebase authentication changed during comment submission");
			await addVehicleComment(id, actorId, text);
			setCommentText("");
		} catch (error) {
			console.error("[v0] Firebase comment write failed", error);
			toast.error("تعذر إرسال التعليق. تحقق من صلاحيات قاعدة البيانات ثم أعد المحاولة.");
		} finally {
			setCommentSubmitting(false);
		}
	}, [
		commentText,
		commentSubmitting,
		id
	]);
	import_react.useEffect(() => {
		if (!id) return;
		getFirebaseStore()?.from("vehicle_inquiries").select("vehicle_id", {
			count: "exact",
			head: true
		}).eq("vehicle_id", id).then(({ count }) => {
			if (count !== null && count !== void 0) setInquiryCount(count);
		}).catch(() => {});
		const database = realtimeDb;
		if (!database || !auth?.currentUser || auth.currentUser.isAnonymous) {
			setIsFavorited(false);
			return;
		}
		let unsubscribe;
		let cancelled = false;
		getFirebaseActorId().then((authenticatedUid) => {
			if (cancelled) return;
			const uid = auth?.currentUser?.uid;
			if (!uid || uid !== authenticatedUid) return;
			const favoriteRef = ref(database, `vehicleFavorites/${id}/${uid}`);
			const listener = (snapshot) => setIsFavorited(snapshot.exists());
			onValue(favoriteRef, listener, (error) => {
				console.error("[v0] Favorite status read failed", error);
				toast.error("تعذر قراءة حالة الحفظ. تحقق من صلاحيات قاعدة البيانات.");
			});
			unsubscribe = () => off(favoriteRef, "value", listener);
		}).catch((error) => console.error("[v0] Firebase sign-in failed", error));
		return () => {
			cancelled = true;
			unsubscribe?.();
		};
	}, [id, user?.uid]);
	const recordInquiry = import_react.useCallback((type) => {
		if (!id) return;
		const client = getFirebaseStore();
		if (!client) return;
		const inquirerId = user?.id ?? user?.phone ?? null;
		client.from("vehicle_inquiries").insert({
			vehicle_id: id,
			inquirer_id: inquirerId,
			inquiry_type: type
		}).then(() => {
			setInquiryCount((prev) => prev + 1);
		}).catch(() => {});
	}, [
		id,
		user?.id,
		user?.phone
	]);
	const toggleFavorite = import_react.useCallback(async () => {
		const database = realtimeDb;
		if (!id || !database || !auth?.currentUser || auth.currentUser.isAnonymous) {
			toast.error("يرجى تسجيل الدخول للمتابعة.");
			return;
		}
		const next = !isFavorited;
		let uid = null;
		setIsFavorited(next);
		try {
			const authenticatedUid = await getFirebaseActorId();
			uid = auth?.currentUser?.uid ?? null;
			if (!uid || uid !== authenticatedUid) throw new Error("Firebase authentication is not ready");
			const favoriteRef = ref(database, `vehicleFavorites/${id}/${uid}`);
			if (next) await set(favoriteRef, {
				user_id: uid,
				vehicle_id: id,
				created_at: (/* @__PURE__ */ new Date()).toISOString()
			});
			else await remove(favoriteRef);
			toast.success(next ? "Added to saved listings" : "Removed from saved listings");
		} catch (error) {
			let actual = !next;
			if (uid) try {
				actual = await readVehicleFavoriteState(id, uid);
			} catch (readError) {
				console.error("[v0] Favorite state refresh failed", readError);
			}
			setIsFavorited(actual);
			console.error("[v0] Favorite write failed", error);
			toast.error("تعذر تحديث المحفوظات. تحقق من صلاحيات قاعدة البيانات.");
		}
	}, [isFavorited, id]);
	import_react.useEffect(() => {
		const database = realtimeDb;
		if (!id) return;
		if (!database) {
			let cancelled = false;
			fetch(`${FIREBASE_DATABASE_URL}/vehicleLikes/${encodeURIComponent(id)}.json`).then((res) => res.ok ? res.json() : null).then((raw) => {
				if (cancelled) return;
				const users = raw && typeof raw === "object" && !Array.isArray(raw) ? Object.keys(raw) : [];
				setLikeCount(users.length);
				setHasLiked(false);
			}).catch(() => {});
			return () => {
				cancelled = true;
			};
		}
		const uid = auth?.currentUser && !auth.currentUser.isAnonymous ? auth.currentUser.uid : null;
		const likesRef = ref(database, `vehicleLikes/${id}`);
		const handleLikes = (snapshot) => {
			const raw = snapshot.val();
			const users = raw && typeof raw === "object" ? Object.keys(raw) : [];
			setLikeCount(users.length);
			setHasLiked(uid ? users.includes(uid) : false);
		};
		onValue(likesRef, handleLikes, (error) => {
			console.error("[v0] Likes read failed", error);
		});
		return () => off(likesRef, "value", handleLikes);
	}, [id, user?.uid]);
	const toggleLike = import_react.useCallback(async () => {
		const database = realtimeDb;
		if (!id || !database || !auth?.currentUser || auth.currentUser.isAnonymous) {
			toast.error("يرجى تسجيل الدخول للمتابعة.");
			return;
		}
		const wasLiked = hasLiked;
		const previousCount = likeCount;
		const next = !wasLiked;
		let uid = null;
		setHasLiked(next);
		setLikeCount((count) => Math.max(0, count + (next ? 1 : -1)));
		try {
			const authenticatedUid = await getFirebaseActorId();
			uid = auth?.currentUser?.uid ?? null;
			if (!uid || uid !== authenticatedUid) throw new Error("Firebase authentication is not ready");
			const likeRef = ref(database, `vehicleLikes/${id}/${uid}`);
			if (next) await set(likeRef, {
				user_id: uid,
				vehicle_id: id,
				created_at: (/* @__PURE__ */ new Date()).toISOString()
			});
			else await remove(likeRef);
		} catch (error) {
			let actual = {
				count: previousCount,
				liked: wasLiked
			};
			if (uid) try {
				actual = await readVehicleLikeState(id, uid);
			} catch (readError) {
				console.error("[v0] Like state refresh failed", readError);
			}
			setHasLiked(actual.liked);
			setLikeCount(actual.count);
			console.error("[v0] Like write failed", error);
			toast.error("تعذر تحديث الإعجاب. تحقق من تسجيل الدخول وصلاحيات قاعدة البيانات.");
		}
	}, [
		hasLiked,
		id,
		likeCount
	]);
	import_react.useEffect(() => {
		if (!realtimeDb) {
			let cancelled = false;
			fetch(`${FIREBASE_DATABASE_URL}/vehicles.json`).then((res) => res.ok ? res.json() : null).then((data) => {
				if (cancelled) return;
				if (!data || typeof data !== "object" || Array.isArray(data)) {
					setAllVehicles([]);
					return;
				}
				const list = Object.entries(data).filter(([, value]) => value && typeof value === "object").map(([vid, value]) => ({
					id: vid,
					...value
				}));
				setAllVehicles(list);
			}).catch(() => {
				if (!cancelled) setAllVehicles([]);
			});
			return () => {
				cancelled = true;
			};
		}
		const allRef = ref(realtimeDb, "vehicles");
		const handleAll = (snap) => {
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
				const list = Object.entries(data).filter(([, value]) => value && typeof value === "object").map(([vid, value]) => ({
					id: vid,
					...value
				}));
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
			try {
				off(allRef, "value", handleAll);
			} catch (error) {
				console.error("[v0] Failed to clean up related vehicles", error);
			}
		};
	}, []);
	import_react.useEffect(() => {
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
					const row = data;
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
						price_type: row.price_type === "auction" ? "auction" : "fixed"
					});
				} catch (error) {
					console.error("[v0] Failed to fetch vehicle via REST", error);
					if (!cancelled) {
						setVehicleLoadError(true);
						setV(null);
					}
				}
			};
			loadFromRest();
			return () => {
				cancelled = true;
			};
		}
		let vehicleRef = null;
		const timeout = window.setTimeout(() => {
			setVehicleLoadError(true);
		}, 8e3);
		const handleSnapshot = (snapshot) => {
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
				const data = raw;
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
						price_type: data.price_type === "auction" ? "auction" : "fixed"
					});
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
			try {
				if (vehicleRef) off(vehicleRef, "value", handleSnapshot);
			} catch (error) {
				console.error("[v0] Failed to clean up vehicle detail", error);
			}
		};
	}, [id, retryKey]);
	import_react.useEffect(() => {
		if (!v?.sellerPhone && !v?.sellerId) return;
		let cancelled = false;
		async function loadOwner() {
			const sellerId = v?.sellerId || "";
			const phoneKey = (v?.sellerPhone || "").replace(/^admin-/, "") || sellerId.replace(/^admin-/, "");
			const normalizeDigits = (val) => val.replace(/\D/g, "").replace(/^213/, "0");
			try {
				let profilesObj = null;
				if (realtimeDb) {
					const snap = await get(ref(realtimeDb, "publicProfiles"));
					if (snap.exists()) profilesObj = snap.val();
				} else {
					const res = await fetch(`${FIREBASE_DATABASE_URL}/publicProfiles.json`);
					if (res.ok) {
						const json = await res.json();
						if (json && typeof json === "object" && !Array.isArray(json)) profilesObj = json;
					}
				}
				let data = null;
				if (profilesObj) {
					if (sellerId && profilesObj[sellerId]) data = profilesObj[sellerId];
					else if (phoneKey && profilesObj[phoneKey]) data = profilesObj[phoneKey];
					else if (phoneKey) {
						const targetDigits = normalizeDigits(phoneKey);
						const match = Object.values(profilesObj).find((entry) => Boolean(entry && typeof entry === "object" && typeof entry.phone === "string" && targetDigits && normalizeDigits(entry.phone) === targetDigits));
						if (match) data = match;
					}
				}
				if (cancelled) return;
				if (data) setOwner({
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
					verification_status: typeof data.verification_status === "string" ? data.verification_status : void 0,
					instagram: data.instagram
				});
				else if (phoneKey) setOwner({
					phone: phoneKey,
					first_name: "",
					last_name: "",
					subscription_status: "trial"
				});
			} catch (err) {
				console.error("Error loading owner profile:", err);
			}
		}
		loadOwner();
		return () => {
			cancelled = true;
		};
	}, [v?.sellerPhone, v?.sellerId]);
	if (!v) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "py-24 text-center space-y-4",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "text-muted-foreground",
			children: vehicleLoadError ? "This listing is unavailable or could not be loaded." : "Loading vehicle..."
		}), vehicleLoadError && /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
			variant: "gold",
			onClick: () => {
				setVehicleLoadError(false);
				setRetryKey((k) => k + 1);
			},
			children: "Retry"
		})]
	});
	const isSeller = user?.id === v.sellerId;
	const canSeeContact = access === "active" || isSeller;
	const ownerVerified = isVerifiedShowroom(owner);
	const ownerName = owner ? owner.showroom_name || `${owner.first_name ?? ""} ${owner.last_name ?? ""}`.trim() || "Seller" : "Seller";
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
				contentType: "vehicle",
				contentId: v.id,
				contentTitle: `${v.brand} ${v.model} (${v.year})`,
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
	const handleDelete = async () => {
		if (!realtimeDb) {
			toast.error("يرجى تسجيل الدخول للمتابعة.");
			return;
		}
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
		if (!realtimeDb) {
			toast.error("يرجى تسجيل الدخول للمتابعة.");
			return;
		}
		try {
			await set(ref(realtimeDb, `vehicles/${v.id}/status`), "sold");
			toast.success("Vehicle marked as sold");
			setV((prev) => prev ? {
				...prev,
				status: "sold"
			} : prev);
		} catch (err) {
			toast.error("Failed to update listing");
		}
	};
	const handleRelist = async () => {
		if (!realtimeDb) {
			toast.error("يرجى تسجيل الدخول للمتابعة.");
			return;
		}
		try {
			await set(ref(realtimeDb, `vehicles/${v.id}/status`), "pending");
			toast.success("Listing submitted for review");
			setV((prev) => prev ? {
				...prev,
				status: "pending"
			} : prev);
		} catch (err) {
			toast.error("Failed to re-list vehicle");
		}
	};
	const gallery = normalizeVehicleImages(v);
	const fallbackImage = "/my-logo.png.PNG";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "pb-20",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "max-w-4xl mx-auto px-4 sm:px-6 pt-6",
				children: gallery.length > 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Carousel, {
					className: "w-full",
					opts: { loop: gallery.length > 1 },
					setApi: setCarouselApi,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(CarouselContent, { children: gallery.map((url, i) => /* @__PURE__ */ import_jsx_runtime.jsx(CarouselItem, { children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "relative",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: url,
							alt: `${v.brand} ${v.model} — صورة ${i + 1} من ${gallery.length}`,
							className: "w-full aspect-[4/3] object-contain rounded-xl bg-charcoal",
							onError: (event) => {
								const image = event.currentTarget;
								if (image.dataset.fallbackApplied === "true") return;
								image.dataset.fallbackApplied = "true";
								image.src = fallbackImage;
							}
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/70 px-2.5 py-0.5 text-[11px] text-white",
							children: [
								activeSlide + 1,
								" / ",
								gallery.length
							]
						})]
					}) }, `${url}-${i}`)) }), gallery.length > 1 && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(CarouselPrevious, { className: "left-2 bg-black/70 border-gold/40 text-gold hover:bg-black/90" }), /* @__PURE__ */ import_jsx_runtime.jsx(CarouselNext, { className: "right-2 bg-black/70 border-gold/40 text-gold hover:bg-black/90" })] })]
				}, `${id}-${gallery.length}`), gallery.length > 1 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mt-2 grid grid-cols-5 gap-1.5 sm:gap-2",
					dir: "ltr",
					children: gallery.map((url, i) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: () => {
							setActiveSlide(i);
							carouselApi?.scrollTo(i);
						},
						className: `overflow-hidden rounded-md border-2 transition ${activeSlide === i ? "border-gold ring-2 ring-gold/40" : "border-transparent opacity-75 hover:opacity-100 hover:border-gold/60"}`,
						"aria-label": `صورة ${i + 1}`,
						"aria-pressed": activeSlide === i,
						children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: url,
							alt: "",
							className: "aspect-square w-full object-cover",
							loading: "lazy",
							onError: (event) => {
								const image = event.currentTarget;
								if (image.dataset.fallbackApplied === "true") return;
								image.dataset.fallbackApplied = "true";
								image.src = fallbackImage;
							}
						})
					}, `thumb-${url}-${i}`))
				})] }) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "w-full aspect-[4/3] bg-charcoal rounded-xl grid place-items-center",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: "/my-logo.png.PNG",
						alt: "No image",
						className: "h-24 w-24 opacity-30"
					})
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "max-w-4xl mx-auto px-4 sm:px-6 py-6",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-start justify-between gap-4 mb-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "font-display text-2xl sm:text-3xl",
							children: v.title || `${v.brand} ${v.model}`
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-sm text-muted-foreground mt-1",
							children: [
								v.year,
								" · ",
								v.wilaya
							]
						})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-right",
							children: [
								v.previous_price && v.previous_price > (v.fixed_price ?? 0) && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-sm text-muted-foreground line-through",
									children: formatDZD(v.previous_price)
								}),
								v.price_type === "fixed" && v.fixed_price ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-2xl gold-text font-display",
									children: formatDZD(v.fixed_price)
								}) : v.price_type === "auction" ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-2xl gold-text font-display",
									children: formatDZD(v.current_highest_bid || v.starting_price || 0)
								}) : null,
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-[10px] text-muted-foreground",
									children: formatDZDArabic(v.price_type === "fixed" ? v.fixed_price ?? 0 : v.current_highest_bid || v.starting_price || 0)
								}),
								v.previous_price && v.previous_price > (v.fixed_price ?? 0) && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "text-xs text-green-400 flex items-center gap-1 justify-end mt-1",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(TrendingDown, { className: "h-3 w-3" }),
										" Save ",
										formatDZD(v.previous_price - (v.fixed_price ?? 0))
									]
								}),
								v.price_type === "auction" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-xs text-muted-foreground uppercase tracking-widest",
									children: "Last reported bid"
								}),
								v.price_type === "fixed" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-xs text-muted-foreground uppercase tracking-widest",
									children: "Price"
								})
							]
						})]
					}),
					isSeller && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-4 flex gap-2 flex-wrap",
						children: [
							v.status !== "sold" && /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "outline",
								size: "sm",
								asChild: true,
								children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
									to: "/edit-listing/$id",
									params: { id: v.id },
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "h-4 w-4 mr-1" }), " Edit"]
								})
							}),
							v.status === "active" && /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								variant: "gold",
								size: "sm",
								onClick: handleMarkSold,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "h-4 w-4 mr-1" }), " Mark as Sold"]
							}),
							v.status === "sold" && /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								variant: "outline",
								size: "sm",
								onClick: handleRelist,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-4 w-4 mr-1" }), " Re-list"]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
								variant: "destructive",
								size: "sm",
								onClick: handleDelete,
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-4 w-4 mr-1" }), " Delete"]
							})
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-4 flex items-center gap-4 flex-wrap",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								onClick: toggleLike,
								className: "flex items-center gap-1.5 text-sm transition-transform active:scale-90",
								"aria-label": "Like",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `h-5 w-5 ${hasLiked ? "text-red-500 fill-red-500" : "text-muted-foreground"}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: hasLiked ? "text-red-500" : "text-muted-foreground",
									children: likeCount
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-1.5 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(Eye, { className: "h-4 w-4" }),
									" ",
									viewCount ?? v.views ?? 0,
									" views"
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setCommentOpen(true),
								className: "flex items-center gap-1.5 text-sm text-muted-foreground hover:text-gold",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-4 w-4" }),
									" ",
									comments.length,
									" comments"
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-1.5 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-4 w-4" }),
									" ",
									inquiryCount,
									" inquiries"
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								onClick: toggleFavorite,
								className: "flex items-center gap-1.5 text-sm transition-colors ml-auto",
								"aria-label": "Toggle watchlist",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bookmark, { className: `h-5 w-5 ${isFavorited ? "text-gold fill-gold" : "text-muted-foreground"}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: isFavorited ? "text-gold" : "text-muted-foreground",
									children: isFavorited ? "Saved" : "Save to watchlist"
								})]
							})
						]
					}),
					v.status === "sold" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mb-4 p-3 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium",
						children: "This vehicle has been sold."
					}),
					v.price_type === "fixed" && v.fixed_price && allVehicles.length > 0 && (() => {
						const deal = calculateDeal(v.fixed_price, v.brand, v.model, v.year, allVehicles);
						if (!deal) return null;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mb-4",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: `inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full border ${deal.badgeClass}`,
								title: deal.tooltip,
								children: [
									deal.rating === "great" && /* @__PURE__ */ import_jsx_runtime.jsx(Star, { className: "h-3.5 w-3.5" }),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-medium",
										children: deal.label
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-muted-foreground",
										children: "·"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: deal.labelAr })
								]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-[10px] text-muted-foreground mt-1",
								children: deal.tooltip
							})]
						});
					})(),
					(() => {
						const grandScore = calculateGrandScore(v);
						return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mb-5 rounded-xl border border-gold/25 bg-gold/5 p-4",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-3",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-xs uppercase tracking-widest text-gold",
										children: "GRAND SCORE"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "mt-1 text-sm font-medium",
										children: [
											grandScore.label,
											" · ",
											grandScore.labelAr
										]
									})] }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "text-2xl font-display text-gold",
										children: [grandScore.score, /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "text-sm text-muted-foreground",
											children: "/100"
										})]
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "mt-3 h-2 overflow-hidden rounded-full bg-muted/30",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "h-full rounded-full bg-gold transition-all",
										style: { width: `${grandScore.score}%` }
									})
								}),
								grandScore.factors.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("p", {
									className: "mt-2 text-xs text-muted-foreground",
									children: ["Based on: ", grandScore.factors.join(" · ")]
								})
							]
						});
					})(),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx(Spec, {
								icon: Calendar,
								label: "Year",
								value: String(v.year)
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Spec, {
								icon: Gauge,
								label: "Mileage",
								value: `${v.mileage?.toLocaleString() || 0} km`
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Spec, {
								icon: Fuel,
								label: "Fuel",
								value: v.fuel_type || "—"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(Spec, {
								icon: Cog,
								label: "Transmission",
								value: v.transmission || "—"
							})
						]
					}),
					v.description && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-6",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-sm font-semibold text-gold mb-2",
							children: "Description"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-muted-foreground whitespace-pre-wrap",
							children: v.description
						})]
					}),
					v.video_url && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-6",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-sm font-semibold text-gold mb-2",
							children: "Video"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("video", {
							src: v.video_url,
							controls: true,
							playsInline: true,
							preload: "metadata",
							className: "w-full rounded-xl max-h-[400px] bg-black",
							onError: (event) => {
								event.currentTarget.replaceWith(Object.assign(document.createElement("p"), {
									className: "rounded-xl border border-border bg-card p-4 text-sm text-muted-foreground",
									textContent: "تعذر تشغيل الفيديو، يمكنك مشاهدة صور السيارة بدلًا منه."
								}));
							}
						})]
					}),
					v.price_type === "auction" && v.status !== "sold" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-6 premium-card rounded-xl p-4 border border-gold/20",
						role: "status",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2 mb-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Gavel, { className: "h-5 w-5 text-gold" }), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
								className: "font-display text-lg",
								children: "Auction"
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-muted-foreground",
							children: "Bidding is temporarily unavailable while auction security is being completed."
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-6 premium-card rounded-xl p-4 border border-gold/20",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-sm font-semibold text-gold mb-3",
							children: "Contact Owner"
						}), v.status === "sold" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-col items-center py-4 gap-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rotate-[-12deg] border-2 border-gold bg-gold/20 backdrop-blur-md px-6 py-2 rounded-md gold-glow",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "font-display text-2xl gold-shine font-bold tracking-widest",
									children: "SOLD"
								}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-[10px] text-gold text-center tracking-[0.3em]",
									children: "مباع"
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-muted-foreground text-center",
								children: "This vehicle has been sold. Contact buttons are disabled."
							})]
						}) : canSeeContact ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex gap-2 flex-wrap",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: `tel:${normalizeAlgPhone(v.phone)}`,
									onClick: () => recordInquiry("call"),
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
										variant: "outline",
										size: "sm",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-4 w-4 mr-2" }), " Call"]
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: `https://wa.me/${toWhatsApp(v.phone)}`,
									target: "_blank",
									rel: "noopener noreferrer",
									onClick: () => recordInquiry("whatsapp"),
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
										variant: "outline",
										size: "sm",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-4 w-4 mr-2" }), " WhatsApp"]
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("a", {
									href: `viber://chat?number=${encodeURIComponent(normalizeAlgPhone(v.phone))}`,
									onClick: () => recordInquiry("viber"),
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
										variant: "outline",
										size: "sm",
										className: "border-purple-500/50 text-purple-400 hover:bg-purple-500/10",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-4 w-4 mr-2" }), " Viber"]
									})
								}),
								user && !isSeller && /* @__PURE__ */ import_jsx_runtime.jsx(ChatDialog, {
									recipientId: v.sellerId,
									recipientPhone: v.sellerPhone,
									vehicleId: v.id,
									vehicleTitle: `${v.brand} ${v.model} (${v.year})`,
									onOpenChat: () => recordInquiry("chat")
								})
							]
						}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-col items-center py-4 gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "h-8 w-8 text-gold/50" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-sm text-muted-foreground text-center",
									children: "Subscribe to contact seller and view phone number"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									asChild: true,
									variant: "gold",
									size: "sm",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
										to: "/plans",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className: "h-4 w-4 mr-1" }), " Unlock Contact"]
									})
								})
							]
						})]
					}),
					user && !isSeller && access === "active" && /* @__PURE__ */ import_jsx_runtime.jsx(AppointmentBooking, {
						vehicleName: `${v.brand} ${v.model} (${v.year})`,
						sellerId: v.sellerId,
						sellerPhone: v.sellerPhone,
						vehicleId: v.id
					}),
					owner && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-8 premium-card rounded-xl p-5 border border-gold/20",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
							className: "text-xs uppercase tracking-widest text-gold mb-4",
							children: "Listing Owner"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
							to: "/seller/$id",
							params: { id: v.sellerId || owner.phone },
							className: "flex items-center gap-4 group",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "h-14 w-14 rounded-xl overflow-hidden gold-border bg-charcoal grid place-items-center shrink-0",
									children: owner.avatar_url ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
										src: owner.avatar_url,
										alt: ownerName,
										className: "h-full w-full object-cover"
									}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-lg font-bold text-gold",
										children: ownerName.charAt(0).toUpperCase()
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex-1 min-w-0",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "font-display text-lg group-hover:text-gold transition truncate",
												children: ownerName
											}), ownerVerified && owner.is_showroom && /* @__PURE__ */ import_jsx_runtime.jsx("svg", {
												className: "h-5 w-5 text-gold shrink-0",
												viewBox: "0 0 24 24",
												fill: "currentColor",
												children: /* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M9.5 21l-1.7-3.3L4 16l3.8-1.7L9.5 11l1.7 3.3L15 16l-3.8 1.7L9.5 21zM18 14l-1-2-1 2-2 1 2 1 1 2 1-2 2-1-2-1zM14.5 6l-1.3-2.5L12 6l-2.5 1.3L12 8.5l1.2 2.5L14.5 8.5l2.5-1.2L14.5 6z" })
											})]
										}),
										owner.bio && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
											className: "text-xs text-muted-foreground mt-1 line-clamp-2",
											children: owner.bio
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "text-xs text-muted-foreground mt-1 flex items-center gap-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "flex items-center gap-1",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { className: "h-3 w-3" }), v.wilaya]
											}), owner.is_showroom && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-gold text-[10px] uppercase tracking-widest",
												children: "Showroom"
											})]
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									variant: "ghost",
									size: "sm",
									className: "shrink-0",
									children: "View Profile"
								})
							]
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(PremiumPaywallModal, {
				open: paywallOpen,
				onOpenChange: setPaywallOpen
			}),
			!isSeller && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "max-w-4xl mx-auto px-4 sm:px-6 pb-8",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
					variant: "outline",
					size: "sm",
					onClick: () => setShowReportDialog(true),
					className: "text-muted-foreground hover:text-destructive border-border/60",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Flag, { className: "h-4 w-4 mr-2" }), " تبليغ (Report)"]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Dialog, {
				open: commentOpen,
				onOpenChange: setCommentOpen,
				children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogContent, {
					className: "max-w-md bg-background border-gold/40",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(DialogHeader, { children: /* @__PURE__ */ import_jsx_runtime.jsx(DialogTitle, { children: "Comments" }) }),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "max-h-64 overflow-y-auto space-y-2",
							children: comments.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-muted-foreground",
								children: "No comments yet."
							}) : comments.map((comment) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "rounded-lg bg-charcoal px-3 py-2 text-sm",
								children: comment.text
							}, comment.id))
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								"aria-label": "Write a comment",
								value: commentText,
								onChange: (event) => setCommentText(event.target.value),
								placeholder: "Write a comment",
								onKeyDown: (event) => {
									if (event.key === "Enter" && !event.nativeEvent.isComposing && event.keyCode !== 229) submitComment();
								}
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								type: "button",
								variant: "gold",
								onClick: () => {
									submitComment();
								},
								disabled: !commentText.trim() || commentSubmitting,
								children: commentSubmitting ? "Sending…" : "Post"
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Dialog, {
				open: showReportDialog,
				onOpenChange: setShowReportDialog,
				children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogContent, {
					className: "max-w-md bg-background border-gold/40",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(DialogHeader, { children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogTitle, {
							className: "flex items-center gap-2 text-destructive",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Flag, { className: "h-5 w-5" }), " Report Listing"]
						}) }),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-muted-foreground",
							children: "Describe why you're reporting this listing. Admin will review it."
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							value: reportReason,
							onChange: (e) => setReportReason(e.target.value),
							placeholder: "e.g. fake photos, scam, misleading info...",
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
function Spec({ icon: Icon, label, value }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "premium-card rounded-lg p-3 border border-gold/10",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: "h-4 w-4 text-gold mb-1" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "text-xs text-muted-foreground uppercase tracking-widest",
				children: label
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "text-sm font-medium mt-0.5",
				children: value
			})
		]
	});
}
export { VehicleDetail as component };
