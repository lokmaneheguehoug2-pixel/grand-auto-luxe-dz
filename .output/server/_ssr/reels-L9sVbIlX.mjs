import { s as __toESM } from "../_runtime.mjs";
import { c as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import "../_libs/firebase.mjs";
import { A as useAuth, C as DialogContent, E as DialogTitle, F as Button, M as auth, P as realtimeDb, S as Dialog, T as DialogHeader, j as FIREBASE_DATABASE_URL, o as Input, s as Textarea } from "./router-DYyjCDg-.mjs";
import { t as Label } from "./label-CDu1e7iO.mjs";
import { a as onValue, d as runTransaction, i as off, l as ref, m as update, n as get, p as set, s as push, u as remove } from "../_libs/@firebase/database+[...].mjs";
import { I as Pencil, ct as Flag, j as Plus, lt as Film, mt as ExternalLink, p as Trash2, pt as Eye, tt as Heart } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { n as ShareButton, t as AnalyzeWithGrandouButton } from "./AnalyzeWithGrandouButton-B8umLZFH.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/reels-L9sVbIlX.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ReelsPage() {
	const auth = useAuth();
	const user = auth?.user;
	const isAdmin = auth?.isAdmin ?? false;
	const viewerId = user?.id ?? user?.phone ?? "guest-reels";
	const [reels, setReels] = import_react.useState([]);
	const [loading, setLoading] = import_react.useState(true);
	const [error, setError] = import_react.useState(false);
	const [retryKey, setRetryKey] = import_react.useState(0);
	import_react.useEffect(() => {
		let isCurrent = true;
		setError(false);
		setLoading(true);
		const parseReelsAndProfiles = async (data, profilesData) => {
			if (!data || typeof data !== "object" || Array.isArray(data)) {
				if (!isCurrent) return;
				setReels([]);
				setLoading(false);
				return;
			}
			const reelList = Object.entries(data).filter(([, value]) => Boolean(value && typeof value === "object")).map(([id, raw]) => {
				const value = raw;
				return {
					id,
					authorId: typeof value.authorId === "string" ? value.authorId : "",
					authorPhone: typeof value.authorPhone === "string" ? value.authorPhone : "",
					videoUrl: typeof value.videoUrl === "string" ? value.videoUrl : "",
					caption: typeof value.caption === "string" ? value.caption : null,
					vehicleId: typeof value.vehicleId === "string" ? value.vehicleId : null,
					likesCount: Number(value.likesCount) || 0,
					viewsCount: Number(value.viewsCount) || 0,
					createdAt: typeof value.createdAt === "number" ? new Date(value.createdAt).toISOString() : typeof value.createdAt === "string" ? value.createdAt : (/* @__PURE__ */ new Date(0)).toISOString()
				};
			}).filter((reel) => Boolean(reel.id && reel.videoUrl));
			reelList.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
			const normalizeDigits = (val) => val.replace(/\D/g, "").replace(/^213/, "0");
			const profileEntries = profilesData && typeof profilesData === "object" && !Array.isArray(profilesData) ? Object.entries(profilesData).filter(([, value]) => value && typeof value === "object") : [];
			const findAuthor = (reel) => {
				const direct = profilesData && reel.authorId ? profilesData[reel.authorId] : null;
				if (direct && typeof direct === "object") {
					const p = direct;
					return {
						first_name: typeof p.first_name === "string" ? p.first_name : "",
						last_name: typeof p.last_name === "string" ? p.last_name : "",
						phone: typeof p.phone === "string" ? p.phone : reel.authorPhone
					};
				}
				const target = reel.authorPhone ? normalizeDigits(reel.authorPhone) : "";
				if (target) {
					const matched = profileEntries.find(([, raw]) => {
						const p = raw;
						return typeof p.phone === "string" && normalizeDigits(p.phone) === target;
					});
					if (matched) {
						const p = matched[1];
						return {
							first_name: typeof p.first_name === "string" ? p.first_name : "",
							last_name: typeof p.last_name === "string" ? p.last_name : "",
							phone: typeof p.phone === "string" ? p.phone : reel.authorPhone
						};
					}
				}
			};
			if (!isCurrent) return;
			setReels(reelList.map((reel) => ({
				...reel,
				author: findAuthor(reel)
			})));
			setError(false);
			setLoading(false);
		};
		if (!realtimeDb) {
			Promise.all([fetch(`${FIREBASE_DATABASE_URL}/reels.json`).then((r) => r.ok ? r.json() : null), fetch(`${FIREBASE_DATABASE_URL}/publicProfiles.json`).then((r) => r.ok ? r.json() : null).catch(() => null)]).then(([reelsJson, profilesJson]) => parseReelsAndProfiles(reelsJson, profilesJson)).catch((err) => {
				if (!isCurrent) return;
				console.error("[v0] Failed to load reels via REST", err);
				setReels([]);
				setError(true);
				setLoading(false);
			});
			return () => {
				isCurrent = false;
			};
		}
		const database = realtimeDb;
		const reelsRef = ref(database, "reels");
		const timeoutId = window.setTimeout(() => {
			if (!isCurrent) return;
			setError(true);
			setLoading(false);
		}, 12e3);
		const fail = (err) => {
			if (!isCurrent) return;
			console.error("[v0] Failed to load reels", err);
			window.clearTimeout(timeoutId);
			setReels([]);
			setError(true);
			setLoading(false);
		};
		const handleSnapshot = async (snapshot) => {
			try {
				const profilesSnap = await get(ref(database, "publicProfiles")).catch(() => null);
				if (!isCurrent) return;
				window.clearTimeout(timeoutId);
				await parseReelsAndProfiles(snapshot.val(), profilesSnap?.exists() ? profilesSnap.val() : null);
			} catch (err) {
				fail(err);
			}
		};
		onValue(reelsRef, handleSnapshot, fail);
		return () => {
			isCurrent = false;
			window.clearTimeout(timeoutId);
			off(reelsRef, "value", handleSnapshot);
		};
	}, [retryKey]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "min-h-[calc(100vh-3.5rem)] bg-black",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "max-w-md mx-auto py-3 px-3 flex items-center justify-between sticky top-14 z-30 bg-gradient-to-b from-black/95 to-transparent",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-5 w-5 text-gold" }), /* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "font-display text-xl gold-text",
						children: "Reels"
					})]
				}), user && /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					asChild: true,
					variant: "gold",
					size: "sm",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
						to: "/post-reel",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "h-4 w-4" }), " ريل"]
					})
				})]
			}),
			loading && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "text-center py-24 text-muted-foreground",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-12 w-12 mx-auto mb-3 text-gold/40 animate-pulse" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Loading reels..." })]
			}),
			!loading && error && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "text-center py-24 text-muted-foreground",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-12 w-12 mx-auto mb-3 text-gold/40" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "تعذر تحميل Reels." }),
					/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						variant: "gold",
						size: "sm",
						className: "mt-4",
						onClick: () => setRetryKey((key) => key + 1),
						children: "إعادة المحاولة"
					})
				]
			}),
			!loading && !error && reels.length === 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "text-center py-24 text-muted-foreground",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-12 w-12 mx-auto mb-3 text-gold/40" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "لا توجد Reels حاليًا." })]
			}),
			!loading && reels.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				id: "reels-scroll-container",
				className: "mx-auto h-[calc(100dvh-10.5rem)] w-full max-w-[520px] overflow-y-scroll snap-y snap-mandatory scrollbar-none overscroll-y-contain",
				children: reels.map((r, index) => /* @__PURE__ */ import_jsx_runtime.jsx(ReelCard, {
					reel: r,
					currentUserId: viewerId,
					isAdmin,
					index,
					total: reels.length,
					onRefresh: () => setRetryKey((key) => key + 1)
				}, r.id))
			})
		]
	});
}
function ReelCard({ reel, currentUserId, isAdmin, index, total, onRefresh }) {
	const videoRef = import_react.useRef(null);
	const containerRef = import_react.useRef(null);
	const [playing, setPlaying] = import_react.useState(false);
	const [videoFailed, setVideoFailed] = import_react.useState(false);
	const [liked, setLiked] = import_react.useState(false);
	const [actorId, setActorId] = import_react.useState(auth?.currentUser?.uid ?? "");
	const [likes, setLikes] = import_react.useState(Number(reel.likesCount) || 0);
	const [views, setViews] = import_react.useState(Number(reel.viewsCount) || 0);
	const viewedRef = import_react.useRef(false);
	const [showEditDialog, setShowEditDialog] = import_react.useState(false);
	const [showDeleteDialog, setShowDeleteDialog] = import_react.useState(false);
	const [showReportDialog, setShowReportDialog] = import_react.useState(false);
	const [reportReason, setReportReason] = import_react.useState("");
	const [reporting, setReporting] = import_react.useState(false);
	const [editCaption, setEditCaption] = import_react.useState(reel.caption || "");
	const [editVehicleId, setEditVehicleId] = import_react.useState(reel.vehicleId || "");
	const [saving, setSaving] = import_react.useState(false);
	const isOwner = currentUserId && (reel.authorId === currentUserId || reel.authorPhone === currentUserId);
	const canEdit = isOwner || isAdmin;
	import_react.useEffect(() => {
		const video = videoRef.current;
		const container = containerRef.current;
		if (!video || !container) return;
		const observer = new IntersectionObserver(async (entries) => {
			for (const entry of entries) if (entry.isIntersecting && entry.intersectionRatio >= .6) {
				video.play().then(() => setPlaying(true)).catch(() => {});
				if (!viewedRef.current && realtimeDb) {
					viewedRef.current = true;
					try {
						const result = await runTransaction(ref(realtimeDb, `reels/${reel.id}/viewsCount`), (current) => (Number(current) || 0) + 1);
						setViews(Number(result.snapshot.val()) || 0);
					} catch (e) {
						console.error("Failed to increment views:", e);
					}
				}
			} else {
				video.pause();
				setPlaying(false);
			}
		}, { threshold: [
			0,
			.6,
			1
		] });
		observer.observe(container);
		return () => observer.disconnect();
	}, [reel.id]);
	import_react.useEffect(() => {
		const database = realtimeDb;
		if (!database) return;
		const uid = auth?.currentUser && !auth.currentUser.isAnonymous ? auth.currentUser.uid : null;
		setActorId(uid ?? "");
		const likedRef = ref(database, `reels/${reel.id}/likedBy`);
		const handleValue = (snapshot) => {
			const users = snapshot.val();
			const likedUsers = users && typeof users === "object" ? users : {};
			setLiked(uid ? Object.prototype.hasOwnProperty.call(likedUsers, uid) : false);
			setLikes(Object.keys(likedUsers).length);
		};
		onValue(likedRef, handleValue, (error) => console.error("[v0] Reel like status read failed", error));
		return () => off(likedRef, "value", handleValue);
	}, [reel.id]);
	const togglePlay = import_react.useCallback(() => {
		const video = videoRef.current;
		if (!video) return;
		if (video.paused) video.play().then(() => setPlaying(true)).catch(() => {});
		else {
			video.pause();
			setPlaying(false);
		}
	}, []);
	const handleLike = async () => {
		const database = realtimeDb;
		if (!database || !actorId || auth?.currentUser?.uid !== actorId) {
			toast.error("يرجى تسجيل الدخول للمتابعة.");
			return;
		}
		const newLiked = !liked;
		const previousCount = likes;
		setLiked(newLiked);
		setLikes(Math.max(0, previousCount + (newLiked ? 1 : -1)));
		try {
			const likedByRef = ref(database, `reels/${reel.id}/likedBy`);
			const result = await runTransaction(likedByRef, (current) => {
				const users = current && typeof current === "object" ? { ...current } : {};
				if (newLiked) users[actorId] = true;
				else delete users[actorId];
				return users;
			});
			if (!result.committed) throw new Error("Reel like transaction was not committed");
			const count = Object.keys(result.snapshot.val() ?? {}).length;
			setLikes(count);
		} catch (error) {
			console.error("[v0] Failed to update Reel like", error);
			setLiked(!newLiked);
			setLikes(previousCount);
			toast.error("تعذر تحديث الإعجاب. تحقق من صلاحيات قاعدة البيانات.");
		}
	};
	const handleReport = async () => {
		if (!reportReason.trim()) {
			toast.error("Please describe the issue");
			return;
		}
		const database = realtimeDb;
		if (!database) {
			toast.error("Firebase is unavailable");
			return;
		}
		setReporting(true);
		try {
			const reportRef = push(ref(database, "reports"));
			await set(reportRef, {
				id: reportRef.key,
				contentType: "reel",
				contentId: reel.id,
				contentTitle: reel.caption || "Reel",
				reporterId: currentUserId || "anonymous",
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
	const handleEdit = async () => {
		const database = realtimeDb;
		if (!database) {
			toast.error("Firebase is unavailable");
			return;
		}
		setSaving(true);
		try {
			await update(ref(database, `reels/${reel.id}`), {
				caption: editCaption || null,
				vehicleId: editVehicleId || null
			});
			toast.success("تم تحديث الريل");
			setShowEditDialog(false);
			onRefresh();
		} catch (e) {
			console.error("Failed to update reel:", e);
			toast.error("فشل في تحديث الريل");
		} finally {
			setSaving(false);
		}
	};
	const handleDelete = async () => {
		const database = realtimeDb;
		if (!database) {
			toast.error("Firebase is unavailable");
			return;
		}
		setSaving(true);
		try {
			await remove(ref(database, `reels/${reel.id}`));
			toast.success("تم حذف الريل");
			setShowDeleteDialog(false);
			onRefresh();
		} catch (e) {
			console.error("Failed to delete reel:", e);
			toast.error("فشل في حذف الريل");
		} finally {
			setSaving(false);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			ref: containerRef,
			className: "h-full min-h-full w-full snap-start relative flex flex-col items-center justify-center overflow-hidden bg-black",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative h-full w-full max-w-[480px] overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10",
				onClick: togglePlay,
				children: [
					videoFailed ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex h-full w-full flex-col items-center justify-center gap-3 bg-charcoal p-6 text-center",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-10 w-10 text-gold" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-white/75",
							children: "تعذر تشغيل هذا الفيديو. جرّب الريل التالي."
						})]
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("video", {
						ref: videoRef,
						src: reel.videoUrl,
						className: "h-full w-full object-cover",
						loop: true,
						playsInline: true,
						muted: true,
						controls: false,
						preload: "metadata",
						onError: () => setVideoFailed(true)
					}),
					!playing && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "h-16 w-16 rounded-full bg-gold/20 grid place-items-center",
							children: /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "h-0 w-0 border-l-[20px] border-l-white border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent ml-1" })
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "absolute top-3 left-1/2 -translate-x-1/2 z-20 rounded-full bg-black/50 px-2.5 py-0.5 text-[11px] font-medium text-white/80 backdrop-blur-sm pointer-events-none",
						children: [
							index + 1,
							" / ",
							total
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "absolute bottom-0 left-0 right-0 p-4 pb-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2.5 mb-2",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "h-9 w-9 rounded-full gold-gradient grid place-items-center ring-2 ring-gold/40",
									children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-xs font-bold text-gold-foreground",
										children: (reel.author?.first_name || reel.authorPhone)?.[0]?.toUpperCase() || "?"
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "text-sm font-semibold text-white leading-tight",
									children: [
										reel.author?.first_name || "مستخدم",
										" ",
										reel.author?.last_name || ""
									]
								}), reel.authorPhone && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-[10px] text-white/60",
									children: reel.authorPhone
								})] }),
								reel.vehicleId && /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
									to: `/vehicle/$id`,
									params: { id: reel.vehicleId },
									onClick: (e) => e.stopPropagation(),
									className: "ms-auto rounded-full border border-gold/50 bg-gold/15 px-3 py-1 text-[11px] font-medium text-gold backdrop-blur-sm",
									children: "عرض السيارة"
								})
							]
						}), reel.caption && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm leading-relaxed text-white/90 line-clamp-2",
							dir: "auto",
							children: reel.caption
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "absolute left-3 bottom-24 flex flex-col items-center gap-4 z-10",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								onClick: (e) => {
									e.stopPropagation();
									handleLike();
								},
								className: "flex flex-col items-center gap-0.5 transition-transform active:scale-90",
								"aria-label": "Like",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `h-7 w-7 drop-shadow-lg transition-all ${liked ? "text-red-500 fill-red-500 scale-110" : "text-white"}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] text-white font-medium drop-shadow",
									children: likes
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex flex-col items-center gap-0.5",
								"aria-label": "Views",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Eye, { className: "h-6 w-6 text-white/85 drop-shadow" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] text-white/85 font-medium drop-shadow",
									children: views
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(AnalyzeWithGrandouButton, {
								listing: reel.caption || "منشور سيارة من GRAND Auto Luxe",
								className: "border-white/40 text-white"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(ShareButton, {
								title: reel.caption || "Reel من GRAND Auto Luxe",
								path: `/reels#${reel.id}`,
								className: "flex-col text-white"
							}),
							reel.vehicleId && /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
								to: `/vehicle/$id`,
								params: { id: reel.vehicleId },
								onClick: (e) => e.stopPropagation(),
								"aria-label": "Open vehicle",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(ExternalLink, { className: "h-6 w-6 text-gold hover:text-gold/80 drop-shadow" })
							}),
							!isOwner && /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								onClick: (e) => {
									e.stopPropagation();
									setShowReportDialog(true);
								},
								className: "flex flex-col items-center gap-0.5",
								"aria-label": "Report",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Flag, { className: "h-6 w-6 text-white/70 hover:text-red-500 transition-colors drop-shadow" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] text-white/70",
									children: "تبليغ"
								})]
							}),
							canEdit && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								onClick: (e) => {
									e.stopPropagation();
									setShowEditDialog(true);
								},
								className: "flex flex-col items-center gap-0.5",
								"aria-label": "Edit reel",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pencil, { className: "h-6 w-6 text-gold hover:text-gold/80 drop-shadow" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] text-gold",
									children: "تعديل"
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								onClick: (e) => {
									e.stopPropagation();
									setShowDeleteDialog(true);
								},
								className: "flex flex-col items-center gap-0.5",
								"aria-label": "Delete reel",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-6 w-6 text-red-500 hover:text-red-400 drop-shadow" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[11px] text-red-500",
									children: "حذف"
								})]
							})] })
						]
					})
				]
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx(Dialog, {
			open: showEditDialog,
			onOpenChange: setShowEditDialog,
			children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogContent, {
				className: "max-w-md bg-background border-gold/40",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(DialogHeader, { children: /* @__PURE__ */ import_jsx_runtime.jsx(DialogTitle, {
					className: "gold-text",
					children: "تعديل الريل"
				}) }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
							className: "text-xs text-muted-foreground",
							children: "ا��وصف (Caption)"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							value: editCaption,
							onChange: (e) => setEditCaption(e.target.value),
							placeholder: "أضف وصفاً...",
							className: "bg-charcoal mt-1"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
							className: "text-xs text-muted-foreground",
							children: "Vehicle ID (optional)"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							value: editVehicleId,
							onChange: (e) => setEditVehicleId(e.target.value),
							placeholder: "معرف السيارة",
							className: "bg-charcoal mt-1"
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "gold",
								onClick: handleEdit,
								disabled: saving,
								children: saving ? "جاري الحفظ..." : "حفظ التغييرات"
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "ghost",
								onClick: () => setShowEditDialog(false),
								children: "إلغاء"
							})]
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx(Dialog, {
			open: showDeleteDialog,
			onOpenChange: setShowDeleteDialog,
			children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogContent, {
				className: "max-w-sm bg-background border-gold/40",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(DialogHeader, { children: /* @__PURE__ */ import_jsx_runtime.jsx(DialogTitle, {
						className: "text-red-500",
						children: "حذف الريل"
					}) }),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-muted-foreground text-sm",
						children: "هل أنت متأكد من حذف هذا الريل؟ لا يمكن التراجع عن هذا الإجراء."
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex gap-2 mt-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							variant: "destructive",
							onClick: handleDelete,
							disabled: saving,
							children: saving ? "جاري الحذف..." : "حذف"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							variant: "ghost",
							onClick: () => setShowDeleteDialog(false),
							children: "إلغاء"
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
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Flag, { className: "h-5 w-5" }), " تبليغ عن محتوى / Report"]
					}) }),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-sm text-muted-foreground",
						children: "صف سبب التبليغ. سيقوم المسؤول بمراجعته."
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
						value: reportReason,
						onChange: (e) => setReportReason(e.target.value),
						placeholder: "e.g. inappropriate content, spam, scam...",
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
	] });
}
export { ReelsPage as component };
