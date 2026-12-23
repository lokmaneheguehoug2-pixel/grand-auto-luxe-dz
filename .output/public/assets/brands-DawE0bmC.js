import { Bt as Search, C as formatDZD, It as Star, Lt as Sparkles, Nt as TrendingDown, T as millionCentimesToDZD, at as toast, cn as require_react, in as Link, l as getFirebaseStore, ln as __toESM, mt as onValue, nn as createLucideIcon, o as Input, on as require_jsx_runtime, ot as useAuth, pt as off, st as FIREBASE_DATABASE_URL, ut as realtimeDb, vt as ref, w as formatDZDArabic, wt as Button, x as calculateDeal } from "./index-Bj2UtqPW.js";
import { n as WILAYAS, t as BRANDS } from "./wilayas-c74E6ws_.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-B1RJxbTK.js";
import { i as TabsTrigger, r as TabsList, t as Tabs } from "./tabs-8H4l8TLp.js";
import { t as MapPin } from "./map-pin-Dhi_jYku.js";
import { t as Car } from "./car-B7NYyo03.js";
import { t as Heart } from "./heart-CcejAIMT.js";
import { t as Eye } from "./eye-2cyaNQ_7.js";
import { t as Play } from "./play-ZnEaJDjr.js";
import { t as dataOperationSucceeded } from "./listing-interactions-gbWLCqy3.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Store = createLucideIcon("store", [
	["path", {
		d: "M15 21v-5a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v5",
		key: "slp6dd"
	}],
	["path", {
		d: "M17.774 10.31a1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.451 0 1.12 1.12 0 0 0-1.548 0 2.5 2.5 0 0 1-3.452 0 1.12 1.12 0 0 0-1.549 0 2.5 2.5 0 0 1-3.77-3.248l2.889-4.184A2 2 0 0 1 7 2h10a2 2 0 0 1 1.653.873l2.895 4.192a2.5 2.5 0 0 1-3.774 3.244",
		key: "o0xfot"
	}],
	["path", {
		d: "M4 10.95V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8.05",
		key: "wn3emo"
	}]
]);
// src/routes/brands.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function seededShuffle(arr, seed) {
	if (arr.length <= 1) return [...arr];
	const copy = [...arr];
	let hash = 0;
	for (let i = 0; i < seed.length; i++) hash = (hash << 5) - hash + seed.charCodeAt(i) | 0;
	for (let i = copy.length - 1; i > 0; i--) {
		hash = (hash * 9301 + 49297) % 233280;
		const j = Math.floor(hash / 233280 * (i + 1));
		[copy[i], copy[j]] = [copy[j], copy[i]];
	}
	return copy;
}
var BUDGET_PRESETS = [
	{
		label: "Under 200M",
		labelAr: "أقل من 200 مليون",
		min: 0,
		max: 200
	},
	{
		label: "200M - 400M",
		labelAr: "200 - 400 مليون",
		min: 200,
		max: 400
	},
	{
		label: "400M+",
		labelAr: "أكثر من 400 مليون",
		min: 400,
		max: 1e4
	}
];
function priceOf(v) {
	return v.price_type === "fixed" ? v.fixed_price ?? 0 : v.current_highest_bid ?? v.starting_price ?? 0;
}
function DiscoveryHub() {
	const [searchTab, setSearchTab] = import_react.useState("vehicles");
	const [query, setQuery] = import_react.useState("");
	const [wilaya, setWilaya] = import_react.useState("all");
	const [vehicles, setVehicles] = import_react.useState([]);
	const [showrooms, setShowrooms] = import_react.useState([]);
	const [loading, setLoading] = import_react.useState(true);
	const [vehiclesError, setVehiclesError] = import_react.useState(false);
	const [retryKey, setRetryKey] = import_react.useState(0);
	const [budgetMin, setBudgetMin] = import_react.useState(0);
	const [budgetMax, setBudgetMax] = import_react.useState(1e4);
	const [activePreset, setActivePreset] = import_react.useState(null);
	const [favorites, setFavorites] = import_react.useState({});
	const [likeData, setLikeData] = import_react.useState({});
	const [viewData, setViewData] = import_react.useState({});
	const auth = useAuth();
	const userId = auth?.user?.id ?? auth?.user?.phone ?? null;
	import_react.useEffect(() => {
		if (!realtimeDb) {
			let cancelled = false;
			setLoading(true);
			setVehiclesError(false);
			fetch(`${FIREBASE_DATABASE_URL}/vehicles.json`).then((res) => res.ok ? res.json() : null).then((raw) => {
				if (cancelled) return;
				if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
					setVehicles([]);
					setVehiclesError(false);
					setLoading(false);
					return;
				}
				const list = Object.entries(raw).flatMap(([id, value]) => {
					if (!value || typeof value !== "object" || Array.isArray(value)) return [];
					const vehicle = value;
					return [{
						id,
						brand: typeof vehicle.brand === "string" ? vehicle.brand : "",
						model: typeof vehicle.model === "string" ? vehicle.model : "",
						year: typeof vehicle.year === "number" ? vehicle.year : 0,
						mileage: typeof vehicle.mileage === "number" ? vehicle.mileage : 0,
						fuel_type: typeof vehicle.fuel_type === "string" ? vehicle.fuel_type : "",
						transmission: typeof vehicle.transmission === "string" ? vehicle.transmission : "",
						wilaya: typeof vehicle.wilaya === "string" ? vehicle.wilaya : "",
						phone: typeof vehicle.phone === "string" ? vehicle.phone : "",
						sellerPhone: typeof vehicle.sellerPhone === "string" ? vehicle.sellerPhone : "",
						sellerId: typeof vehicle.sellerId === "string" ? vehicle.sellerId : "",
						images: Array.isArray(vehicle.images) ? vehicle.images.filter((image) => typeof image === "string") : [],
						video_url: typeof vehicle.video_url === "string" ? vehicle.video_url : null,
						price_type: vehicle.price_type === "auction" ? "auction" : "fixed",
						fixed_price: typeof vehicle.fixed_price === "number" ? vehicle.fixed_price : null,
						starting_price: typeof vehicle.starting_price === "number" ? vehicle.starting_price : null,
						current_highest_bid: typeof vehicle.current_highest_bid === "number" ? vehicle.current_highest_bid : null,
						auction_ends_at: typeof vehicle.auction_ends_at === "string" ? vehicle.auction_ends_at : null,
						status: typeof vehicle.status === "string" ? vehicle.status : "active",
						created_at: typeof vehicle.created_at === "string" ? vehicle.created_at : "",
						previous_price: typeof vehicle.previous_price === "number" ? vehicle.previous_price : null
					}];
				}).filter((vehicle) => vehicle.status === "active" || vehicle.status === "sold");
				setVehicles(list);
				setVehiclesError(false);
				setLoading(false);
			}).catch(() => {
				if (cancelled) return;
				setVehicles([]);
				setVehiclesError(true);
				setLoading(false);
			});
			return () => {
				cancelled = true;
			};
		}
		let cancelled = false;
		const vehiclesRef = ref(realtimeDb, "vehicles");
		setLoading(true);
		setVehiclesError(false);
		const timeoutId = window.setTimeout(() => {
			if (cancelled) return;
			setVehiclesError(true);
			setLoading(false);
		}, 12e3);
		const handleSnapshot = (snapshot) => {
			if (cancelled) return;
			window.clearTimeout(timeoutId);
			const raw = snapshot.val();
			const data = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : null;
			const list = data ? Object.entries(data).flatMap(([id, value]) => {
				if (!value || typeof value !== "object" || Array.isArray(value)) return [];
				const vehicle = value;
				return [{
					id,
					brand: typeof vehicle.brand === "string" ? vehicle.brand : "",
					model: typeof vehicle.model === "string" ? vehicle.model : "",
					year: typeof vehicle.year === "number" ? vehicle.year : 0,
					mileage: typeof vehicle.mileage === "number" ? vehicle.mileage : 0,
					fuel_type: typeof vehicle.fuel_type === "string" ? vehicle.fuel_type : "",
					transmission: typeof vehicle.transmission === "string" ? vehicle.transmission : "",
					wilaya: typeof vehicle.wilaya === "string" ? vehicle.wilaya : "",
					phone: typeof vehicle.phone === "string" ? vehicle.phone : "",
					sellerPhone: typeof vehicle.sellerPhone === "string" ? vehicle.sellerPhone : "",
					sellerId: typeof vehicle.sellerId === "string" ? vehicle.sellerId : "",
					images: Array.isArray(vehicle.images) ? vehicle.images.filter((image) => typeof image === "string") : [],
					video_url: typeof vehicle.video_url === "string" ? vehicle.video_url : null,
					price_type: vehicle.price_type === "auction" ? "auction" : "fixed",
					fixed_price: typeof vehicle.fixed_price === "number" ? vehicle.fixed_price : null,
					starting_price: typeof vehicle.starting_price === "number" ? vehicle.starting_price : null,
					current_highest_bid: typeof vehicle.current_highest_bid === "number" ? vehicle.current_highest_bid : null,
					auction_ends_at: typeof vehicle.auction_ends_at === "string" ? vehicle.auction_ends_at : null,
					status: typeof vehicle.status === "string" ? vehicle.status : "active",
					created_at: typeof vehicle.created_at === "string" ? vehicle.created_at : "",
					previous_price: typeof vehicle.previous_price === "number" ? vehicle.previous_price : null
				}];
			}).filter((vehicle) => vehicle.status === "active" || vehicle.status === "sold") : [];
			setVehicles(list);
			setVehiclesError(false);
			setLoading(false);
		};
		const handleError = (error) => {
			if (cancelled) return;
			window.clearTimeout(timeoutId);
			console.error("[v0] Discover vehicles failed to load", error);
			setVehicles([]);
			setVehiclesError(true);
			setLoading(false);
		};
		onValue(vehiclesRef, handleSnapshot, handleError);
		return () => {
			cancelled = true;
			window.clearTimeout(timeoutId);
			off(vehiclesRef, "value", handleSnapshot);
		};
	}, [retryKey]);
	import_react.useEffect(() => {
		if (!realtimeDb) {
			setShowrooms([]);
			return;
		}
		const profilesRef = ref(realtimeDb, "publicProfiles");
		const handleSnapshot = (snapshot) => {
			const raw = snapshot.val();
			if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
				setShowrooms([]);
				return;
			}
			const list = Object.entries(raw).flatMap(([id, value]) => {
				if (!value || typeof value !== "object" || Array.isArray(value)) return [];
				const profile = value;
				const showroomName = typeof profile.showroom_name === "string" ? profile.showroom_name : "";
				if (!showroomName) return [];
				return [{
					phone: typeof profile.phone === "string" ? profile.phone : id,
					first_name: typeof profile.first_name === "string" ? profile.first_name : "",
					last_name: typeof profile.last_name === "string" ? profile.last_name : "",
					showroom_name: showroomName,
					wilaya: typeof profile.wilaya === "string" ? profile.wilaya : "",
					bio: typeof profile.bio === "string" ? profile.bio : void 0,
					showroom_logo: typeof profile.avatar_url === "string" ? profile.avatar_url : void 0,
					subscription_status: "active"
				}];
			});
			setShowrooms(list);
		};
		const handleError = () => setShowrooms([]);
		onValue(profilesRef, handleSnapshot, handleError);
		return () => off(profilesRef, "value", handleSnapshot);
	}, []);
	const loadFavorites = import_react.useCallback(async () => {
		const client = getFirebaseStore();
		if (!client || !userId) return;
		const { data } = await client.from("vehicle_favorites").select("vehicle_id").eq("user_id", userId);
		if (!data) return;
		const map = {};
		for (const row of data) if (row && typeof row.vehicle_id === "string") map[row.vehicle_id] = true;
		setFavorites(map);
	}, [userId]);
	const loadLikes = import_react.useCallback(async () => {
		const client = getFirebaseStore();
		if (!client) return;
		const { data } = await client.from("vehicle_likes").select("vehicle_id, user_id");
		if (!data) return;
		const map = {};
		for (const row of data) {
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
	}, [userId]);
	const loadViews = import_react.useCallback(async () => {
		const client = getFirebaseStore();
		if (!client) return;
		const { data } = await client.from("vehicle_views").select("vehicle_id");
		if (!data) return;
		const map = {};
		for (const row of data) {
			if (!row || typeof row.vehicle_id !== "string") continue;
			map[row.vehicle_id] = (map[row.vehicle_id] ?? 0) + 1;
		}
		setViewData(map);
	}, []);
	import_react.useEffect(() => {
		loadFavorites();
		loadLikes();
		loadViews();
	}, [
		loadFavorites,
		loadLikes,
		loadViews
	]);
	const handleLike = import_react.useCallback(async (vehicleId) => {
		if (!userId) {
			toast.info("Sign in to like vehicles");
			return;
		}
		const client = getFirebaseStore();
		if (!client) return;
		const current = likeData[vehicleId] ?? {
			count: 0,
			liked: false
		};
		const newLiked = !current.liked;
		setLikeData((prev) => ({
			...prev,
			[vehicleId]: {
				count: newLiked ? current.count + 1 : Math.max(0, current.count - 1),
				liked: newLiked
			}
		}));
		try {
			const result = newLiked ? await client.from("vehicle_likes").insert({
				vehicle_id: vehicleId,
				user_id: userId
			}) : await client.from("vehicle_likes").delete().eq("vehicle_id", vehicleId).eq("user_id", userId);
			if (!dataOperationSucceeded(result)) throw result.error;
		} catch {
			setLikeData((prev) => ({
				...prev,
				[vehicleId]: {
					count: current.count,
					liked: current.liked
				}
			}));
		}
	}, [userId, likeData]);
	const handleFavorite = import_react.useCallback(async (vehicleId) => {
		if (!userId) {
			toast.info("Sign in to save vehicles");
			return;
		}
		const client = getFirebaseStore();
		if (!client) return;
		const isFav = favorites[vehicleId] ?? false;
		setFavorites((prev) => ({
			...prev,
			[vehicleId]: !isFav
		}));
		try {
			const result = !isFav ? await client.from("vehicle_favorites").insert({
				vehicle_id: vehicleId,
				user_id: userId
			}) : await client.from("vehicle_favorites").delete().eq("vehicle_id", vehicleId).eq("user_id", userId);
			if (!dataOperationSucceeded(result)) throw result.error;
		} catch {
			setFavorites((prev) => ({
				...prev,
				[vehicleId]: isFav
			}));
		}
	}, [userId, favorites]);
	const applyPreset = (preset, idx) => {
		if (preset === null) {
			setActivePreset(null);
			setBudgetMin(0);
			setBudgetMax(1e4);
		} else {
			setActivePreset(idx);
			setBudgetMin(preset.min);
			setBudgetMax(preset.max);
		}
	};
	const suggestions = import_react.useMemo(() => {
		if (!query || query.length < 2) return [];
		if (searchTab === "vehicles") {
			const brandMatches = BRANDS.filter((b) => b.toLowerCase().includes(query.toLowerCase())).slice(0, 5);
			const modelMatches = vehicles.filter((v) => `${v.brand} ${v.model}`.toLowerCase().includes(query.toLowerCase())).map((v) => `${v.brand} ${v.model}`).filter((val, idx, arr) => arr.indexOf(val) === idx).slice(0, 5);
			return [...brandMatches, ...modelMatches];
		} else return showrooms.filter((s) => s.showroom_name.toLowerCase().includes(query.toLowerCase())).map((s) => s.showroom_name).slice(0, 5);
	}, [
		query,
		searchTab,
		vehicles,
		showrooms
	]);
	const filteredVehicles = import_react.useMemo(() => {
		const minDZD = millionCentimesToDZD(budgetMin);
		const maxDZD = millionCentimesToDZD(budgetMax);
		const list = vehicles.filter((vehicle) => {
			if (wilaya !== "all" && vehicle.wilaya !== wilaya) return false;
			if (query) {
				const normalizedQuery = query.toLowerCase();
				if (!`${vehicle.brand} ${vehicle.model}`.toLowerCase().includes(normalizedQuery)) return false;
			}
			const price = priceOf(vehicle);
			if (budgetMin > 0 && price < minDZD) return false;
			if (budgetMax < 1e4 && price > maxDZD) return false;
			return true;
		});
		return seededShuffle(list, list.map((vehicle) => vehicle.id).sort().join(","));
	}, [
		vehicles,
		query,
		wilaya,
		budgetMin,
		budgetMax
	]);
	const filteredShowrooms = import_react.useMemo(() => {
		return showrooms.filter((s) => {
			if (wilaya !== "all" && s.wilaya !== wilaya) return false;
			if (query) {
				const q = query.toLowerCase();
				if (!s.showroom_name.toLowerCase().includes(q) && !s.wilaya.toLowerCase().includes(q) && !`${s.first_name} ${s.last_name}`.toLowerCase().includes(q)) return false;
			}
			return true;
		});
	}, [
		showrooms,
		query,
		wilaya
	]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "relative",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_-10%,rgba(212,175,55,0.15),transparent_55%),radial-gradient(circle_at_90%_30%,rgba(212,175,55,0.06),transparent_55%)]" }), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "relative max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-10",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mb-5 sm:mb-6",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.3em] text-gold mb-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-3.5 w-3.5" }), " Discovery Hub"]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
						className: "font-display text-3xl sm:text-4xl leading-tight",
						children: ["Find your next ", /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "gold-text",
							children: "premium vehicle"
						})]
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "relative mb-3",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" }),
						/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							placeholder: "Search vehicles, brands, or showrooms...",
							className: "pl-12 h-12 bg-charcoal border-gold/30 text-base",
							value: query,
							onChange: (e) => setQuery(e.target.value)
						}),
						suggestions.length > 0 && query.length >= 2 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "absolute top-full left-0 right-0 z-30 mt-1 bg-charcoal border border-gold/30 rounded-lg shadow-xl overflow-hidden",
							children: suggestions.map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								onClick: () => setQuery(s),
								className: "w-full text-left px-4 py-2.5 text-sm hover:bg-gold-soft transition flex items-center gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Search, { className: "h-3.5 w-3.5 text-gold/50" }), s]
							}, s))
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx(Tabs, {
					value: searchTab,
					onValueChange: (v) => setSearchTab(v),
					children: /* @__PURE__ */ import_jsx_runtime.jsxs(TabsList, {
						className: "mb-3",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs(TabsTrigger, {
							value: "vehicles",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Car, { className: "h-4 w-4 mr-1.5" }), "Vehicles"]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs(TabsTrigger, {
							value: "showrooms",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Store, { className: "h-4 w-4 mr-1.5" }), "Showrooms"]
						})]
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "mb-4",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
						value: wilaya,
						onValueChange: setWilaya,
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs(SelectTrigger, {
							className: "h-11 bg-charcoal border-gold/30 hover:border-gold/60 transition-colors w-full sm:w-80",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { className: "h-4 w-4 text-gold mr-2 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, { placeholder: "Select Wilaya" })]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs(SelectContent, {
							className: "max-h-80 bg-charcoal border-gold/30",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
								value: "all",
								className: "focus:bg-gold-soft",
								children: "All Wilayas"
							}), WILAYAS.map((w, i) => /* @__PURE__ */ import_jsx_runtime.jsxs(SelectItem, {
								value: w,
								className: "focus:bg-gold-soft focus:text-foreground",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-gold/70 mr-2 text-xs tabular-nums",
									children: String(i + 1).padStart(2, "0")
								}), w]
							}, w))]
						})]
					})
				}),
				searchTab === "vehicles" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "mb-6 premium-card rounded-xl p-4 border border-gold/20",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2 mb-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-xs uppercase tracking-widest text-gold",
								children: "Budget Range"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-xs text-muted-foreground ml-auto",
								children: [
									formatDZD(millionCentimesToDZD(budgetMin)),
									" — ",
									budgetMax >= 1e4 ? "∞" : formatDZD(millionCentimesToDZD(budgetMax))
								]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-wrap gap-2 mb-3",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								onClick: () => applyPreset(null, -1),
								className: `text-xs px-3 py-1.5 rounded-full border transition ${activePreset === null ? "bg-gold text-gold-foreground border-gold" : "border-gold/30 text-muted-foreground hover:border-gold/60"}`,
								children: "All"
							}), BUDGET_PRESETS.map((p, idx) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
								onClick: () => applyPreset(p, idx),
								className: `text-xs px-3 py-1.5 rounded-full border transition ${activePreset === idx ? "bg-gold text-gold-foreground border-gold" : "border-gold/30 text-muted-foreground hover:border-gold/60"}`,
								children: p.label
							}, p.label))]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-3",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										className: "text-[10px] text-muted-foreground uppercase tracking-wider",
										children: "Min (Million)"
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										type: "number",
										value: budgetMin || "",
										onChange: (e) => {
											setBudgetMin(Number(e.target.value) || 0);
											setActivePreset(null);
										},
										placeholder: "0",
										className: "bg-charcoal h-9 mt-1"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-muted-foreground mt-4",
									children: "—"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("label", {
										className: "text-[10px] text-muted-foreground uppercase tracking-wider",
										children: "Max (Million)"
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
										type: "number",
										value: budgetMax >= 1e4 ? "" : budgetMax,
										onChange: (e) => {
											setBudgetMax(Number(e.target.value) || 1e4);
											setActivePreset(null);
										},
										placeholder: "No limit",
										className: "bg-charcoal h-9 mt-1"
									})]
								})
							]
						})
					]
				}),
				loading ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4",
					children: [...Array(8)].map((_, i) => /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "animate-pulse bg-charcoal rounded-xl h-48 sm:h-56" }, i))
				}) : searchTab === "vehicles" && vehiclesError ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "text-center py-16 text-muted-foreground",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Car, { className: "h-12 w-12 mx-auto mb-3 text-gold/30" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "تعذر تحميل السيارات. تحقق من الاتصال ثم أعد المحاولة." }),
						/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							variant: "outline",
							className: "mt-4",
							onClick: () => setRetryKey((key) => key + 1),
							children: "إعادة المحاولة"
						})
					]
				}) : searchTab === "vehicles" ? filteredVehicles.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "text-center py-16 text-muted-foreground",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Car, { className: "h-12 w-12 mx-auto mb-3 text-gold/30" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "No vehicles found. Try adjusting your filters." })]
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4",
					children: filteredVehicles.filter((v) => Boolean(v && typeof v === "object" && typeof v.id === "string")).map((v) => /* @__PURE__ */ import_jsx_runtime.jsx(DiscoveryVehicleCard, {
						vehicle: v,
						allVehicles: vehicles,
						isFavorite: favorites[v.id] ?? false,
						likeInfo: likeData[v.id],
						viewCount: viewData[v.id] ?? 0,
						onLike: () => handleLike(v.id),
						onFavorite: () => handleFavorite(v.id)
					}, v.id))
				}) : filteredShowrooms.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "text-center py-16 text-muted-foreground",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Store, { className: "h-12 w-12 mx-auto mb-3 text-gold/30" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", { children: "No showrooms found. Try a different search." })]
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
					children: filteredShowrooms.map((s) => /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
						to: "/seller/$id",
						params: { id: s.phone },
						className: "premium-card rounded-xl p-5 border border-gold/20 hover:gold-border transition-all group",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-3 mb-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "h-12 w-12 rounded-xl gold-border bg-charcoal grid place-items-center shrink-0 overflow-hidden",
									children: s.showroom_logo ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
										src: s.showroom_logo,
										alt: s.showroom_name,
										className: "h-full w-full object-cover"
									}) : /* @__PURE__ */ import_jsx_runtime.jsx(Store, { className: "h-6 w-6 text-gold" })
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "font-display text-lg gold-text truncate",
										children: s.showroom_name
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "text-xs text-muted-foreground flex items-center gap-1",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { className: "h-3 w-3" }), s.wilaya || "Algeria"]
									})]
								})]
							}),
							s.bio && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-xs text-muted-foreground line-clamp-2",
								children: s.bio
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "mt-3 text-xs text-gold font-semibold opacity-0 group-hover:opacity-100 transition",
								children: "View Showroom →"
							})
						]
					}, s.phone))
				})
			]
		})]
	});
}
function DiscoveryVehicleCard({ vehicle: v, allVehicles, isFavorite, likeInfo, viewCount, onLike, onFavorite }) {
	const imageUrl = v.images?.[0] || "/my-logo.png.PNG";
	const price = priceOf(v);
	const deal = calculateDeal(price, v.brand, v.model, v.year, allVehicles);
	const hasPriceDrop = v.previous_price && v.previous_price > price;
	const savings = hasPriceDrop ? v.previous_price - price : 0;
	const likeCount = likeInfo?.count ?? 0;
	const liked = likeInfo?.liked ?? false;
	return /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
		to: "/vehicle/$id",
		params: { id: v.id },
		className: "group premium-card rounded-xl overflow-hidden border border-gold/20 block relative",
		children: [
			v.status === "sold" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "absolute inset-0 grid place-items-center bg-black/55 z-10 pointer-events-none",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "rotate-[-12deg] border-2 border-gold bg-gold/20 px-4 py-1 rounded gold-glow",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "font-display text-lg gold-shine font-bold",
						children: "SOLD"
					})
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative aspect-[4/3] overflow-hidden bg-charcoal",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("img", {
						src: imageUrl,
						alt: `${v.brand} ${v.model}`,
						className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-300",
						loading: "lazy"
					}),
					v.video_url && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "absolute bottom-2 right-2 bg-black/70 rounded-full p-1",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "h-3 w-3 text-gold" })
					}),
					v.price_type === "auction" && v.auction_ends_at && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "absolute top-2 left-2 bg-red-500/90 text-white text-[10px] px-2 py-0.5 rounded-full font-medium",
						children: "AUCTION"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						onClick: (e) => {
							e.preventDefault();
							e.stopPropagation();
							onFavorite();
						},
						className: "absolute top-2 right-2 z-10",
						"aria-label": "Save",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `h-5 w-5 ${isFavorite ? "text-red-500 fill-red-500" : "text-white/80"} drop-shadow-lg` })
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "p-2.5 sm:p-3",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "font-medium text-xs sm:text-sm mb-1 truncate",
						children: [
							v.brand,
							" ",
							v.model,
							" (",
							v.year,
							")"
						]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-[10px] sm:text-xs text-muted-foreground flex items-center gap-1.5 mb-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(MapPin, { className: "h-3 w-3 shrink-0" }), v.wilaya]
					}),
					deal && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "mb-2",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: `inline-flex items-center gap-1 text-[9px] px-2 py-0.5 rounded-full border ${deal.badgeClass}`,
							title: deal.tooltip,
							children: [
								deal.rating === "great" && /* @__PURE__ */ import_jsx_runtime.jsx(Star, { className: "h-2.5 w-2.5" }),
								deal.label,
								" · ",
								deal.labelAr
							]
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [hasPriceDrop ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex flex-col",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-[10px] text-muted-foreground line-through",
									children: formatDZD(v.previous_price)
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-gold font-display text-sm sm:text-base",
									children: formatDZD(price)
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "text-[9px] text-green-400 flex items-center gap-0.5",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx(TrendingDown, { className: "h-2.5 w-2.5" }),
										" Save ",
										formatDZD(savings)
									]
								})
							]
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-gold font-display text-sm sm:text-base",
							children: formatDZD(price)
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-[9px] text-muted-foreground mr-auto",
							children: formatDZDArabic(price)
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 mt-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							onClick: (e) => {
								e.preventDefault();
								e.stopPropagation();
								onLike();
							},
							className: "flex items-center gap-1 transition-transform active:scale-90",
							"aria-label": "Like",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Heart, { className: `h-4 w-4 ${liked ? "text-red-500 fill-red-500" : "text-muted-foreground"}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[10px] text-muted-foreground",
								children: likeCount
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Eye, { className: "h-4 w-4 text-muted-foreground" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-[10px] text-muted-foreground",
								children: viewCount
							})]
						})]
					})
				]
			})
		]
	});
}
export { DiscoveryHub as component };
