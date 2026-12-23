import { s as __toESM } from "../_runtime.mjs";
import { c as Link, l as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { A as useAuth, F as Button, P as realtimeDb, s as Textarea } from "./router-DYyjCDg-.mjs";
import "../_libs/firebase.mjs";
import { r as uploadVideoToCloudinary } from "./cloudinary-DDCw24Jw.mjs";
import { c as query, f as serverTimestamp, l as ref, n as get, o as orderByChild, p as set, s as push, t as equalTo } from "../_libs/@firebase/database+[...].mjs";
import { t as Label } from "./label-CDu1e7iO.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-6nXWYaw1.mjs";
import { t as Progress } from "./progress-NQ8mEYde.mjs";
import { Tt as CircleAlert, jt as Check, lt as Film, q as Loader, u as Upload, y as Sparkles } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/post-reel-DhP2Dqm6.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PostReelPage() {
	const auth = useAuth();
	const user = auth?.user;
	const access = auth?.access ?? "locked";
	const loading = auth?.loading ?? true;
	const profile = auth?.profile;
	const navigate = useNavigate();
	const [file, setFile] = import_react.useState(null);
	const [caption, setCaption] = import_react.useState("");
	const [vehicleId, setVehicleId] = import_react.useState("");
	const [myVehicles, setMyVehicles] = import_react.useState([]);
	const [busy, setBusy] = import_react.useState(false);
	const [uploadProgress, setUploadProgress] = import_react.useState(0);
	const [preview, setPreview] = import_react.useState(null);
	const [monthlyLimitReached, setMonthlyLimitReached] = import_react.useState(false);
	const [limitCheckFailed, setLimitCheckFailed] = import_react.useState(false);
	const [checkingLimit, setCheckingLimit] = import_react.useState(true);
	const monthlyReelLimit = profile?.subscription_tier === "dealer" ? 50 : profile?.subscription_tier === "basic" || profile?.subscription_tier === "pro" ? 15 : 1;
	import_react.useEffect(() => {
		const database = realtimeDb;
		if (!user || !database) {
			setMyVehicles([]);
			return;
		}
		const load = async () => {
			try {
				const raw = (await get(ref(database, "vehicles"))).val();
				if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
					setMyVehicles([]);
					return;
				}
				const vehicles = Object.entries(raw).flatMap(([id, value]) => {
					if (!value || typeof value !== "object" || Array.isArray(value)) return [];
					const vehicle = value;
					if (vehicle.sellerId !== user.id) return [];
					return [{
						id,
						brand: typeof vehicle.brand === "string" ? vehicle.brand : "",
						model: typeof vehicle.model === "string" ? vehicle.model : "",
						year: typeof vehicle.year === "number" ? vehicle.year : 0
					}];
				});
				setMyVehicles(vehicles);
			} catch (error) {
				console.error("Error loading vehicles:", error);
				setMyVehicles([]);
			}
		};
		load();
	}, [user]);
	import_react.useEffect(() => {
		const database = realtimeDb;
		if (!user || access === "locked") {
			setCheckingLimit(false);
			return;
		}
		if (!database) {
			setLimitCheckFailed(true);
			setCheckingLimit(false);
			return;
		}
		let cancelled = false;
		const checkLimit = async () => {
			setCheckingLimit(true);
			setLimitCheckFailed(false);
			try {
				const reelsQuery = query(ref(database, "reels"), orderByChild("authorId"), equalTo(user.id));
				const snap = await get(reelsQuery);
				const currentMonth = (/* @__PURE__ */ new Date()).toISOString().slice(0, 7);
				const myReelsThisMonth = snap.exists() ? Object.values(snap.val()).filter((reel) => typeof reel.createdAt === "string" && reel.createdAt.slice(0, 7) === currentMonth) : [];
				if (!cancelled) setMonthlyLimitReached(myReelsThisMonth.length >= monthlyReelLimit);
			} catch (error) {
				if (!cancelled) {
					console.error("Failed to verify monthly Reel quota:", error);
					setLimitCheckFailed(true);
				}
			} finally {
				if (!cancelled) setCheckingLimit(false);
			}
		};
		checkLimit();
		return () => {
			cancelled = true;
		};
	}, [
		user,
		access,
		monthlyReelLimit
	]);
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
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(Loader, { className: "h-8 w-8 animate-spin mx-auto mb-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "Checking your posting limit…" })]
	});
	if (access === "locked") return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-10 w-10 text-gold mx-auto mb-3" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "font-display text-2xl mb-2",
				children: "اشتراك مطلوب"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-muted-foreground text-sm mb-4",
				children: "يجب أن يكون لديك اشتراك فعّال لنشر الريلز."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				asChild: true,
				variant: "gold",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
					to: "/plans",
					children: "إشترك الآن"
				})
			})
		]
	});
	const submit = async () => {
		const database = realtimeDb;
		if (!file || !user) {
			toast.error("اختر ملف فيديو");
			return;
		}
		if (!database) {
			toast.error("خدمة النشر غير متاحة حاليًا.");
			return;
		}
		if (file.size > 0x6400000) {
			toast.error("الحد الأقصى 100MB");
			return;
		}
		setBusy(true);
		setUploadProgress(0);
		try {
			const videoUrl = await uploadVideoToCloudinary(file, (percent) => {
				setUploadProgress(percent);
			});
			setUploadProgress(100);
			const reelRef = push(ref(database, "reels"));
			const reelId = reelRef.key;
			await set(reelRef, {
				id: reelId,
				authorId: user.id,
				authorPhone: user.phone,
				videoUrl,
				caption: caption.trim() || null,
				vehicleId: vehicleId || null,
				likesCount: 0,
				viewsCount: 0,
				status: "pending",
				createdAt: serverTimestamp()
			});
			toast.success("تم نشر الريل بنجاح ✨");
			navigate({ to: "/reels" });
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "فشل النشر");
		} finally {
			setBusy(false);
			setUploadProgress(0);
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-2xl mx-auto px-4 sm:px-6 py-10",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex items-center gap-3 mb-6",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "h-10 w-10 rounded-lg gold-gradient grid place-items-center",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-5 w-5 text-gold-foreground" })
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "font-display text-3xl gold-text",
				children: "نشر ريلز"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-xs text-muted-foreground uppercase tracking-widest",
				children: "Cloudinary Upload · Up to 100MB · MP4/MOV"
			})] })]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "premium-card rounded-xl p-6 border border-gold/20 space-y-6",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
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
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
					className: "text-xs uppercase tracking-widest text-muted-foreground",
					children: "Caption (optional)"
				}), /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
					value: caption,
					onChange: (e) => setCaption(e.target.value),
					placeholder: "Write a caption...",
					className: "mt-2 bg-charcoal min-h-[80px]"
				})] }),
				myVehicles.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
					className: "text-xs uppercase tracking-widest text-muted-foreground",
					children: "Link to Vehicle (optional)"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
					value: vehicleId,
					onValueChange: setVehicleId,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
						className: "mt-2 bg-charcoal",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, { placeholder: "Select a vehicle" })
					}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectContent, { children: myVehicles.map((v) => /* @__PURE__ */ import_jsx_runtime.jsxs(SelectItem, {
						value: v.id,
						children: [
							v.brand,
							" ",
							v.model,
							" (",
							v.year,
							")"
						]
					}, v.id)) })]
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
				monthlyLimitReached && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-xl border border-gold/40 bg-gold/10 p-4 flex items-start gap-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleAlert, { className: "h-5 w-5 text-gold shrink-0 mt-0.5" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-sm font-medium text-gold",
							children: "Monthly Reel Limit Reached"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "text-xs text-muted-foreground mt-1",
							children: [
								"وصل حسابك إلى الحد الشهري البالغ ",
								monthlyReelLimit,
								" ريلز."
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							asChild: true,
							variant: "gold-outline",
							size: "sm",
							className: "mt-2",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
								to: "/plans",
								children: "عرض الخطط"
							})
						})
					] })]
				}),
				limitCheckFailed && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					role: "alert",
					className: "rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive-foreground",
					children: "تعذر التحقق من حد النشر. أعد المحاولة بعد استعادة اتصال قاعدة البيانات."
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					variant: "gold",
					size: "lg",
					className: "w-full",
					disabled: busy || !file || monthlyLimitReached || checkingLimit || limitCheckFailed,
					onClick: submit,
					children: busy ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Loader, { className: "h-4 w-4 mr-2 animate-spin" }), "Uploading..."] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "h-4 w-4 mr-2" }), "Publish Reel"] })
				})
			]
		})]
	});
}
export { PostReelPage as component };
