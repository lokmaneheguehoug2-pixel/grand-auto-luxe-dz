import { s as __toESM } from "../_runtime.mjs";
import { c as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as useAuth, F as Button, I as cn, P as realtimeDb, u as normalizeVehicleImages, v as formatDZD } from "./router-DYyjCDg-.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { Ct as Circle, H as MapPin, O as RotateCcw, Ot as ChevronRight, R as MoveVertical, j as Plus, jt as Check, p as Trash2, wt as CircleCheck, yt as CreditCard } from "../_libs/lucide-react.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import "../_libs/firebase.mjs";
import { a as onValue, i as off, l as ref, p as set, u as remove } from "../_libs/@firebase/database+[...].mjs";
import { a as DropdownMenuItemIndicator, c as DropdownMenuRadioItem$1, d as DropdownMenuSubTrigger$1, f as DropdownMenuTrigger$1, i as DropdownMenuItem$1, l as DropdownMenuSeparator$1, n as DropdownMenuCheckboxItem$1, o as DropdownMenuLabel$1, r as DropdownMenuContent$1, s as DropdownMenuPortal, t as DropdownMenu$1, u as DropdownMenuSubContent$1 } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/my-listings-C11k1DHc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var DropdownMenu = DropdownMenu$1;
var DropdownMenuTrigger = DropdownMenuTrigger$1;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenuSubTrigger$1, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ import_jsx_runtime.jsx(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = DropdownMenuSubTrigger$1.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuSubContent$1, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = DropdownMenuSubContent$1.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuPortal, { children: /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuContent$1, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = DropdownMenuContent$1.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = DropdownMenuItem$1.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, checked, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenuCheckboxItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	checked,
	...props,
	children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuItemIndicator, { children: /* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = DropdownMenuCheckboxItem$1.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenuRadioItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuItemIndicator, { children: /* @__PURE__ */ import_jsx_runtime.jsx(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = DropdownMenuRadioItem$1.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = DropdownMenuLabel$1.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = DropdownMenuSeparator$1.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ import_jsx_runtime.jsx("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
function MyListingsPage() {
	const auth = useAuth();
	const user = auth?.user;
	const loading = auth?.loading ?? true;
	const [listings, setListings] = import_react.useState([]);
	const [isLoading, setIsLoading] = import_react.useState(true);
	import_react.useEffect(() => {
		if (!user) {
			setIsLoading(false);
			return;
		}
		if (!realtimeDb) {
			setListings([]);
			setIsLoading(false);
			return;
		}
		const vehiclesRef = ref(realtimeDb, "vehicles");
		const handleSnapshot = (snapshot) => {
			const data = snapshot.val();
			if (data) {
				const myListings = Object.entries(data).map(([id, v]) => ({
					id,
					brand: v.brand,
					model: v.model,
					year: v.year,
					wilaya: v.wilaya,
					images: normalizeVehicleImages(v.images, v.photos, v.image_urls, v.image, v.image_url, v.thumbnail_url),
					price_type: v.price_type,
					fixed_price: v.fixed_price,
					starting_price: v.starting_price,
					current_highest_bid: v.current_highest_bid,
					status: v.status,
					pinned: Boolean(v.pinned) && (!v.pinEndDate || new Date(v.pinEndDate).getTime() > Date.now()),
					pinStatus: v.pinStatus,
					pinEndDate: v.pinEndDate,
					created_at: v.created_at
				})).filter((v) => {
					const vehicleData = data[v.id];
					return vehicleData.sellerId === user.uid || vehicleData.seller_id === user.uid;
				}).sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
				setListings(myListings);
			} else setListings([]);
			setIsLoading(false);
		};
		const handleError = () => {
			setListings([]);
			setIsLoading(false);
		};
		onValue(vehiclesRef, handleSnapshot, handleError);
		return () => off(vehiclesRef, "value", handleSnapshot);
	}, [user]);
	if (loading) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "py-24 text-center text-muted-foreground",
		children: "Loading…"
	});
	if (!user) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("h2", {
			className: "font-display text-2xl mb-2",
			children: "Sign in to manage your listings"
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
	const markSold = async (id) => {
		if (!realtimeDb) {
			toast.error("Database is unavailable");
			return;
		}
		try {
			await set(ref(realtimeDb, `vehicles/${id}/status`), "sold");
			toast.success("Marked as sold");
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Failed to update listing");
		}
	};
	const markActive = async (id) => {
		if (!realtimeDb) {
			toast.error("Database is unavailable");
			return;
		}
		try {
			await set(ref(realtimeDb, `vehicles/${id}/status`), "pending");
			toast.success("Listing submitted for review");
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Failed to update listing");
		}
	};
	const removeListing = async (id) => {
		if (!realtimeDb) {
			toast.error("Database is unavailable");
			return;
		}
		if (!confirm("Delete this listing permanently?")) return;
		try {
			await remove(ref(realtimeDb, `vehicles/${id}`));
			toast.success("Listing deleted");
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Failed to delete listing");
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-7xl mx-auto px-4 sm:px-6 py-10",
		children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "mb-8 flex items-center justify-between gap-3",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "text-xs uppercase tracking-[0.3em] text-gold mb-1",
				children: "Seller Dashboard"
			}), /* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "font-display text-3xl",
				children: "My Listings"
			})] }), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				asChild: true,
				variant: "gold",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
					to: "/post",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Plus, { className: "h-4 w-4" }), " New Listing"]
				})
			})]
		}), isLoading ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
			children: Array.from({ length: 6 }).map((_, i) => /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "premium-card rounded-xl aspect-[4/5] animate-pulse" }, i))
		}) : listings.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "premium-card rounded-2xl p-12 text-center text-muted-foreground",
			children: [
				"You have no listings yet.",
				" ",
				/* @__PURE__ */ import_jsx_runtime.jsx(Link, {
					to: "/post",
					className: "text-gold underline ml-1",
					children: "List your first vehicle"
				})
			]
		}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",
			children: listings.map((v) => /* @__PURE__ */ import_jsx_runtime.jsx(OwnerCard, {
				v,
				onSold: () => markSold(v.id),
				onActivate: () => markActive(v.id),
				onDelete: () => removeListing(v.id)
			}, v.id))
		})]
	});
}
function OwnerCard({ v, onSold, onActivate, onDelete }) {
	const coverUrl = normalizeVehicleImages(v)[0] || "/my-logo.png.PNG";
	const price = v.price_type === "fixed" ? v.fixed_price : v.current_highest_bid ?? v.starting_price;
	const sold = v.status === "sold";
	const pending = v.status === "pending";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "group premium-card rounded-xl overflow-hidden relative",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
				to: "/vehicle/$id",
				params: { id: v.id },
				className: "block aspect-[4/3] bg-charcoal relative overflow-hidden",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: coverUrl,
						alt: `${v.brand} ${v.model}`,
						className: "h-full w-full object-cover",
						loading: "lazy",
						onError: (event) => {
							const image = event.currentTarget;
							if (image.dataset.fallbackApplied === "true") return;
							image.dataset.fallbackApplied = "true";
							image.src = "/my-logo.png.PNG";
						}
					}),
					sold && /* @__PURE__ */ import_jsx_runtime.jsx(SoldOverlay, {}),
					v.pinned && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "absolute top-3 right-3 rounded-full border border-gold/50 bg-gold/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-gold backdrop-blur-md",
						children: "Pinned"
					}),
					pending && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "absolute top-3 left-3 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md",
						children: "Pending Review"
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "absolute top-2.5 right-2.5 z-10",
				children: /* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenu, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuTrigger, {
					asChild: true,
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
						size: "icon",
						variant: "ghost",
						className: "h-8 w-8 rounded-full bg-black/60 backdrop-blur-md hover:bg-black/80",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(MoveVertical, { className: "h-4 w-4 text-gold" })
					})
				}), /* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenuContent, {
					align: "end",
					className: "bg-card border-gold/30",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuItem, {
							asChild: true,
							children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
								to: "/edit-listing/$id",
								params: { id: v.id },
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(CreditCard, { className: "h-4 w-4 mr-2 text-gold" }), " Edit Listing"]
							})
						}),
						sold ? /* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenuItem, {
							onClick: onActivate,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "h-4 w-4 mr-2 text-gold" }), " Re-list"]
						}) : v.status === "active" ? /* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenuItem, {
							onClick: onSold,
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleCheck, { className: "h-4 w-4 mr-2 text-gold" }), " Mark as Sold"]
						}) : null,
						/* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuItem, {
							disabled: true,
							children: "تثبيت الإعلانات متوقف مؤقتًا"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx(DropdownMenuSeparator, {}),
						/* @__PURE__ */ import_jsx_runtime.jsxs(DropdownMenuItem, {
							onClick: onDelete,
							className: "text-destructive focus:text-destructive",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-4 w-4 mr-2" }), " Delete"]
						})
					]
				})] })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "p-4",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-baseline justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("h3", {
							className: "font-display text-lg truncate",
							children: [
								v.brand,
								" ",
								v.model
							]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-xs text-muted-foreground shrink-0",
							children: v.year
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mt-1 flex items-center gap-2 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { className: "h-3 w-3" }), v.wilaya]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mt-3",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "gold-text font-display text-lg font-bold leading-tight",
							children: formatDZD(price || 0)
						})
					})
				]
			})
		]
	});
}
function SoldOverlay() {
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "absolute inset-0 grid place-items-center bg-black/55 backdrop-blur-[2px] pointer-events-none",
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
export { SoldOverlay, MyListingsPage as component };
