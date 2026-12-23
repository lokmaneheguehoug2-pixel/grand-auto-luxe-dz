import { A as DialogHeader, At as X, Bt as Search, C as formatDZD, D as Dialog, Gt as MessageCircle, Ht as Plus, It as Star, Nt as TrendingDown, O as DialogContent, Pt as Trash2, St as set, Zt as Film, at as toast, cn as require_react, ct as auth, ft as get, gt as push, in as Link, it as useCompare, j as DialogTitle, l as getFirebaseStore, ln as __toESM, lt as getFirebaseActorId, mt as onValue, nn as createLucideIcon, o as Input, on as require_jsx_runtime, ot as useAuth, pt as off, rt as compareStore, st as FIREBASE_DATABASE_URL, tn as Bell, u as normalizeVehicleImages, ut as realtimeDb, vt as ref, w as formatDZDArabic, wt as Button, x as calculateDeal, yt as remove, zt as Send } from "./index-Bj2UtqPW.js";
import { n as WILAYAS, t as BRANDS } from "./wilayas-c74E6ws_.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-B1RJxbTK.js";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-8H4l8TLp.js";
import { t as MapPin } from "./map-pin-Dhi_jYku.js";
import { t as Play } from "./play-ZnEaJDjr.js";
import { t as Heart } from "./heart-CcejAIMT.js";
import { t as Eye } from "./eye-2cyaNQ_7.js";
import { t as Bookmark } from "./bookmark-DqtOS-q0.js";
import { t as Pin } from "./pin-DQ3oF8ch.js";
import { t as ChevronRight } from "./chevron-right-WFITquRI.js";
import { n as ShareButton, t as AnalyzeWithGrandouButton } from "./AnalyzeWithGrandouButton-BhPYNAUm.js";
import { a as subscribeAllVehicleComments, i as recordVehicleViewOnce, n as readVehicleFavoriteState, r as readVehicleLikeState, t as addVehicleComment } from "./vehicle-engagement-CQoxSAcb.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var ChevronLeft = createLucideIcon("chevron-left", [["path", {
	d: "m15 18-6-6 6-6",
	key: "1wnfg3"
}]]);
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Grid3x2 = createLucideIcon("grid-3x2", [
	["path", {
		d: "M15 3v18",
		key: "14nvp0"
	}],
	["path", {
		d: "M3 12h18",
		key: "1i2n21"
	}],
	["path", {
		d: "M9 3v18",
		key: "fh3hqa"
	}],
	["rect", {
		x: "3",
		y: "3",
		width: "18",
		height: "18",
		rx: "2",
		key: "h1oib"
	}]
]);
// src/components/StoriesStrip.tsx
var import_react$1 = /* @__PURE__ */ __toESM(require_react(), 1), import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TWENTY_FOUR_HOURS_MS = 864e5;
function StoriesStrip() {
	const { user, access, isAdmin } = useAuth();
	const [stories, setStories] = import_react$1.useState([]);
	const [failedVideoIds, setFailedVideoIds] = import_react$1.useState(() => /* @__PURE__ */ new Set());
	const [viewingIndex, setViewingIndex] = import_react$1.useState(null);
	import_react$1.useEffect(() => {
		const database = realtimeDb;
		if (!database) return;
		const storiesRef = ref(database, "stories");
		const handleSnapshot = async (snapshot) => {
			try {
				const data = snapshot.val();
				if (!data) {
					setStories([]);
					return;
				}
				const now = Date.now();
				const allStories = Object.entries(data).flatMap(([id, value]) => {
					if (!value || typeof value !== "object" || Array.isArray(value)) return [];
					const story = value;
					const parsedCreatedAt = typeof story.createdAt === "string" ? Date.parse(story.createdAt) : NaN;
					const createdAt = new Date(Number.isFinite(parsedCreatedAt) ? parsedCreatedAt : now).toISOString();
					if (now - Date.parse(createdAt) >= TWENTY_FOUR_HOURS_MS) return [];
					return [{
						id,
						authorId: typeof story.authorId === "string" ? story.authorId : "",
						authorPhone: typeof story.authorPhone === "string" ? story.authorPhone : "",
						videoUrl: typeof story.videoUrl === "string" ? story.videoUrl : "",
						caption: typeof story.caption === "string" ? story.caption : null,
						createdAt,
						duration: Number.isFinite(Number(story.duration)) ? Number(story.duration) : void 0,
						quotaMonth: typeof story.quotaMonth === "string" ? story.quotaMonth : null,
						vehicleId: typeof story.vehicleId === "string" ? story.vehicleId : null,
						vehicleTitle: typeof story.vehicleTitle === "string" ? story.vehicleTitle : null,
						likedBy: Array.isArray(story.likedBy) ? story.likedBy.filter((item) => typeof item === "string") : []
					}];
				}).sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)).slice(0, 20);
				const authorIds = Array.from(new Set(allStories.map((s) => s.authorId).filter(Boolean)));
				const profilePromises = authorIds.map((authorId) => get(ref(database, `publicProfiles/${authorId}`)).catch(() => null));
				const profileSnaps = await Promise.all(profilePromises);
				const profileMap = /* @__PURE__ */ new Map();
				authorIds.forEach((authorId, i) => {
					const val = profileSnaps[i]?.exists() ? profileSnaps[i]?.val() : null;
					if (val && typeof val === "object") profileMap.set(authorId, val);
				});
				const withAuthors = allStories.map((s) => {
					const p = profileMap.get(s.authorId);
					const showroomName = typeof p?.showroom_name === "string" ? p.showroom_name : "";
					const firstName = typeof p?.first_name === "string" ? p.first_name : "";
					const lastName = typeof p?.last_name === "string" ? p.last_name : "";
					const author_name = showroomName || `${firstName} ${lastName}`.trim() || "User";
					return {
						...s,
						author_name,
						author_avatar: typeof p?.avatar_url === "string" ? p.avatar_url : null,
						is_showroom: Boolean(showroomName)
					};
				});
				setStories(withAuthors);
				if (isAdmin) Object.entries(data).filter(([, s]) => {
					const raw = s && typeof s === "object" ? s.createdAt : 0;
					return now - new Date(typeof raw === "string" || typeof raw === "number" ? raw : 0).getTime() >= TWENTY_FOUR_HOURS_MS;
				}).map(([id]) => id).forEach((id) => {
					remove(ref(database, `stories/${id}`)).catch(() => {});
				});
			} catch (err) {
				console.error("StoriesStrip error:", err);
				setStories([]);
			}
		};
		const handleError = (error) => {
			console.warn("Stories read unavailable:", error.message);
			setStories([]);
		};
		onValue(storiesRef, handleSnapshot, handleError);
		return () => off(storiesRef, "value", handleSnapshot);
	}, [isAdmin]);
	const handleDeleteStory = import_react$1.useCallback(async (story) => {
		if (!realtimeDb || !story?.id) return;
		try {
			await remove(ref(realtimeDb, `stories/${story.id}`));
			setStories((prev) => prev.filter((s) => s.id !== story.id));
			setViewingIndex(null);
			if (story.quotaMonth && !story.is_showroom) try {
				const quotaRef = ref(realtimeDb, `story_quota/${story.authorPhone}/${story.quotaMonth}`);
				const snap = await get(quotaRef);
				if (snap.exists()) {
					const current = Number(snap.val()) || 0;
					if (current > 0) await set(quotaRef, current - 1);
				}
			} catch (e) {
				console.error("Failed to refund quota:", e);
			}
			toast.success("Story deleted");
		} catch (err) {
			toast.error("Failed to delete story");
		}
	}, []);
	const handleLike = import_react$1.useCallback(async (story) => {
		if (!realtimeDb || !story?.id || !user) {
			toast.error("Sign in to like stories");
			return;
		}
		try {
			const likes = story.likedBy || [];
			const isLiked = likes.includes(user.id);
			const newLikes = isLiked ? likes.filter((id) => id !== user.id) : [...likes, user.id];
			await set(ref(realtimeDb, `stories/${story.id}/likedBy`), newLikes);
			setStories((prev) => prev.map((s) => s.id === story.id ? {
				...s,
				likedBy: newLikes
			} : s));
			if (!isLiked && story.authorId && story.authorId !== user.id) {
				const notifRef = push(ref(realtimeDb, `users/${story.authorId}/notifications`));
				await set(notifRef, {
					id: notifRef.key,
					title: "New like on your story",
					body: `${user.phone} liked your story`,
					type: "story_like",
					storyId: story.id,
					createdAt: (/* @__PURE__ */ new Date()).toISOString(),
					read: false
				}).catch(() => {});
			}
		} catch (err) {
			console.error("Failed to like story:", err);
		}
	}, [user]);
	const handleReply = import_react$1.useCallback(async (_story, _text) => {
		toast.error("الرد على القصص متوقف مؤقتًا حتى تأمينه.");
	}, []);
	if (stories.length === 0 && !user) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "border-b border-border/60 bg-gradient-to-b from-charcoal/60 to-background",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 py-4",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-2 mb-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-4 w-4 text-gold" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
						className: "text-xs uppercase tracking-[0.25em] gold-text font-semibold",
						children: "GRAND Stories"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-[10px] text-muted-foreground ml-1",
						children: "24h · max 30s"
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex gap-3 overflow-x-auto pb-1 no-scrollbar",
				children: [user && access !== "locked" && /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
					to: "/post-story",
					className: "shrink-0 w-20 group",
					"aria-label": "Post a new story",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "relative h-28 w-20 rounded-xl overflow-hidden gold-border bg-charcoal grid place-items-center group-hover:brightness-110 transition",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "h-9 w-9 rounded-full gold-gradient grid place-items-center",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "h-5 w-5 text-gold-foreground" })
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "text-[10px] text-center mt-1.5 text-gold/90 truncate",
						children: "Your story"
					})]
				}), stories.map((s, i) => {
					const canDelete = user?.id === s.authorId || user?.phone === s.authorPhone || isAdmin;
					const liked = s.likedBy?.includes(user?.id || "") ?? false;
					return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "shrink-0 w-20 group cursor-pointer",
						onClick: () => setViewingIndex(i),
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative h-28 w-20 rounded-xl overflow-hidden gold-border bg-black",
							children: [
								s.videoUrl && !failedVideoIds.has(s.id) ? /* @__PURE__ */ import_jsx_runtime.jsx("video", {
									src: s.videoUrl,
									className: "h-full w-full object-cover",
									muted: true,
									playsInline: true,
									preload: "metadata",
									onError: () => setFailedVideoIds((current) => new Set(current).add(s.id)),
									onMouseEnter: (e) => e.currentTarget.play().catch(() => {}),
									onMouseLeave: (e) => {
										const v = e.currentTarget;
										v.pause();
										v.currentTime = 0;
									}
								}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "h-full w-full grid place-items-center text-gold/40",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-5 w-5" })
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "absolute bottom-1 inset-x-1 text-[9px] text-white text-center truncate font-semibold drop-shadow",
									children: s.author_name || "User"
								}),
								liked && /* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: "absolute top-1 left-1 h-3.5 w-3.5 fill-red-500 text-red-500" }),
								canDelete && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
									onClick: (e) => {
										e.stopPropagation();
										handleDeleteStory(s);
									},
									className: "absolute top-1 right-1 h-5 w-5 rounded-full bg-black/70 grid place-items-center opacity-0 group-hover:opacity-100 transition hover:bg-red-500/80",
									title: "Delete story",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-3 w-3 text-white" })
								})
							]
						})
					}, s.id);
				})]
			})]
		})
	}), viewingIndex !== null && stories[viewingIndex] && /* @__PURE__ */ import_jsx_runtime.jsx(FullScreenStoryViewer, {
		stories,
		startIndex: viewingIndex,
		user,
		isAdmin,
		onClose: () => setViewingIndex(null),
		onDelete: handleDeleteStory,
		onLike: handleLike,
		onReply: handleReply,
		onNavigate: setViewingIndex
	})] });
}
function FullScreenStoryViewer({ stories, startIndex, user, isAdmin, onClose, onDelete, onLike, onReply, onNavigate }) {
	const [index, setIndex] = import_react$1.useState(startIndex);
	const [replyText, setReplyText] = import_react$1.useState("");
	const [progress, setProgress] = import_react$1.useState(0);
	const [failedVideoId, setFailedVideoId] = import_react$1.useState(null);
	const videoRef = import_react$1.useRef(null);
	const progressTimer = import_react$1.useRef(null);
	const current = stories[index];
	const goNext = import_react$1.useCallback(() => {
		if (index < stories.length - 1) {
			setIndex(index + 1);
			setProgress(0);
			onNavigate(index + 1);
		} else onClose();
	}, [
		index,
		stories.length,
		onClose,
		onNavigate
	]);
	const goPrev = import_react$1.useCallback(() => {
		if (index > 0) {
			setIndex(index - 1);
			setProgress(0);
			onNavigate(index - 1);
		}
	}, [index, onNavigate]);
	import_react$1.useEffect(() => {
		setProgress(0);
		const duration = (current?.duration || 15) * 1e3;
		let currentProgress = 0;
		if (progressTimer.current) clearInterval(progressTimer.current);
		progressTimer.current = setInterval(() => {
			currentProgress += 100 / (duration / 100);
			if (currentProgress >= 100) {
				if (progressTimer.current) clearInterval(progressTimer.current);
				goNext();
				return;
			}
			setProgress(currentProgress);
		}, 100);
		return () => {
			if (progressTimer.current) clearInterval(progressTimer.current);
		};
	}, [
		index,
		current?.duration,
		goNext
	]);
	import_react$1.useEffect(() => {
		const handleKey = (e) => {
			if (e.key === "ArrowRight") goNext();
			else if (e.key === "ArrowLeft") goPrev();
			else if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", handleKey);
		return () => window.removeEventListener("keydown", handleKey);
	}, [
		goNext,
		goPrev,
		onClose
	]);
	if (!current) return null;
	const isOwner = user?.id === current.authorId || user?.phone === current.authorPhone;
	const canDelete = isOwner || isAdmin;
	const liked = current.likedBy?.includes(user?.id || "") ?? false;
	const likeCount = current.likedBy?.length || 0;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "fixed inset-0 z-[100] bg-black flex items-center justify-center select-none",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "absolute top-0 left-0 right-0 z-20 flex gap-1 p-3",
				children: stories.map((_, i) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex-1 h-0.5 bg-white/20 rounded-full overflow-hidden",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "h-full bg-white transition-all duration-100",
						style: { width: i < index ? "100%" : i === index ? `${progress}%` : "0%" }
					})
				}, i))
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("button", {
				onClick: onClose,
				className: "absolute top-6 right-4 z-30 h-9 w-9 rounded-full bg-black/50 grid place-items-center hover:bg-black/80 transition",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-5 w-5 text-white" })
			}),
			canDelete && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
				onClick: () => onDelete(current),
				className: "absolute top-6 right-14 z-30 h-9 w-9 rounded-full bg-black/50 grid place-items-center hover:bg-red-500/80 transition",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-4 w-4 text-white" })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("button", {
				onClick: goPrev,
				className: "absolute left-0 top-0 bottom-0 w-1/3 z-10 flex items-center justify-start pl-2 group",
				disabled: index === 0,
				children: index > 0 && /* @__PURE__ */ import_jsx_runtime.jsx(ChevronLeft, { className: "h-8 w-8 text-white/50 group-hover:text-white/90 transition opacity-0 group-hover:opacity-100" })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("button", {
				onClick: goNext,
				className: "absolute right-0 top-0 bottom-0 w-1/3 z-10 flex items-center justify-end pr-2 group",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "h-8 w-8 text-white/50 group-hover:text-white/90 transition opacity-0 group-hover:opacity-100" })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative w-full h-full flex items-center justify-center bg-black",
				children: [
					failedVideoId === current.id ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex flex-col items-center gap-3 text-gold/70",
						role: "status",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-12 w-12" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-sm",
							children: "تعذر تشغيل القصة"
						})]
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("video", {
						ref: videoRef,
						src: current.videoUrl,
						autoPlay: true,
						playsInline: true,
						className: "w-full h-full object-contain bg-black",
						onError: () => setFailedVideoId(current.id),
						onEnded: goNext,
						onClick: (e) => {
							const v = e.currentTarget;
							if (v.paused) v.play().catch(() => {});
							else v.pause();
						}
					}, current.id),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "absolute top-10 left-4 z-20 flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "h-9 w-9 rounded-full overflow-hidden gold-border bg-charcoal grid place-items-center",
							children: current.author_avatar ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
								src: current.author_avatar,
								alt: "",
								className: "h-full w-full object-cover"
							}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-sm font-bold text-gold",
								children: (current.author_name || "U").charAt(0)
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-sm font-semibold text-white flex items-center gap-1",
							children: [current.author_name || "User", current.is_showroom && /* @__PURE__ */ import_jsx_runtime.jsx("svg", {
								className: "h-4 w-4 text-gold",
								viewBox: "0 0 24 24",
								fill: "currentColor",
								children: /* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M9.5 21l-1.7-3.3L4 16l3.8-1.7L9.5 11l1.7 3.3L15 16l-3.8 1.7L9.5 21zM18 14l-1-2-1 2-2 1 2 1 1 2 1-2 2-1-2-1zM14.5 6l-1.3-2.5L12 6l-2.5 1.3L12 8.5l1.2 2.5L14.5 8.5l2.5-1.2L14.5 6z" })
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-[10px] text-white/60",
							children: new Date(current.createdAt).toLocaleString()
						})] })]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "absolute bottom-0 left-0 right-0 z-20 p-4 bg-gradient-to-t from-black/80 to-transparent",
						children: [
							current.caption && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-sm text-white/90 mb-2 max-w-2xl",
								children: current.caption
							}),
							current.vehicleTitle && current.vehicleId && /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
								to: "/vehicle/$id",
								params: { id: current.vehicleId },
								onClick: onClose,
								className: "inline-block text-xs text-gold border border-gold/30 rounded-full px-3 py-1 hover:bg-gold/10 transition",
								children: current.vehicleTitle
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-3 mt-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
									onClick: () => onLike(current),
									className: "flex items-center gap-1.5 text-sm text-white/90 hover:text-white transition",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `h-5 w-5 ${liked ? "fill-red-500 text-red-500" : ""}` }), likeCount > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: likeCount })]
								}), user && !isOwner && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex-1 flex gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										value: replyText,
										onChange: (e) => setReplyText(e.target.value),
										onKeyDown: (e) => {
											if (e.key === "Enter" && replyText.trim()) {
												onReply(current, replyText);
												setReplyText("");
											}
										},
										placeholder: "Reply to story...",
										className: "bg-white/10 border-white/20 text-white placeholder:text-white/40 text-sm h-9"
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
										variant: "gold",
										size: "icon",
										className: "h-9 w-9 shrink-0",
										disabled: !replyText.trim(),
										onClick: () => {
											onReply(current, replyText);
											setReplyText("");
										},
										children: /* @__PURE__ */ import_jsx_runtime.jsx(Send, { className: "h-4 w-4" })
									})]
								})]
							})
						]
					})
				]
			})
		]
	});
}
// src/lib/demo-state.ts
var PREFIX = "gal:demo:";
var listeners = /* @__PURE__ */ new Set();
var snapshotCache = /* @__PURE__ */ new Map();
var EMPTY_VALUES = [];
function read(key, fallback) {
	if (typeof window === "undefined") return fallback;
	try {
		const raw = window.localStorage.getItem(`${PREFIX}${key}`);
		const cached = snapshotCache.get(key);
		if (cached?.raw === raw) return cached.value;
		const value = raw == null ? fallback : JSON.parse(raw);
		snapshotCache.set(key, {
			raw,
			value
		});
		return value;
	} catch {
		snapshotCache.set(key, {
			raw: null,
			value: fallback
		});
		return fallback;
	}
}
function write(key, value) {
	if (typeof window !== "undefined") try {
		const raw = JSON.stringify(value);
		window.localStorage.setItem(`${PREFIX}${key}`, raw);
		snapshotCache.set(key, {
			raw,
			value
		});
	} catch {}
	listeners.forEach((listener) => listener());
}
function subscribe(listener) {
	listeners.add(listener);
	if (typeof window !== "undefined") window.addEventListener("storage", listener);
	return () => {
		listeners.delete(listener);
		if (typeof window !== "undefined") window.removeEventListener("storage", listener);
	};
}
function useDemoRecord(key, fallback) {
	return [import_react$1.useSyncExternalStore(subscribe, () => read(key, fallback), () => fallback), import_react$1.useCallback((next) => {
		const current = read(key, fallback);
		write(key, typeof next === "function" ? next(current) : next);
	}, [key, fallback])];
}
function useDemoSet(key) {
	const [storedValues, setValues] = useDemoRecord(key, EMPTY_VALUES);
	const values = Array.isArray(storedValues) ? storedValues.filter((value) => typeof value === "string") : EMPTY_VALUES;
	const toggle = import_react$1.useCallback((id) => {
		setValues((current) => {
			const safeCurrent = Array.isArray(current) ? current.filter((value) => typeof value === "string") : [];
			return safeCurrent.includes(id) ? safeCurrent.filter((item) => item !== id) : [...safeCurrent, id];
		});
	}, [setValues]);
	return [
		new Set(values),
		toggle,
		setValues
	];
}
var demoKeys = {
	likes: "likes",
	saved: "saved",
	views: "views",
	pinned: "pinned",
	alerts: "alerts",
	activity: "activity",
	subscription: "subscription"
};
// src/routes/index.tsx?tsr-split=component
function isValidVehicle(value) {
	return Boolean(value && typeof value === "object" && typeof value.id === "string" && value.id.length > 0);
}
function priceOf(v) {
	return v.price_type === "fixed" ? v.fixed_price ?? 0 : v.current_highest_bid ?? v.starting_price ?? 0;
}
function seededShuffle(arr, seed) {
	if (arr.length <= 1) return [...arr];
	const copy = [...arr];
	let hash = 0;
	for (let i = 0; i < seed.length; i++) hash = (hash << 5) - hash + seed.charCodeAt(i) | 0;
	for (let i = copy.length - 1; i > 0; i--) {
		hash = hash * 9301 + 49297 >>> 0;
		const j = hash % (i + 1);
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}
var VehicleRenderBoundary = class extends import_react.Component {
	state = { hasError: false };
	static getDerivedStateFromError() {
		return { hasError: true };
	}
	componentDidCatch(error) {
		console.error("[v0] Skipping corrupted vehicle card", error);
	}
	render() {
		if (this.state.hasError) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "min-h-48 rounded-xl border border-border/50 bg-charcoal/60",
			"aria-label": "Vehicle unavailable"
		});
		return this.props.children;
	}
};
var HomeErrorBoundary = class extends import_react.Component {
	state = {
		error: null,
		retryKey: 0,
		retryAttempts: 0
	};
	static getDerivedStateFromError(error) {
		return { error };
	}
	componentDidCatch(error) {
		console.error("EXACT RUNTIME ERROR:", error);
		if (this.state.retryAttempts < 2) window.setTimeout(() => {
			this.setState((state) => ({
				error: null,
				retryKey: state.retryKey + 1,
				retryAttempts: state.retryAttempts + 1
			}));
		}, 120);
	}
	render() {
		if (!this.state.error) return this.props.children(this.state.retryKey);
		return /* @__PURE__ */ import_jsx_runtime.jsx("main", {
			className: "min-h-screen bg-background px-4 py-10 text-foreground",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
				className: "mx-auto max-w-md rounded-xl border border-red-500/30 bg-charcoal p-6 text-center shadow-lg sm:p-8",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-red-400",
						children: "GRAND Auto Luxe"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
						className: "mb-3 text-2xl font-bold text-foreground",
						children: "حدث خطأ مؤقت"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mb-6 text-sm text-muted-foreground",
						children: "تعذر تحميل الصفحة. حاول مرة أخرى."
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex justify-center gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => this.setState((state) => ({
								error: null,
								retryKey: state.retryKey + 1,
								retryAttempts: 0
							})),
							className: "rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground",
							children: "إعادة المحاولة"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("a", {
							href: "/",
							className: "rounded-md border border-input px-4 py-2 text-sm font-medium",
							children: "الرئيسية"
						})]
					})
				]
			})
		});
	}
};
function Home() {
	return /* @__PURE__ */ import_jsx_runtime.jsx(HomeErrorBoundary, { children: (retryKey) => /* @__PURE__ */ import_jsx_runtime.jsx(HomeContent, {}, retryKey) });
}
function SoldOverlay() {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "absolute inset-0 grid place-items-center bg-black/55 backdrop-blur-[2px] z-10 pointer-events-none",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "rotate-[-12deg] border-2 border-gold bg-gold/20 backdrop-blur-md px-6 py-2 rounded-md gold-glow",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "font-display text-2xl gold-shine font-bold tracking-widest",
				children: "SOLD"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "text-[10px] text-gold text-center tracking-[0.3em]",
				children: "مباع"
			})]
		})
	});
}
function DealBadge({ vehicle: v, allVehicles }) {
	const safeVehicle = isValidVehicle(v) ? v : null;
	const safeVehicles = (Array.isArray(allVehicles) ? allVehicles : []).filter(isValidVehicle);
	if (!safeVehicle) return null;
	const deal = calculateDeal(priceOf(safeVehicle), safeVehicle.brand, safeVehicle.model, safeVehicle.year, safeVehicles);
	if (!deal) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `inline-flex items-center gap-0.5 text-[9px] px-1.5 py-0.5 rounded-full border ${deal.badgeClass}`,
		title: deal.tooltip,
		children: [deal.rating === "great" && /* @__PURE__ */ import_jsx_runtime.jsx(Star, { className: "h-2.5 w-2.5" }), deal.label]
	});
}
function PriceDropTag({ vehicle: v }) {
	if (!isValidVehicle(v)) return null;
	const price = priceOf(v);
	if (!(v.previous_price && v.previous_price > price)) return null;
	const savings = v.previous_price - price;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex items-center gap-1 text-[9px] text-green-400",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(TrendingDown, { className: "h-2.5 w-2.5" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("span", {
				className: "line-through text-muted-foreground",
				children: formatDZD(v.previous_price)
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["→ ", formatDZD(price)] }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
				className: "text-green-400 font-medium",
				children: ["Save ", formatDZD(savings)]
			})
		]
	});
}
function HomeContent() {
	const [filters, setFilters] = import_react.useState({
		q: "",
		brand: "all",
		fuel: "all",
		trans: "all",
		wilaya: "all",
		min: "",
		max: "",
		year: "",
		sort: "newest"
	});
	const [vehicles, setVehicles] = import_react.useState([]);
	const [loading, setLoading] = import_react.useState(true);
	const [vehiclesError, setVehiclesError] = import_react.useState(false);
	const [vehiclesRetryKey, setVehiclesRetryKey] = import_react.useState(0);
	const auth$1 = useAuth();
	const [guestId] = import_react.useState(() => {
		if (typeof window === "undefined") return "guest-preview";
		const key = "grand-auto-luxe-guest-id";
		try {
			const existing = window.localStorage.getItem(key);
			if (existing) return existing;
			const created = `guest-${crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`}`;
			window.localStorage.setItem(key, created);
			return created;
		} catch {
			return `guest-${Date.now()}-${Math.random()}`;
		}
	});
	const userId = auth$1?.user?.id ?? auth$1?.user?.phone ?? guestId;
	const [firebaseActorId, setFirebaseActorId] = import_react.useState(auth?.currentUser?.uid ?? "");
	const [likeData, setLikeData] = import_react.useState({});
	const [favorites, setFavorites] = import_react.useState({});
	const [viewData, setViewData] = import_react.useState({});
	const [viewsLoaded, setViewsLoaded] = import_react.useState(false);
	const [localPinned] = useDemoSet(demoKeys.pinned);
	const [localAlerts, toggleLocalAlert] = useDemoSet(demoKeys.alerts);
	const [commentVehicleId, setCommentVehicleId] = import_react.useState(null);
	const [commentText, setCommentText] = import_react.useState("");
	const [commentSubmitting, setCommentSubmitting] = import_react.useState(false);
	const [comments, setComments] = import_react.useState({});
	const shuffleSeed = import_react.useRef("");
	const feedSettledRef = import_react.useRef(true);
	import_react.useEffect(() => {
		feedSettledRef.current = false;
		const feedTimeoutId = window.setTimeout(() => {
			if (!feedSettledRef.current) {
				setVehicles([]);
				setVehiclesError(true);
				setLoading(false);
			}
		}, 12e3);
		const markFeedSettled = () => {
			feedSettledRef.current = true;
			window.clearTimeout(feedTimeoutId);
		};
		const handleSnapshot = (data) => {
			try {
				if (!data || typeof data !== "object") {
					setVehicles([]);
					setVehiclesError(false);
					return;
				}
				const rows = [];
				const collectRows = (value, fallbackId) => {
					if (!value || typeof value !== "object") return;
					if (Array.isArray(value)) {
						value.forEach((item, index) => collectRows(item, String(index)));
						return;
					}
					const record = value;
					if ([
						"brand",
						"model",
						"make",
						"title",
						"price",
						"fixed_price",
						"photos",
						"images",
						"image_urls",
						"image",
						"imageUrl",
						"description",
						"vehicle_title"
					].some((key) => key in record)) rows.push({
						...record,
						id: record.id ?? fallbackId
					});
					else Object.entries(record).forEach(([id, child]) => collectRows(child, id));
				};
				collectRows(data);
				const list = rows.filter((raw) => Boolean(raw && typeof raw === "object")).map((raw) => {
					const v = raw;
					const id = String(v.id);
					const images = normalizeVehicleImages(v);
					const videoUrl = typeof v.video_url === "string" && v.video_url.length > 0 ? v.video_url : null;
					return {
						id,
						title: typeof v.title === "string" && v.title.trim() ? v.title : typeof v.vehicle_title === "string" && v.vehicle_title.trim() ? v.vehicle_title : void 0,
						description: typeof v.description === "string" && v.description.trim() ? v.description : void 0,
						brand: typeof v.brand === "string" ? v.brand : typeof v.make === "string" ? v.make : "Unknown",
						model: typeof v.model === "string" ? v.model : typeof v.name === "string" ? v.name : "Vehicle",
						year: Number.isFinite(Number(v.year)) ? Number(v.year) : 0,
						mileage: Number.isFinite(Number(v.mileage)) ? Number(v.mileage) : 0,
						fuel_type: typeof v.fuel_type === "string" ? v.fuel_type : "Unknown",
						transmission: typeof v.transmission === "string" ? v.transmission : "Unknown",
						wilaya: typeof v.wilaya === "string" ? v.wilaya : "Algeria",
						phone: typeof v.phone === "string" ? v.phone : "",
						images,
						photos: v.photos,
						image_urls: v.image_urls,
						image_url: typeof v.image_url === "string" ? v.image_url : void 0,
						thumbnail_url: typeof v.thumbnail_url === "string" ? v.thumbnail_url : void 0,
						video_url: videoUrl,
						price_type: v.price_type === "auction" ? "auction" : "fixed",
						fixed_price: Number.isFinite(Number(v.fixed_price ?? v.price)) ? Number(v.fixed_price ?? v.price) : null,
						starting_price: Number.isFinite(Number(v.starting_price)) ? Number(v.starting_price) : null,
						current_highest_bid: Number.isFinite(Number(v.current_highest_bid)) ? Number(v.current_highest_bid) : null,
						auction_ends_at: typeof v.auction_ends_at === "string" ? v.auction_ends_at : null,
						status: typeof v.status === "string" ? v.status : "active",
						created_at: typeof v.created_at === "string" ? v.created_at : (/* @__PURE__ */ new Date()).toISOString(),
						previous_price: Number.isFinite(Number(v.previous_price)) ? Number(v.previous_price) : null,
						pinned: v.isPinned === true || v.pinned === true || localPinned.has(id),
						condition: typeof v.condition === "string" ? v.condition : void 0,
						documents_status: typeof v.documents_status === "string" ? v.documents_status : void 0,
						original_color: typeof v.original_color === "string" ? v.original_color : void 0,
						paint_condition: typeof v.paint_condition === "string" ? v.paint_condition : void 0,
						inquiry_count: Number(v.inquiry_count) || 0,
						views: Number(v.views) || 0,
						likes: Number(v.likes) || 0,
						comments: Number(v.comments) || 0,
						comments_count: Number(v.comments_count) || 0
					};
				}).filter((vehicle) => {
					const status = String(vehicle.status ?? "").toLowerCase();
					return !status || [
						"active",
						"sold",
						"published",
						"available",
						"approved"
					].includes(status);
				});
				setVehiclesError(false);
				setVehicles(list);
			} catch (error) {
				console.error("[v0] Failed to sanitize Firebase vehicles", error);
				setVehiclesError(true);
				setVehicles([]);
			} finally {
				markFeedSettled();
				setLoading(false);
			}
		};
		let cancelled = false;
		const loadRestVehicles = async () => {
			for (const path of [
				"vehicles",
				"listings",
				"advertisements",
				"cars"
			]) try {
				const response = await fetch(`${FIREBASE_DATABASE_URL}/${path}.json`);
				if (!response.ok) continue;
				const data = await response.json();
				if (data && typeof data === "object" && Object.keys(data).length > 0) {
					if (!cancelled) handleSnapshot(data);
					return true;
				}
			} catch (error) {
				console.warn("[v0] Firebase REST feed failed", error);
			}
			return false;
		};
		const currentActorId = auth?.currentUser?.uid ?? "";
		if (firebaseActorId !== currentActorId) setFirebaseActorId(currentActorId);
		if (!realtimeDb) {
			loadRestVehicles().then((loaded) => {
				if (!loaded && !cancelled) {
					markFeedSettled();
					setVehicles([]);
					setVehiclesError(true);
					setLoading(false);
				}
			});
			return () => {
				cancelled = true;
				window.clearTimeout(feedTimeoutId);
			};
		}
		if (auth && !auth.currentUser?.uid) {
			loadRestVehicles().then((loaded) => {
				if (!loaded && !cancelled) {
					markFeedSettled();
					setVehicles([]);
					setVehiclesError(false);
					setLoading(false);
				}
			});
			return () => {
				cancelled = true;
				window.clearTimeout(feedTimeoutId);
			};
		}
		const database = realtimeDb;
		if (!database) return;
		const vehiclePaths = [
			"vehicles",
			"listings",
			"advertisements",
			"cars"
		];
		const initializedPaths = /* @__PURE__ */ new Set();
		let hasFeedData = false;
		let primaryFeedUnavailable = false;
		const finishEmptyFeed = () => {
			if (hasFeedData || initializedPaths.size !== vehiclePaths.length) return;
			if (primaryFeedUnavailable) {
				setVehicles([]);
				setVehiclesError(true);
				setLoading(false);
				return;
			}
			handleSnapshot({});
		};
		const handles = vehiclePaths.map((path) => {
			const vehiclesRef = ref(database, path);
			const handleValue = (snapshot) => {
				const value = snapshot.val();
				initializedPaths.add(path);
				if (value && typeof value === "object" && Object.keys(value).length > 0) {
					hasFeedData = true;
					handleSnapshot(value);
				} else finishEmptyFeed();
			};
			const handleError = (error) => {
				console.warn(`[v0] Firebase ${path} unavailable`, error.message);
				if (path === "vehicles") primaryFeedUnavailable = true;
				fetch(`${FIREBASE_DATABASE_URL}/${path}.json`).then((response) => response.ok ? response.json() : null).then((value) => {
					initializedPaths.add(path);
					if (value && typeof value === "object" && Object.keys(value).length > 0) {
						hasFeedData = true;
						handleSnapshot(value);
					} else finishEmptyFeed();
				}).catch((fallbackError) => {
					console.warn("[v0] Firebase REST fallback failed", fallbackError);
					initializedPaths.add(path);
					finishEmptyFeed();
				});
			};
			onValue(vehiclesRef, handleValue, handleError);
			return () => off(vehiclesRef, "value", handleValue);
		});
		return () => {
			cancelled = true;
			window.clearTimeout(feedTimeoutId);
			handles.forEach((unsubscribe) => unsubscribe());
		};
	}, [
		vehiclesRetryKey,
		auth$1?.user?.uid,
		firebaseActorId,
		localPinned
	]);
	const loadLikes = import_react.useCallback(async () => {
		if (realtimeDb) return;
		const client = getFirebaseStore();
		if (!client) return;
		try {
			const { data, error } = await client.from("vehicle_likes").select("vehicle_id, user_id");
			if (error) throw error;
			const map = {};
			for (const row of data ?? []) {
				if (!row || typeof row.vehicle_id !== "string") continue;
				const current = map[row.vehicle_id] ?? {
					count: 0,
					liked: false
				};
				map[row.vehicle_id] = {
					count: current.count + 1,
					liked: current.liked || row.user_id === userId
				};
			}
			setLikeData(map);
		} catch (error) {
			console.warn("[v0] Likes unavailable", error);
			setLikeData({});
		}
	}, [userId]);
	const loadFavorites = import_react.useCallback(async () => {
		if (realtimeDb) return;
		const client = getFirebaseStore();
		if (!client || !userId) {
			setFavorites({});
			return;
		}
		try {
			const { data } = await client.from("vehicle_favorites").select("vehicle_id").eq("user_id", userId).throwOnError();
			if (!Array.isArray(data)) return;
			const map = {};
			for (const row of data) if (row && typeof row.vehicle_id === "string") map[row.vehicle_id] = true;
			setFavorites(map);
		} catch (error) {
			console.warn("[v0] Favorites unavailable", error);
			setFavorites({});
		}
	}, [userId]);
	const loadViews = import_react.useCallback(async () => {
		if (realtimeDb) return;
		const client = getFirebaseStore();
		if (!client) return;
		try {
			const { data } = await client.from("vehicle_views").select("vehicle_id").throwOnError();
			if (!Array.isArray(data)) return;
			const map = {};
			for (const row of data) {
				if (!row || typeof row.vehicle_id !== "string") continue;
				map[row.vehicle_id] = (map[row.vehicle_id] ?? 0) + 1;
			}
			setViewData(map);
			setViewsLoaded(true);
		} catch (error) {
			console.warn("[v0] Views unavailable", error);
			setViewData({});
		}
	}, []);
	import_react.useEffect(() => {
		if (!realtimeDb || !firebaseActorId) {
			Promise.allSettled([
				loadLikes(),
				loadFavorites(),
				loadViews()
			]);
			return;
		}
		const likesRef = ref(realtimeDb, "vehicleLikes");
		const favoritesRef = ref(realtimeDb, "vehicleFavorites");
		const viewsRef = ref(realtimeDb, "vehicle_views");
		const handleLikes = (snapshot) => {
			const raw = snapshot.val();
			const next = {};
			if (raw && typeof raw === "object") Object.entries(raw).forEach(([vehicleId, value]) => {
				const users = value && typeof value === "object" ? Object.keys(value) : [];
				next[vehicleId] = {
					count: users.length,
					liked: users.includes(firebaseActorId)
				};
			});
			setLikeData(next);
		};
		const handleFavorites = (snapshot) => {
			const raw = snapshot.val();
			const next = {};
			if (raw && typeof raw === "object") Object.entries(raw).forEach(([vehicleId, value]) => {
				if (value && typeof value === "object" && Object.prototype.hasOwnProperty.call(value, firebaseActorId)) next[vehicleId] = true;
			});
			setFavorites(next);
		};
		const handleViews = (snapshot) => {
			const raw = snapshot.val();
			const next = {};
			if (raw && typeof raw === "object") Object.values(raw).forEach((value) => {
				const vehicleId = value && typeof value === "object" ? value.vehicle_id : null;
				if (typeof vehicleId === "string") next[vehicleId] = (next[vehicleId] ?? 0) + 1;
			});
			setViewData(next);
			setViewsLoaded(true);
		};
		onValue(likesRef, handleLikes, (error) => console.error("[v0] Likes permission/read failed", error));
		onValue(favoritesRef, handleFavorites, (error) => console.error("[v0] Favorites permission/read failed", error));
		onValue(viewsRef, handleViews, (error) => console.error("[v0] Views permission/read failed", error));
		return () => {
			off(likesRef, "value", handleLikes);
			off(favoritesRef, "value", handleFavorites);
			off(viewsRef, "value", handleViews);
		};
	}, [
		firebaseActorId,
		loadLikes,
		loadFavorites,
		loadViews
	]);
	const effectiveLikeData = likeData;
	const effectiveFavorites = favorites;
	const effectiveViewData = viewData;
	const validVehicles = import_react.useMemo(() => (vehicles || []).filter((vehicle) => Boolean(vehicle && vehicle.id)), [vehicles]);
	const filtered = import_react.useMemo(() => {
		const list = validVehicles.filter((vehicle) => Boolean(vehicle?.id)).map((vehicle) => ({
			...vehicle,
			pinned: vehicle.pinned === true || localPinned.has(vehicle.id)
		})).filter((vehicle) => {
			if (!isValidVehicle(vehicle)) return false;
			const v = vehicle;
			const brand = typeof v.brand === "string" ? v.brand : "";
			const model = typeof v.model === "string" ? v.model : "";
			const fuel = typeof v.fuel_type === "string" ? v.fuel_type : "";
			const transmission = typeof v.transmission === "string" ? v.transmission : "";
			const wilaya = typeof v.wilaya === "string" ? v.wilaya : "";
			const query = typeof filters.q === "string" ? filters.q.trim().toLowerCase() : "";
			if (query && !`${v.title ?? ""} ${brand} ${model} ${v.description ?? ""}`.toLowerCase().includes(query)) return false;
			if (filters.brand !== "all" && brand !== filters.brand) return false;
			if (filters.fuel !== "all" && fuel !== filters.fuel) return false;
			if (filters.trans !== "all" && transmission !== filters.trans) return false;
			if (filters.wilaya !== "all" && wilaya !== filters.wilaya) return false;
			if (filters.year && Number.isFinite(Number(filters.year)) && v.year !== Number(filters.year)) return false;
			const price = Number.isFinite(priceOf(v)) ? priceOf(v) : 0;
			if (filters.min && price < Number(filters.min)) return false;
			if (filters.max && price > Number(filters.max)) return false;
			return true;
		});
		if (filters.sort === "price_asc") list.sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || priceOf(a) - priceOf(b));
		else if (filters.sort === "price_desc") list.sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || priceOf(b) - priceOf(a));
		else if (filters.sort === "year_desc") list.sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.year - a.year);
		else {
			const pinned = list.filter((v) => v.pinned);
			const nonPinned = list.filter((v) => !v.pinned);
			const vehicleSetKey = nonPinned.map((vehicle) => vehicle.id).sort().join(",");
			if (!shuffleSeed.current.startsWith(`${vehicleSetKey}:`)) shuffleSeed.current = `${vehicleSetKey}:${Math.random()}`;
			const shuffled = seededShuffle(nonPinned, shuffleSeed.current);
			return [...pinned, ...shuffled];
		}
		return list;
	}, [
		validVehicles,
		filters,
		localPinned
	]);
	const safeFiltered = (Array.isArray(filtered) ? filtered : []).filter(isValidVehicle);
	const popularVehicles = safeFiltered.filter((vehicle) => vehicle && vehicle.id && ((effectiveLikeData[vehicle.id]?.count ?? 0) >= 3 || (effectiveViewData[vehicle.id] ?? (viewsLoaded ? 0 : vehicle.views ?? 0)) >= 10));
	const reelsVehicles = safeFiltered.filter((vehicle) => typeof vehicle.video_url === "string" && vehicle.video_url.length > 0);
	const openComments = import_react.useCallback((item) => {
		if (!item?.id) return;
		setCommentVehicleId(item.id);
		setCommentText("");
	}, []);
	import_react.useEffect(() => {
		if (!firebaseActorId) return;
		return subscribeAllVehicleComments((next) => setComments(next), (error) => {
			console.error("[v0] Firebase comments read failed", error);
			toast.error("تعذر تحميل التعليقات من قاعدة البيانات.");
		});
	}, [firebaseActorId]);
	const submitFeedComment = import_react.useCallback(async () => {
		const text = commentText.trim();
		const actorId = auth?.currentUser?.uid;
		if (!commentVehicleId || !text || commentSubmitting) return;
		if (!realtimeDb || !actorId || actorId !== firebaseActorId) {
			toast.error("يرجى تسجيل الدخول للمتابعة.");
			return;
		}
		setCommentSubmitting(true);
		try {
			await addVehicleComment(commentVehicleId, actorId, text);
			setCommentText("");
		} catch (error) {
			console.error("[v0] Firebase comment write failed", error);
			toast.error("تعذر إرسال التعليق. تحقق من صلاحيات قاعدة البيانات ثم أعد المحاولة.");
		} finally {
			setCommentSubmitting(false);
		}
	}, [
		commentSubmitting,
		commentText,
		commentVehicleId,
		firebaseActorId
	]);
	const handleView = import_react.useCallback(async (item) => {
		if (!item?.id || !auth || !realtimeDb) return;
		if (!auth.currentUser || auth.currentUser.isAnonymous) return;
		try {
			const actorId = await getFirebaseActorId();
			if (!actorId || auth?.currentUser?.uid !== actorId) return;
			await recordVehicleViewOnce(item.id, actorId);
		} catch (error) {
			console.error("[v0] Failed to record vehicle view", error);
		}
	}, []);
	const handleLike = import_react.useCallback(async (item) => {
		if (!item?.id) return;
		const vehicleId = item.id;
		const actorId = auth?.currentUser?.uid;
		if (!realtimeDb || !actorId || actorId !== firebaseActorId) {
			toast.error("يرجى تسجيل الدخول للمتابعة.");
			return;
		}
		const current = effectiveLikeData[vehicleId] ?? {
			count: item.likes ?? 0,
			liked: false
		};
		const newLiked = !current.liked;
		setLikeData((prev) => ({
			...prev,
			[vehicleId]: {
				count: Math.max(0, current.count + (newLiked ? 1 : -1)),
				liked: newLiked
			}
		}));
		try {
			if (await getFirebaseActorId() !== actorId || auth?.currentUser?.uid !== actorId) throw new Error("Firebase authentication changed during the like request");
			const likeRef = ref(realtimeDb, `vehicleLikes/${vehicleId}/${actorId}`);
			if (newLiked) await set(likeRef, {
				user_id: actorId,
				vehicle_id: vehicleId,
				created_at: (/* @__PURE__ */ new Date()).toISOString()
			});
			else await remove(likeRef);
		} catch (error) {
			let actual = {
				count: current.count,
				liked: current.liked
			};
			try {
				actual = await readVehicleLikeState(vehicleId, actorId);
			} catch (readError) {
				console.error("[v0] Firebase like state refresh failed", readError);
			}
			setLikeData((previous) => ({
				...previous,
				[vehicleId]: actual
			}));
			console.error("[v0] Firebase like write failed", error);
			toast.error("تعذر حفظ الإعجاب. تحقق من صلاحيات قاعدة البيانات ثم أعد المحاولة.");
		}
	}, [firebaseActorId, effectiveLikeData]);
	const handleFavorite = import_react.useCallback(async (item) => {
		if (!item?.id) return;
		const vehicleId = item.id;
		const actorId = auth?.currentUser?.uid;
		if (!realtimeDb || !actorId || actorId !== firebaseActorId) {
			toast.error("يرجى تسجيل الدخول للمتابعة.");
			return;
		}
		const isFav = effectiveFavorites[vehicleId] ?? false;
		setFavorites((previous) => ({
			...previous,
			[vehicleId]: !isFav
		}));
		try {
			if (await getFirebaseActorId() !== actorId || auth?.currentUser?.uid !== actorId) throw new Error("Firebase authentication changed during the favorite request");
			const favoriteRef = ref(realtimeDb, `vehicleFavorites/${vehicleId}/${actorId}`);
			if (!isFav) await set(favoriteRef, {
				user_id: actorId,
				vehicle_id: vehicleId,
				created_at: (/* @__PURE__ */ new Date()).toISOString()
			});
			else await remove(favoriteRef);
		} catch (error) {
			let actual = isFav;
			try {
				actual = await readVehicleFavoriteState(vehicleId, actorId);
			} catch (readError) {
				console.error("[v0] Firebase favorite state refresh failed", readError);
			}
			setFavorites((previous) => ({
				...previous,
				[vehicleId]: actual
			}));
			console.error("[v0] Firebase favorite write failed", error);
			toast.error("تعذر حفظ الإعلان في المحفوظات. تحقق من صلاحيات قاعدة البيانات ثم أعد المحاولة.");
		}
	}, [firebaseActorId, effectiveFavorites]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
		/* @__PURE__ */ import_jsx_runtime.jsx(VehicleRenderBoundary, { children: /* @__PURE__ */ import_jsx_runtime.jsx(StoriesStrip, {}) }),
		/* @__PURE__ */ import_jsx_runtime.jsx("section", {
			className: "border-b border-border/60 sticky top-14 z-20 bg-background/95 backdrop-blur-sm",
			children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "max-w-7xl mx-auto px-3 sm:px-6 py-3",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex flex-wrap gap-2 sm:gap-3",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "relative flex-1 min-w-[140px] max-w-[260px]",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								placeholder: "Search brand, model...",
								className: "pl-9 bg-charcoal h-9",
								value: filters.q,
								onChange: (e) => setFilters({
									...filters,
									q: e.target.value
								})
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
							value: filters.brand,
							onValueChange: (v) => setFilters({
								...filters,
								brand: v
							}),
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
								className: "w-[120px] sm:w-[140px] bg-charcoal h-9",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, { placeholder: "Brand" })
							}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectContent, { children: BRANDS.map((b) => /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
								value: b,
								children: b
							}, b)) })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
							value: filters.wilaya,
							onValueChange: (v) => setFilters({
								...filters,
								wilaya: v
							}),
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
								className: "w-[120px] sm:w-[140px] bg-charcoal h-9",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, { placeholder: "Wilaya" })
							}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectContent, { children: WILAYAS.map((w) => /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
								value: w,
								children: w
							}, w)) })]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
							value: filters.sort,
							onValueChange: (v) => setFilters({
								...filters,
								sort: v
							}),
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
								className: "w-[100px] sm:w-[120px] bg-charcoal h-9",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, { placeholder: "Sort" })
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(SelectContent, { children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
									value: "newest",
									children: "Shuffled"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
									value: "price_asc",
									children: "Price ↑"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
									value: "price_desc",
									children: "Price ↓"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
									value: "year_desc",
									children: "Year ↓"
								})
							] })]
						})
					]
				})
			})
		}),
		/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
			className: "max-w-7xl mx-auto px-3 sm:px-6 py-4",
			children: [popularVehicles.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mb-4 rounded-xl border border-gold/20 bg-gold-soft/10 px-4 py-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-3 mb-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-[10px] uppercase tracking-[0.2em] text-gold",
						children: "Popular in Algeria"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-xs text-muted-foreground",
						children: "High-interest vehicles right now"
					})] }), /* @__PURE__ */ import_jsx_runtime.jsx(TrendingDown, { className: "h-4 w-4 text-gold rotate-180" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex gap-2 overflow-x-auto pb-1",
					children: popularVehicles.slice(0, 4).map((vehicle) => /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
						to: "/vehicle/$id",
						params: { id: vehicle.id },
						className: "shrink-0 rounded-lg bg-charcoal px-3 py-2 text-xs hover:border-gold/40 border border-transparent",
						children: [
							vehicle.brand,
							" ",
							vehicle.model
						]
					}, vehicle.id))
				})]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs(Tabs, {
				defaultValue: "grid",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs(TabsList, {
						className: "mb-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs(TabsTrigger, {
							value: "grid",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Grid3x2, { className: "h-4 w-4 mr-1" }), "Grid"]
						}), reelsVehicles.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs(TabsTrigger, {
							value: "reels",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-4 w-4 mr-1" }), "Reels"]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(TabsContent, {
						value: "grid",
						children: loading ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4",
							children: [...Array(8)].map((_, i) => /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "animate-pulse bg-charcoal rounded-xl h-48 sm:h-64" }, i))
						}) : vehiclesError ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "premium-card rounded-xl p-8 text-center",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-muted-foreground",
								children: "تعذّر الوصول إلى إعلانات السيارات الآن. حاول مرة أخرى لاحقًا."
							}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
								variant: "gold",
								size: "sm",
								className: "mt-4",
								onClick: () => {
									setVehiclesError(false);
									setLoading(true);
									setVehiclesRetryKey((key) => key + 1);
								},
								children: "إعادة المحاولة"
							})]
						}) : filtered.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-center py-16 text-muted-foreground",
							children: "لا توجد سيارات منشورة حاليًا."
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4",
							children: (Array.isArray(filtered) ? filtered : []).filter(isValidVehicle).map((v, index) => /* @__PURE__ */ import_jsx_runtime.jsx(VehicleRenderBoundary, { children: /* @__PURE__ */ import_jsx_runtime.jsx(VehicleCard, {
								vehicle: v,
								allVehicles: validVehicles,
								likeInfo: v?.id ? effectiveLikeData[v.id] ?? {
									count: v.likes ?? 0,
									liked: false
								} : void 0,
								isFavorite: v?.id ? effectiveFavorites[v.id] ?? false : false,
								viewCount: v?.id ? effectiveViewData[v.id] ?? (viewsLoaded ? 0 : v.views ?? 0) : 0,
								onLike: () => handleLike(v),
								onFavorite: () => handleFavorite(v),
								onView: () => handleView(v),
								priceAlert: v?.id ? localAlerts.has(v.id) : false,
								onPriceAlert: () => v?.id && toggleLocalAlert(v.id),
								commentCount: v?.id ? comments[v.id]?.length ?? v.comments_count ?? v.comments ?? 0 : 0,
								onComments: () => openComments(v)
							}) }, v?.id ? `car-${v.id}` : `car-index-${index}`))
						})
					}),
					reelsVehicles.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx(TabsContent, {
						value: "reels",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4",
							children: (Array.isArray(reelsVehicles) ? reelsVehicles : []).filter(isValidVehicle).map((v, index) => /* @__PURE__ */ import_jsx_runtime.jsx(VehicleRenderBoundary, { children: /* @__PURE__ */ import_jsx_runtime.jsx(VehicleReelCard, {
								vehicle: v,
								likeInfo: v?.id ? effectiveLikeData[v.id] ?? {
									count: v.likes ?? 0,
									liked: false
								} : void 0,
								isFavorite: v?.id ? effectiveFavorites[v.id] ?? false : false,
								viewCount: v?.id ? effectiveViewData[v.id] ?? (viewsLoaded ? 0 : v.views ?? 0) : 0,
								commentCount: v?.id ? comments[v.id]?.length ?? v.comments_count ?? v.comments ?? 0 : 0,
								onLike: () => handleLike(v),
								onFavorite: () => handleFavorite(v),
								onComments: () => openComments(v),
								onView: () => handleView(v)
							}) }, v?.id ? `car-${v.id}` : `car-index-${index}`))
						})
					})
				]
			})]
		}),
		/* @__PURE__ */ import_jsx_runtime.jsx(Dialog, {
			open: Boolean(commentVehicleId),
			onOpenChange: (open) => {
				if (!open) setCommentVehicleId(null);
			},
			children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogContent, {
				className: "max-w-md bg-background border-gold/40",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(DialogHeader, { children: /* @__PURE__ */ import_jsx_runtime.jsx(DialogTitle, { children: "Comments" }) }), commentVehicleId ? /* @__PURE__ */ import_jsx_runtime.jsx(CommentList, {
					comments: comments[commentVehicleId] ?? [],
					commentText,
					onChange: setCommentText,
					onSubmit: submitFeedComment,
					submitting: commentSubmitting
				}) : null]
			})
		})
	] });
}
function CommentList({ comments, commentText, onChange, onSubmit, submitting }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "max-h-64 overflow-y-auto space-y-2",
		children: comments.length > 0 ? comments.map((comment) => /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "rounded-lg bg-charcoal px-3 py-2 text-sm",
			children: comment.text
		}, comment.id)) : /* @__PURE__ */ import_jsx_runtime.jsx("p", {
			className: "text-sm text-muted-foreground",
			children: "No comments yet."
		})
	}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "flex gap-2",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
			"aria-label": "Write a comment",
			value: commentText,
			onChange: (event) => onChange(event.target.value),
			placeholder: "Write a comment",
			onKeyDown: (event) => {
				if (event.key === "Enter" && !event.nativeEvent.isComposing && event.keyCode !== 229) onSubmit();
			}
		}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
			type: "button",
			variant: "gold",
			disabled: !commentText.trim() || submitting,
			onClick: () => {
				onSubmit();
			},
			children: submitting ? "Sending…" : "Post"
		})]
	})] });
}
function VehicleCard({ vehicle: v, allVehicles, likeInfo, isFavorite, viewCount, onLike, onFavorite, onView, priceAlert, onPriceAlert, commentCount, onComments }) {
	const compare = useCompare();
	const [imageIndex, setImageIndex] = import_react.useState(0);
	if (!v?.id) return null;
	const fallbackImage = "/my-logo.png.PNG";
	const gallery = normalizeVehicleImages(v);
	const imageUrl = gallery[imageIndex] ?? gallery[0] ?? fallbackImage;
	const moveImage = (event, direction) => {
		event.preventDefault();
		event.stopPropagation();
		if (gallery.length < 2) return;
		setImageIndex((current) => (current + direction + gallery.length) % gallery.length);
	};
	const likeCount = likeInfo?.count ?? 0;
	const liked = likeInfo?.liked ?? false;
	const price = priceOf(v);
	const hasPriceDrop = v.previous_price && v.previous_price > price;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
		className: "group premium-card rounded-xl overflow-hidden border border-gold/20 relative",
		children: [
			v.status === "sold" && /* @__PURE__ */ import_jsx_runtime.jsx(SoldOverlay, {}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative aspect-[4/3] overflow-hidden bg-charcoal",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(Link, {
						to: "/vehicle/$id",
						params: { id: v.id },
						onClick: onView,
						"aria-label": `View ${v.brand} ${v.model}`,
						className: "absolute inset-0 z-0 block",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("img", {
							src: imageUrl,
							alt: `${v.brand} ${v.model} — image ${imageIndex + 1} of ${Math.max(gallery.length, 1)}`,
							className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
							loading: "lazy",
							onError: (event) => {
								if (event.currentTarget.src.endsWith(fallbackImage)) return;
								event.currentTarget.src = fallbackImage;
							}
						})
					}),
					gallery.length > 1 && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							"aria-label": "Previous image",
							onClick: (event) => moveImage(event, -1),
							className: "absolute left-2 top-1/2 z-10 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-lg text-white",
							children: "‹"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							"aria-label": "Next image",
							onClick: (event) => moveImage(event, 1),
							className: "absolute right-2 top-1/2 z-10 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-lg text-white",
							children: "›"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "absolute bottom-2 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/65 px-2 py-0.5 text-[10px] text-white",
							children: [
								imageIndex + 1,
								" / ",
								gallery.length
							]
						})
					] }),
					v.pinned && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "absolute top-2 left-2 z-10 flex items-center gap-0.5 rounded-full bg-gold px-1.5 py-0.5 text-[9px] font-bold text-gold-foreground",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Pin, { className: "h-2.5 w-2.5" }), "Pinned"]
					}),
					v.video_url && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "absolute bottom-2 right-2 z-10 rounded-full bg-black/70 p-1",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "h-3 w-3 text-gold" })
					}),
					v.price_type === "auction" && v.auction_ends_at && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "absolute top-2 left-2 z-10 rounded-full bg-red-500/90 px-2 py-0.5 text-[10px] text-white",
						children: "AUCTION"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onFavorite,
						className: "absolute top-2 right-2 z-10",
						"aria-label": "Save to watchlist",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Bookmark, { className: `h-5 w-5 ${isFavorite ? "text-gold fill-gold" : "text-white/80"} drop-shadow-lg` })
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "p-2.5 sm:p-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(Link, {
						to: "/vehicle/$id",
						params: { id: v.id },
						onClick: onView,
						className: "mb-1 block truncate text-xs font-medium sm:text-sm",
						children: v.title?.trim() || `${v.brand} ${v.model}${v.year ? ` (${v.year})` : ""}`
					}),
					v.description && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "mb-1 line-clamp-2 text-[10px] leading-relaxed text-muted-foreground sm:text-xs",
						dir: "auto",
						children: v.description
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-1.5 flex items-center gap-1.5 text-[10px] text-muted-foreground sm:text-xs",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { className: "h-3 w-3 shrink-0" }), v.wilaya]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mb-1.5",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(DealBadge, {
							vehicle: v,
							allVehicles
						})
					}),
					hasPriceDrop ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-1.5 flex items-center justify-between gap-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(PriceDropTag, { vehicle: v }), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							onClick: onPriceAlert,
							className: `inline-flex items-center gap-1 text-[9px] ${priceAlert ? "text-gold" : "text-muted-foreground"}`,
							"aria-label": "Watch price",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Bell, { className: `h-3 w-3 ${priceAlert ? "fill-gold" : ""}` }), priceAlert ? "Watching" : "Alert"]
						})]
					}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mb-1.5 flex items-baseline gap-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-sm text-gold font-display sm:text-base",
							children: formatDZD(price)
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-[9px] text-muted-foreground",
							children: formatDZDArabic(price)
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-3 flex flex-wrap items-center gap-2 border-t border-border/50 pt-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: onLike,
								className: "flex items-center gap-1 transition-transform active:scale-90",
								"aria-label": "Like",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `h-4 w-4 ${liked ? "text-red-500 fill-red-500" : "text-muted-foreground"}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[10px] text-muted-foreground",
									children: likeCount
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-1",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Eye, { className: "h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[10px] text-muted-foreground",
									children: viewCount || 0
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: onComments,
								className: "flex items-center gap-1 text-muted-foreground hover:text-gold",
								"aria-label": "Comments",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[10px]",
									children: commentCount || 0
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(AnalyzeWithGrandouButton, { listing: `${v.brand} ${v.model} ${v.year} - ${formatDZD(price)} ${v.wilaya}` }),
							/* @__PURE__ */ import_jsx_runtime.jsx(ShareButton, {
								title: `${v.brand} ${v.model} (${v.year})`,
								text: "إعلان سيارة من GRAND Auto Luxe",
								path: `/vehicle/${v.id}`
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => {
									if (compare.includes(v.id) || compareStore.canAdd()) compareStore.toggle(v.id);
								},
								className: `ml-auto flex size-5 items-center justify-center rounded-md border transition ${compare.includes(v.id) ? "bg-gold border-gold" : compareStore.canAdd() ? "border-gold/40 hover:border-gold" : "border-muted/30 opacity-40 cursor-not-allowed"}`,
								title: compare.includes(v.id) ? "Remove from compare" : compareStore.canAdd() ? "Add to compare" : "Compare is full (4/4)",
								children: compare.includes(v.id) && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-black text-[8px] font-bold",
									children: "✓"
								})
							})
						]
					})
				]
			})
		]
	});
}
function VehicleReelCard({ vehicle: v, likeInfo, isFavorite, viewCount, commentCount, onLike, onFavorite, onComments, onView }) {
	const [videoFailed, setVideoFailed] = import_react.useState(false);
	const [showPhotos, setShowPhotos] = import_react.useState(false);
	const [imageIndex, setImageIndex] = import_react.useState(0);
	if (!v?.id) return null;
	const likeCount = likeInfo?.count ?? 0;
	const liked = likeInfo?.liked ?? false;
	const price = priceOf(v);
	const videoUrl = typeof v.video_url === "string" && v.video_url.length > 0 ? v.video_url : null;
	const gallery = normalizeVehicleImages(v);
	const fallbackImage = "/my-logo.png.PNG";
	const imageUrl = gallery[imageIndex] ?? gallery[0] ?? fallbackImage;
	const showingVideo = Boolean(videoUrl && !videoFailed && !showPhotos);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("article", {
		className: "group relative aspect-[9/16] overflow-hidden rounded-xl border border-gold/20 bg-charcoal",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
				to: "/vehicle/$id",
				params: { id: v.id },
				onClick: onView,
				"aria-label": `View ${v.brand} ${v.model}`,
				className: "absolute inset-0 z-0 block",
				children: [showingVideo ? /* @__PURE__ */ import_jsx_runtime.jsx("video", {
					src: videoUrl ?? void 0,
					poster: gallery[0] ?? fallbackImage,
					className: "h-full w-full object-cover",
					muted: true,
					loop: true,
					playsInline: true,
					preload: "metadata",
					onError: () => setVideoFailed(true),
					onMouseOver: (event) => {
						event.currentTarget.play().catch(() => void 0);
					},
					onMouseOut: (event) => event.currentTarget.pause()
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("img", {
					src: imageUrl,
					alt: `${v.brand} ${v.model} — image ${imageIndex + 1} of ${Math.max(gallery.length, 1)}`,
					className: "h-full w-full object-cover",
					loading: "lazy",
					onError: (event) => {
						const image = event.currentTarget;
						if (image.dataset.fallbackApplied === "true") return;
						image.dataset.fallbackApplied = "true";
						image.src = fallbackImage;
					}
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/15" })]
			}),
			videoUrl && gallery.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("button", {
				type: "button",
				onClick: () => setShowPhotos((showing) => !showing),
				className: "absolute right-3 top-3 z-10 rounded-full bg-black/70 px-2.5 py-1 text-[10px] text-white",
				"aria-label": showPhotos ? "Return to video" : "Show car photos",
				children: showPhotos ? "Video" : `Photos ${gallery.length}`
			}),
			!showingVideo && gallery.length > 1 && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					"aria-label": "Previous image",
					onClick: () => setImageIndex((current) => (current - 1 + gallery.length) % gallery.length),
					className: "absolute left-2 top-1/2 z-10 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-lg text-white",
					children: "‹"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					"aria-label": "Next image",
					onClick: () => setImageIndex((current) => (current + 1) % gallery.length),
					className: "absolute right-2 top-1/2 z-10 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-lg text-white",
					children: "›"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "absolute left-1/2 top-3 z-10 -translate-x-1/2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] text-white",
					children: [
						imageIndex + 1,
						" / ",
						gallery.length
					]
				})
			] }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "pointer-events-none absolute bottom-[4.25rem] left-0 right-0 p-3 text-white",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mb-1 font-display text-base sm:text-lg",
						children: v.title?.trim() || `${v.brand} ${v.model}`
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-[10px] text-white/70 sm:text-xs",
						children: [
							v.year,
							" · ",
							v.wilaya
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-1 flex items-baseline gap-1.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-sm text-gold font-display sm:text-base",
							children: formatDZD(price)
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-[9px] text-white/60",
							children: formatDZDArabic(price)
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center gap-3 border-t border-white/20 pt-2 text-white/80",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onLike,
						className: "flex items-center gap-1",
						"aria-label": "Like",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `h-4 w-4 ${liked ? "fill-red-500 text-red-500" : "text-white/80"}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-[10px]",
							children: likeCount
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onFavorite,
						className: "flex items-center gap-1",
						"aria-label": "Save to watchlist",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Bookmark, { className: `h-4 w-4 ${isFavorite ? "fill-gold text-gold" : "text-white/80"}` })
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onComments,
						className: "flex items-center gap-1",
						"aria-label": "Comments",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-[10px]",
							children: commentCount
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-1",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Eye, { className: "h-4 w-4" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-[10px]",
							children: viewCount
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(ShareButton, {
						title: `${v.brand} ${v.model}`,
						text: "شاهد هذا الريل على GRAND Auto Luxe",
						path: `/vehicle/${v.id}`,
						className: "text-white/80"
					})
				]
			}),
			v.status === "sold" && /* @__PURE__ */ import_jsx_runtime.jsx(SoldOverlay, {})
		]
	});
}
export { Home as component };
