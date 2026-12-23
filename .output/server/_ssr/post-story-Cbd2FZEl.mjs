import { s as __toESM } from "../_runtime.mjs";
import { c as Link, l as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { A as useAuth, F as Button, P as realtimeDb } from "./router-DYyjCDg-.mjs";
import "../_libs/firebase.mjs";
import { r as uploadVideoToCloudinary } from "./cloudinary-DDCw24Jw.mjs";
import { l as ref, n as get, p as set, s as push } from "../_libs/@firebase/database+[...].mjs";
import { t as Progress } from "./progress-NQ8mEYde.mjs";
import { St as Clock, Tt as CircleAlert, j as Plus, jt as Check, q as Loader, u as Upload, y as Sparkles } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/post-story-Cbd2FZEl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SHOWROOM_DAILY_LIMIT = 5;
var NORMAL_WEEKLY_LIMIT = 5;
var TWENTY_FOUR_HOURS_MS = 864e5;
var SEVEN_DAYS_MS = 6048e5;
var THIRTY_SECONDS = 30;
function getVideoDuration(file) {
	return new Promise((resolve, reject) => {
		const video = document.createElement("video");
		video.preload = "metadata";
		const url = URL.createObjectURL(file);
		video.onloadedmetadata = () => {
			URL.revokeObjectURL(url);
			resolve(video.duration);
		};
		video.onerror = () => {
			URL.revokeObjectURL(url);
			reject(/* @__PURE__ */ new Error("Failed to read video metadata"));
		};
		video.src = url;
	});
}
function PostStoryPage() {
	const auth = useAuth();
	const user = auth?.user;
	const access = auth?.access ?? "locked";
	const loading = auth?.loading ?? true;
	const profile = auth?.profile;
	const navigate = useNavigate();
	const [file, setFile] = import_react.useState(null);
	const [caption, setCaption] = import_react.useState("");
	const [busy, setBusy] = import_react.useState(false);
	const [uploadProgress, setUploadProgress] = import_react.useState(0);
	const [preview, setPreview] = import_react.useState(null);
	const [limitReached, setLimitReached] = import_react.useState(false);
	const [limitInfo, setLimitInfo] = import_react.useState(null);
	const [checkingLimit, setCheckingLimit] = import_react.useState(true);
	const isShowroom = profile?.subscription_tier === "showroom" || profile?.subscription_tier === "dealer";
	import_react.useEffect(() => {
		if (!user || !realtimeDb) {
			setCheckingLimit(false);
			return;
		}
		const checkLimit = async () => {
			try {
				const snap = await get(ref(realtimeDb, "stories"));
				const now = Date.now();
				let myStories = [];
				if (snap.exists()) myStories = Object.values(snap.val()).filter((s) => s.authorId === user.id);
				if (isShowroom) {
					const todayStart = /* @__PURE__ */ new Date();
					todayStart.setHours(0, 0, 0, 0);
					const todayCount = myStories.filter((s) => new Date(s.createdAt).getTime() >= todayStart.getTime()).length;
					setLimitInfo({
						used: todayCount,
						max: SHOWROOM_DAILY_LIMIT,
						period: "today"
					});
					if (todayCount >= SHOWROOM_DAILY_LIMIT) setLimitReached(true);
				} else {
					const weekAgo = now - SEVEN_DAYS_MS;
					const weekCount = myStories.filter((s) => new Date(s.createdAt).getTime() >= weekAgo).length;
					setLimitInfo({
						used: weekCount,
						max: NORMAL_WEEKLY_LIMIT,
						period: "this week"
					});
					if (weekCount >= NORMAL_WEEKLY_LIMIT) setLimitReached(true);
				}
			} catch (e) {
				console.error("Error checking story limit:", e);
			} finally {
				setCheckingLimit(false);
			}
		};
		checkLimit();
	}, [user, isShowroom]);
	import_react.useEffect(() => {
		if (!file) {
			setPreview(null);
			return;
		}
		const u = URL.createObjectURL(file);
		setPreview(u);
		return () => URL.revokeObjectURL(u);
	}, [file]);
	if (loading) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "py-24 text-center text-muted-foreground",
		children: "Loading..."
	});
	if (!user) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
			className: "font-display text-2xl mb-3",
			children: "Sign in required"
		}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
			asChild: true,
			variant: "gold",
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
				to: "/auth",
				children: "Sign in"
			})
		})]
	});
	if (checkingLimit) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center text-muted-foreground",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Loader, { className: "h-8 w-8 animate-spin mx-auto mb-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Checking your story limit..." })]
	});
	if (access === "locked") return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-10 w-10 text-gold mx-auto mb-3" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "font-display text-2xl mb-2",
				children: "Subscription required"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-muted-foreground text-sm mb-4",
				children: "You need an active subscription to post stories."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				asChild: true,
				variant: "gold",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
					to: "/plans",
					children: "Subscribe now"
				})
			})
		]
	});
	const submit = async () => {
		if (!file || !user || !realtimeDb) {
			toast.error("Please select a video file");
			return;
		}
		if (file.size > 52428800) {
			toast.error("Maximum 50MB for stories");
			return;
		}
		if (limitReached) {
			toast.error(`Story limit reached (${limitInfo?.used}/${limitInfo?.max} ${limitInfo?.period})`);
			return;
		}
		setBusy(true);
		setUploadProgress(0);
		try {
			let duration;
			try {
				duration = await getVideoDuration(file);
			} catch {
				toast.error("Could not read video file. Please try a different format.");
				setBusy(false);
				return;
			}
			if (duration > THIRTY_SECONDS) {
				toast.error(`Video is ${Math.round(duration)}s long. Stories must be under 30 seconds.`);
				setBusy(false);
				return;
			}
			const videoUrl = await uploadVideoToCloudinary(file, (percent) => {
				setUploadProgress(percent);
			});
			setUploadProgress(100);
			const now = /* @__PURE__ */ new Date();
			const storyRef = push(ref(realtimeDb, "stories"));
			const storyId = storyRef.key;
			const quotaMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
			await set(storyRef, {
				id: storyId,
				authorId: user.id,
				authorPhone: user.phone,
				videoUrl,
				caption: caption.trim() || null,
				createdAt: now.toISOString(),
				expiresAt: new Date(now.getTime() + TWENTY_FOUR_HOURS_MS).toISOString(),
				duration: Math.round(duration),
				quotaMonth: isShowroom ? null : quotaMonth
			});
			if (!isShowroom) try {
				const quotaRef = ref(realtimeDb, `story_quota/${user.phone}/${quotaMonth}`);
				const quotaSnap = await get(quotaRef);
				const currentCount = Number(quotaSnap.val()) || 0;
				await set(quotaRef, currentCount + 1);
			} catch (e) {
				console.error("Failed to update quota:", e);
			}
			toast.success("Story posted! It will expire in 24 hours.");
			navigate({ to: "/" });
		} catch (e) {
			toast.error(e.message ?? "Failed to post story");
		} finally {
			setBusy(false);
			setUploadProgress(0);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-2xl mx-auto px-4 sm:px-6 py-10",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-3 mb-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "h-10 w-10 rounded-lg gold-gradient grid place-items-center",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "h-5 w-5 text-gold-foreground" })
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "font-display text-3xl gold-text",
					children: "Post a Story"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs text-muted-foreground uppercase tracking-widest",
					children: "24-hour story · Cloudinary · Up to 50MB"
				})] })]
			}),
			limitInfo && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mb-4 flex items-center gap-2 text-sm",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "h-4 w-4 text-gold" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "text-muted-foreground",
					children: [
						isShowroom ? "Showroom" : "Standard",
						" plan:",
						" ",
						/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: limitReached ? "text-destructive font-medium" : "text-gold font-medium",
							children: [
								limitInfo.used,
								"/",
								limitInfo.max,
								" stories ",
								limitInfo.period
							]
						})
					]
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "premium-card rounded-xl p-6 border border-gold/20 space-y-6",
				children: limitReached ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-xl border border-gold/40 bg-gold/10 p-6 flex items-start gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "h-6 w-6 text-gold shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-sm font-medium text-gold",
							children: "Story Limit Reached"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-xs text-muted-foreground mt-1",
							children: [
								"You've used ",
								limitInfo?.used,
								"/",
								limitInfo?.max,
								" stories ",
								limitInfo?.period,
								".",
								isShowroom ? " Your Showroom plan allows 5 stories per day. Come back tomorrow!" : " Your plan allows 5 stories per week. Upgrade to Showroom for 5 stories per day."
							]
						}),
						!isShowroom && /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							asChild: true,
							variant: "gold-outline",
							size: "sm",
							className: "mt-3",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
								to: "/plans",
								children: "Upgrade to Showroom"
							})
						})
					] })]
				}) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						className: "text-xs uppercase tracking-widest text-muted-foreground",
						children: "Video File"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
							type: "file",
							accept: "video/*",
							onChange: (e) => setFile(e.target.files?.[0] ?? null),
							className: "block w-full text-sm"
						}), file && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-2 flex items-center gap-2 text-sm",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-4 w-4 text-green-400" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-white/80",
									children: file.name
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-white/40",
									children: [
										"(",
										(file.size / 1024 / 1024).toFixed(1),
										"MB)"
									]
								})
							]
						})]
					})] }),
					preview && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "rounded-xl overflow-hidden border border-gold/20",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("video", {
							src: preview,
							controls: true,
							className: "w-full max-h-[400px] object-contain bg-black"
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
						className: "text-xs uppercase tracking-widest text-muted-foreground",
						children: "Caption (optional)"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("input", {
						value: caption,
						onChange: (e) => setCaption(e.target.value),
						placeholder: "Write a caption...",
						className: "mt-2 w-full rounded-md border border-border bg-charcoal px-3 py-2 text-sm"
					})] }),
					busy && uploadProgress > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex justify-between text-xs",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-muted-foreground",
								children: "Uploading to Cloudinary..."
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-gold",
								children: [uploadProgress, "%"]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Progress, {
							value: uploadProgress,
							className: "h-2"
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						variant: "gold",
						size: "lg",
						className: "w-full",
						disabled: busy || !file,
						onClick: submit,
						children: busy ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Loader, { className: "h-4 w-4 mr-2 animate-spin" }), " Uploading..."] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "h-4 w-4 mr-2" }), " Post Story"] })
					})
				] })
			})
		]
	});
}
export { PostStoryPage as component };
