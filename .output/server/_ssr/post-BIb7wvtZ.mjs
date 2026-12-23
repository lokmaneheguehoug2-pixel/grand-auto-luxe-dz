import { s as __toESM } from "../_runtime.mjs";
import { c as Link, l as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import "../_libs/firebase.mjs";
import { A as useAuth, F as Button, I as cn, P as realtimeDb, d as Popover, f as PopoverContent, o as Input, p as PopoverTrigger, s as Textarea, x as parseAlgerianInput } from "./router-DYyjCDg-.mjs";
import { n as uploadImagesToCloudinary, r as uploadVideoToCloudinary } from "./cloudinary-DDCw24Jw.mjs";
import { f as serverTimestamp, l as ref, n as get, p as set, s as push } from "../_libs/@firebase/database+[...].mjs";
import { t as Label } from "./label-CDu1e7iO.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-6nXWYaw1.mjs";
import { t as Progress } from "./progress-NQ8mEYde.mjs";
import { $ as ImagePlus, Et as ChevronsUpDown, J as LoaderCircle, Nt as Car, T as Search, jt as Check, nt as GripVertical, r as X, u as Upload } from "../_libs/lucide-react.mjs";
import { n as WILAYAS, t as BRANDS } from "./wilayas-c74E6ws_.mjs";
import { t as _e } from "../_libs/cmdk.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as PremiumPaywallModal } from "./PremiumPaywallModal-B4Vmw0S-.mjs";
// node_modules/.nitro/vite/services/ssr/assets/post-BIb7wvtZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Command = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(_e, {
	ref,
	className: cn("flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground", className),
	...props
}));
Command.displayName = _e.displayName;
var CommandInput = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
	className: "flex items-center border-b px-3",
	"cmdk-input-wrapper": "",
	children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "mr-2 h-4 w-4 shrink-0 opacity-50" }), /* @__PURE__ */ import_jsx_runtime.jsx(_e.Input, {
		ref,
		className: cn("flex h-10 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", className),
		...props
	})]
}));
CommandInput.displayName = _e.Input.displayName;
var CommandList = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(_e.List, {
	ref,
	className: cn("max-h-[300px] overflow-y-auto overflow-x-hidden", className),
	...props
}));
CommandList.displayName = _e.List.displayName;
var CommandEmpty = import_react.forwardRef((props, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(_e.Empty, {
	ref,
	className: "py-6 text-center text-sm",
	...props
}));
CommandEmpty.displayName = _e.Empty.displayName;
var CommandGroup = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(_e.Group, {
	ref,
	className: cn("overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground", className),
	...props
}));
CommandGroup.displayName = _e.Group.displayName;
var CommandSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(_e.Separator, {
	ref,
	className: cn("-mx-1 h-px bg-border", className),
	...props
}));
CommandSeparator.displayName = _e.Separator.displayName;
var CommandItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(_e.Item, {
	ref,
	className: cn("relative flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none data-[disabled=true]:pointer-events-none data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", className),
	...props
}));
CommandItem.displayName = _e.Item.displayName;
var CommandShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ import_jsx_runtime.jsx("span", {
		className: cn("ml-auto text-xs tracking-widest text-muted-foreground", className),
		...props
	});
};
CommandShortcut.displayName = "CommandShortcut";
function BrandCombobox({ value, onChange, className }) {
	const [open, setOpen] = import_react.useState(false);
	return /* @__PURE__ */ import_jsx_runtime.jsxs(Popover, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
				variant: "outline",
				role: "combobox",
				"aria-expanded": open,
				className: cn("w-full justify-between bg-charcoal border-gold/30 hover:border-gold/60 font-normal", !value && "text-muted-foreground", className),
				children: [value || "Select brand…", /* @__PURE__ */ import_jsx_runtime.jsx(ChevronsUpDown, { className: "ml-2 h-4 w-4 shrink-0 opacity-50" })]
			})
		}), /* @__PURE__ */ import_jsx_runtime.jsx(PopoverContent, {
			className: "w-[var(--radix-popover-trigger-width)] min-w-[300px] p-0 bg-charcoal border-gold/30",
			align: "start",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs(Command, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(CommandInput, {
				placeholder: "Search 200 brands…",
				className: "h-9"
			}), /* @__PURE__ */ import_jsx_runtime.jsxs(CommandList, {
				className: "max-h-[280px]",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(CommandEmpty, { children: "No brand found." }), /* @__PURE__ */ import_jsx_runtime.jsx(CommandGroup, { children: BRANDS.map((brand) => /* @__PURE__ */ import_jsx_runtime.jsxs(CommandItem, {
					value: brand,
					onSelect: () => {
						onChange(brand === value ? "" : brand);
						setOpen(false);
					},
					className: "cursor-pointer",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: cn("mr-2 h-4 w-4", value === brand ? "opacity-100 text-gold" : "opacity-0") }), brand]
				}, brand)) })]
			})] })
		})]
	});
}
var MAX_PHOTOS = 30;
function PostPage() {
	const auth = useAuth();
	const user = auth?.user;
	const access = auth?.access ?? "locked";
	const navigate = useNavigate();
	const [f, setF] = import_react.useState({
		brand: "",
		model: "",
		year: (/* @__PURE__ */ new Date()).getFullYear(),
		mileage: 0,
		engine_type: "",
		fuel_type: "Essence",
		transmission: "Manuelle",
		wilaya: "Alger",
		phone: "",
		description: "",
		condition: "Used",
		documents_status: "Clean",
		original_color: "",
		paint_condition: "Original",
		price_type: "fixed",
		fixed_price: 0,
		starting_price: 0,
		auction_hours: 24
	});
	const [photos, setPhotos] = import_react.useState([]);
	const [video, setVideo] = import_react.useState(null);
	const [busy, setBusy] = import_react.useState(false);
	const [uploadProgress, setUploadProgress] = import_react.useState({
		current: 0,
		total: 0,
		percent: 0
	});
	const [draggedIdx, setDraggedIdx] = import_react.useState(null);
	const fileInputRef = import_react.useRef(null);
	const [showPaywall, setShowPaywall] = import_react.useState(false);
	const isShowroomTier = auth?.profile?.subscription_tier === "showroom" || auth?.profile?.subscription_tier === "dealer";
	const isFreeTier = !auth?.profile || auth.profile.subscription_status === "trial" || access === "trial";
	const MONTHLY_LISTING_LIMIT = isShowroomTier ? 20 : isFreeTier ? 2 : 5;
	const [monthlyListingCount, setMonthlyListingCount] = import_react.useState(null);
	const [listingLimitLoading, setListingLimitLoading] = import_react.useState(true);
	const monthlyLimitReached = monthlyListingCount !== null && monthlyListingCount >= MONTHLY_LISTING_LIMIT;
	import_react.useEffect(() => {
		if (!user || !realtimeDb || access === "locked") {
			setListingLimitLoading(false);
			return;
		}
		const monthStart = /* @__PURE__ */ new Date();
		monthStart.setDate(1);
		monthStart.setHours(0, 0, 0, 0);
		get(ref(realtimeDb, "vehicles")).then((snap) => {
			if (snap.exists()) {
				const mineThisMonth = Object.values(snap.val()).filter((v) => v.sellerId === user.id && v.created_at && new Date(v.created_at) >= monthStart).length;
				setMonthlyListingCount(mineThisMonth);
			} else setMonthlyListingCount(0);
			setListingLimitLoading(false);
		}).catch(() => setListingLimitLoading(false));
	}, [user, access]);
	const handleFiles = import_react.useCallback((files) => {
		const arr = Array.from(files).filter((f) => f.type.startsWith("image/"));
		if (arr.length === 0) return;
		setPhotos((prev) => [...prev, ...arr].slice(0, MAX_PHOTOS));
	}, []);
	const handleDrop = import_react.useCallback((e) => {
		e.preventDefault();
		setDraggedIdx(null);
		handleFiles(e.dataTransfer.files);
	}, [handleFiles]);
	const handleReorder = import_react.useCallback((fromIdx, toIdx) => {
		setPhotos((prev) => {
			const arr = [...prev];
			const [removed] = arr.splice(fromIdx, 1);
			arr.splice(toIdx, 0, removed);
			return arr;
		});
	}, []);
	const handleDragOver = (e, idx) => {
		e.preventDefault();
		if (draggedIdx === null || draggedIdx === idx) return;
		handleReorder(draggedIdx, idx);
		setDraggedIdx(idx);
	};
	if (!user) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
			className: "font-display text-2xl mb-2",
			children: "Sign in to list a vehicle"
		}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
			asChild: true,
			variant: "gold",
			className: "mt-4",
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
				to: "/auth",
				children: "Sign in"
			})
		})]
	});
	if (access !== "active" && access !== "trial") return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
				className: "font-display text-2xl mb-2 gold-text",
				children: "Premium Required"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-sm text-muted-foreground",
				children: "يجب تفعيل اشتراكك قبل نشر إعلان جديد."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				variant: "gold",
				className: "mt-4",
				onClick: () => setShowPaywall(true),
				children: "Upgrade Now"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(PremiumPaywallModal, {
				open: showPaywall,
				onOpenChange: setShowPaywall
			})
		]
	});
	const submit = async (e) => {
		e.preventDefault();
		if (!realtimeDb) {
			toast.error("Listing service is unavailable. Please try again later.");
			return;
		}
		if (photos.length === 0) {
			toast.error("Please upload at least one photo.");
			return;
		}
		if (monthlyLimitReached) {
			toast.error(`بلغت الحد الشهري للنشر (${MONTHLY_LISTING_LIMIT} إعلانات). انتظر الشهر القادم أو رقِّ خطة الاشتراك.`);
			return;
		}
		setBusy(true);
		setUploadProgress({
			current: 0,
			total: photos.length + (video ? 1 : 0),
			percent: 0
		});
		try {
			const imageUrls = await uploadImagesToCloudinary(photos, (current, total, percent) => {
				setUploadProgress({
					current,
					total,
					percent
				});
			});
			let videoUrl = null;
			if (video) {
				setUploadProgress({
					current: photos.length,
					total: photos.length + 1,
					percent: 0
				});
				videoUrl = await uploadVideoToCloudinary(video, (percent) => {
					setUploadProgress({
						current: photos.length + 1,
						total: photos.length + 1,
						percent
					});
				});
			}
			const vehicleRef = push(ref(realtimeDb, "vehicles"));
			const vehicleId = vehicleRef.key;
			const auction_ends_at = f.price_type === "auction" ? new Date(Date.now() + f.auction_hours * 36e5).toISOString() : null;
			await set(vehicleRef, {
				id: vehicleId,
				sellerId: user.id,
				sellerPhone: user.phone,
				brand: f.brand,
				model: f.model,
				year: f.year,
				mileage: f.mileage,
				engine_type: f.engine_type || null,
				fuel_type: f.fuel_type,
				transmission: f.transmission,
				wilaya: f.wilaya,
				phone: f.phone || user.phone,
				description: f.description,
				condition: f.condition,
				documents_status: f.documents_status,
				original_color: f.original_color,
				paint_condition: f.paint_condition,
				inquiry_count: 0,
				views: 0,
				images: imageUrls,
				video_url: videoUrl,
				price_type: f.price_type,
				fixed_price: f.price_type === "fixed" ? f.fixed_price : null,
				starting_price: f.price_type === "auction" ? f.starting_price : null,
				current_highest_bid: null,
				auction_ends_at,
				status: "pending",
				created_at: serverTimestamp()
			});
			toast.success("تم استلام إعلانك · بانتظار مراجعة الإدارة");
			navigate({ to: "/my-listings" });
		} catch (err) {
			toast.error(err.message ?? "Failed to list vehicle");
		} finally {
			setBusy(false);
			setUploadProgress({
				current: 0,
				total: 0,
				percent: 0
			});
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-3xl mx-auto px-4 sm:px-6 py-10",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mb-8 flex items-center gap-3",
			children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "h-12 w-12 rounded-xl gold-gradient grid place-items-center",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Car, { className: "h-6 w-6 text-gold-foreground" })
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "font-display text-3xl",
				children: "List your vehicle"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-sm text-muted-foreground",
				children: "Images & videos uploaded to Cloudinary · Highest quality retained"
			})] })]
		}), /* @__PURE__ */ import_jsx_runtime.jsxs("form", {
			onSubmit: submit,
			className: "space-y-6",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
					title: `Photos · ${photos.length}/${MAX_PHOTOS} (Cloudinary Upload)`,
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							onDrop: handleDrop,
							onDragOver: (e) => e.preventDefault(),
							className: "border-2 border-dashed border-gold/30 rounded-xl p-6 text-center bg-charcoal/30 hover:border-gold/60 transition cursor-pointer",
							onClick: () => fileInputRef.current?.click(),
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(ImagePlus, { className: "h-10 w-10 mx-auto text-gold/60 mb-2" }),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-sm text-muted-foreground",
									children: "Drag & drop photos here, or click to browse"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "text-xs text-gold/60 mt-1",
									children: [
										"Up to ",
										MAX_PHOTOS,
										" photos · Highest quality · No compression"
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									ref: fileInputRef,
									type: "file",
									accept: "image/*",
									multiple: true,
									className: "hidden",
									onChange: (e) => handleFiles(e.target.files ?? [])
								})
							]
						}),
						photos.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "mt-4 grid grid-cols-5 sm:grid-cols-6 md:grid-cols-8 gap-2",
							children: photos.map((p, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								draggable: true,
								onDragStart: () => setDraggedIdx(i),
								onDragOver: (e) => handleDragOver(e, i),
								onDragEnd: () => setDraggedIdx(null),
								className: `relative aspect-square rounded-lg overflow-hidden border-2 transition cursor-grab ${i === 0 ? "border-gold" : draggedIdx === i ? "border-gold/60" : "border-transparent hover:border-gold/40"}`,
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("img", {
										src: URL.createObjectURL(p),
										className: "h-full w-full object-cover",
										alt: "",
										loading: "lazy"
									}),
									i === 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "absolute bottom-0 left-0 right-0 bg-gold/90 text-black text-[8px] text-center py-0.5",
										children: "Cover"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "absolute top-0.5 left-0.5 opacity-0 hover:opacity-100 transition",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(GripVertical, { className: "h-4 w-4 text-white drop-shadow" })
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: (e) => {
											e.stopPropagation();
											setPhotos(photos.filter((_, j) => j !== i));
										},
										className: "absolute top-0.5 right-0.5 h-5 w-5 rounded-full bg-black/80 grid place-items-center hover:bg-destructive transition",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-3 w-3" })
									})
								]
							}, i))
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-4",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
									className: "text-xs uppercase tracking-widest text-muted-foreground",
									children: "Video Reel (Cloudinary Upload)"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("input", {
									type: "file",
									accept: "video/*",
									className: "mt-2 block w-full text-sm",
									onChange: (e) => setVideo(e.target.files?.[0] ?? null)
								}),
								video && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "text-xs text-gold mt-1 flex items-center gap-1",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-3 w-3" }),
										video.name,
										" - Ready for Cloudinary upload"
									]
								})
							]
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
					title: "Vehicle Details",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Brand",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(BrandCombobox, {
										value: f.brand,
										onChange: (v) => setF({
											...f,
											brand: v
										})
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Model",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										className: "bg-charcoal",
										required: true,
										value: f.model,
										onChange: (e) => setF({
											...f,
											model: e.target.value
										})
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Year",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										type: "number",
										className: "bg-charcoal",
										required: true,
										value: f.year,
										onChange: (e) => setF({
											...f,
											year: Number(e.target.value)
										})
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Mileage (km)",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										type: "number",
										className: "bg-charcoal",
										required: true,
										value: f.mileage,
										onChange: (e) => setF({
											...f,
											mileage: Number(e.target.value)
										})
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Engine",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										className: "bg-charcoal",
										placeholder: "e.g. 1.6 TDI",
										value: f.engine_type,
										onChange: (e) => setF({
											...f,
											engine_type: e.target.value
										})
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Fuel Type",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: f.fuel_type,
										onValueChange: (v) => setF({
											...f,
											fuel_type: v
										}),
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
											className: "bg-charcoal",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
										}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectContent, { children: [
											"Diesel",
											"Essence",
											"GPL",
											"Hybrid",
											"Electrique"
										].map((x) => /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
											value: x,
											children: x
										}, x)) })]
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Transmission",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: f.transmission,
										onValueChange: (v) => setF({
											...f,
											transmission: v
										}),
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
											className: "bg-charcoal",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
										}), /* @__PURE__ */ import_jsx_runtime.jsxs(SelectContent, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
											value: "Manuelle",
											children: "Manuelle"
										}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
											value: "Automatique",
											children: "Automatique"
										})] })]
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Wilaya",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: f.wilaya,
										onValueChange: (v) => setF({
											...f,
											wilaya: v
										}),
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
											className: "bg-charcoal",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
										}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectContent, {
											className: "max-h-72",
											children: WILAYAS.map((w) => /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
												value: w,
												children: w
											}, w))
										})]
									})
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Condition",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: f.condition,
										onValueChange: (v) => setF({
											...f,
											condition: v
										}),
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
											className: "bg-charcoal",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
										}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectContent, { children: [
											"New",
											"Used",
											"Certified Pre-Owned"
										].map((value) => /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
											value,
											children: value
										}, value)) })]
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Documents",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: f.documents_status,
										onValueChange: (v) => setF({
											...f,
											documents_status: v
										}),
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
											className: "bg-charcoal",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
										}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectContent, { children: [
											"Clean",
											"Pending",
											"Needs Review"
										].map((value) => /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
											value,
											children: value
										}, value)) })]
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Original Color",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										className: "bg-charcoal",
										value: f.original_color,
										onChange: (e) => setF({
											...f,
											original_color: e.target.value
										}),
										placeholder: "Black"
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
									label: "Paint / Wrap",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
										value: f.paint_condition,
										onValueChange: (v) => setF({
											...f,
											paint_condition: v
										}),
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
											className: "bg-charcoal",
											children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
										}), /* @__PURE__ */ import_jsx_runtime.jsx(SelectContent, { children: [
											"Original",
											"Repainted",
											"Wrapped"
										].map((value) => /* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
											value,
											children: value
										}, value)) })]
									})
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
							label: "Phone Number",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								className: "bg-charcoal",
								required: true,
								value: f.phone,
								onChange: (e) => setF({
									...f,
									phone: e.target.value
								}),
								placeholder: user?.phone || ""
							})
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
							label: "Description",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
								className: "bg-charcoal min-h-[100px]",
								value: f.description,
								onChange: (e) => setF({
									...f,
									description: e.target.value
								}),
								placeholder: "Describe your vehicle..."
							})
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs(Section, {
					title: "Pricing",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex gap-4 items-center mb-4",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							type: "button",
							variant: f.price_type === "fixed" ? "gold" : "outline",
							size: "sm",
							onClick: () => setF({
								...f,
								price_type: "fixed"
							}),
							children: "Fixed Price"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							disabled: true,
							children: "Auction temporarily unavailable"
						})]
					}), f.price_type === "fixed" ? /* @__PURE__ */ import_jsx_runtime.jsx(Field, {
						label: "Price (DZD)",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							type: "number",
							className: "bg-charcoal",
							required: true,
							value: f.fixed_price || "",
							onChange: (e) => setF({
								...f,
								fixed_price: parseAlgerianInput(e.target.value)
							})
						})
					}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
							label: "Starting Price (DZD)",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
								type: "number",
								className: "bg-charcoal",
								required: true,
								value: f.starting_price || "",
								onChange: (e) => setF({
									...f,
									starting_price: parseAlgerianInput(e.target.value)
								})
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Field, {
							label: "Duration (hours)",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
								value: String(f.auction_hours),
								onValueChange: (v) => setF({
									...f,
									auction_hours: Number(v)
								}),
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
									className: "bg-charcoal",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, {})
								}), /* @__PURE__ */ import_jsx_runtime.jsxs(SelectContent, { children: [
									/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
										value: "24",
										children: "24 hours"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
										value: "48",
										children: "48 hours"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
										value: "72",
										children: "72 hours"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
										value: "168",
										children: "1 week"
									})
								] })]
							})
						})]
					})]
				}),
				busy && uploadProgress.total > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex justify-between text-xs",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-muted-foreground",
							children: [
								"Uploading to Cloudinary... (",
								uploadProgress.current,
								"/",
								uploadProgress.total,
								")"
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-gold",
							children: [uploadProgress.percent, "%"]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx(Progress, {
						value: uploadProgress.percent,
						className: "h-2"
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
					type: "submit",
					variant: "gold",
					size: "lg",
					className: "w-full",
					disabled: busy || photos.length === 0 || monthlyLimitReached,
					children: monthlyLimitReached ? `الحد الشهري بلوغ (${MONTHLY_LISTING_LIMIT}/${MONTHLY_LISTING_LIMIT})` : busy ? /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "h-4 w-4 mr-2 animate-spin" }), "Uploading..."] }) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Upload, { className: "h-4 w-4 mr-2" }), "Publish Listing"] })
				})
			]
		})]
	});
}
function Section({ title, children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("section", {
		className: "premium-card rounded-xl p-4 border border-gold/20 space-y-4",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
			className: "font-display text-lg",
			children: title
		}), children]
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
		className: "text-xs uppercase tracking-widest text-muted-foreground",
		children: label
	}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "mt-1",
		children
	})] });
}
export { PostPage as component };
