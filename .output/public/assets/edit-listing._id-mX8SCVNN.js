import { Ct as update, Pt as Trash2, an as useNavigate, at as toast, cn as require_react, ft as get, in as Link, ln as __toESM, nn as createLucideIcon, o as Input, on as require_jsx_runtime, ot as useAuth, r as Route, s as Textarea, ut as realtimeDb, vt as ref, wt as Button, yt as remove } from "./index-Bj2UtqPW.js";
import { t as Label } from "./label-Dw8rM-9Z.js";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-B1RJxbTK.js";
import { n as WILAYAS } from "./wilayas-c74E6ws_.js";
import { t as Loader } from "./loader-5sWdKBdz.js";
import { t as ArrowLeft } from "./arrow-left-CZ4xxz_9.js";
/**
* @license lucide-react v0.575.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Save = createLucideIcon("save", [
	["path", {
		d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
		key: "1c8476"
	}],
	["path", {
		d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
		key: "1ydtos"
	}],
	["path", {
		d: "M7 3v4a1 1 0 0 0 1 1h7",
		key: "t51u73"
	}]
]);
// src/routes/edit-listing.$id.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function EditListing() {
	const { id } = Route.useParams();
	const auth = useAuth();
	const user = auth?.user;
	const isAdmin = auth?.isAdmin ?? false;
	const loading = auth?.loading ?? true;
	const navigate = useNavigate();
	const [vehicle, setVehicle] = import_react.useState(null);
	const [isLoading, setIsLoading] = import_react.useState(true);
	const [saving, setSaving] = import_react.useState(false);
	const [f, setF] = import_react.useState({
		model: "",
		description: "",
		phone: "",
		wilaya: "Alger",
		fixed_price: 0,
		starting_price: 0,
		paint_condition: "",
		documents_status: ""
	});
	import_react.useEffect(() => {
		const loadVehicle = async () => {
			try {
				const snap = await get(ref(realtimeDb, `vehicles/${id}`));
				if (snap.exists()) {
					const data = snap.val();
					setVehicle(data);
					setF({
						model: data.model ?? "",
						description: data.description ?? "",
						phone: data.phone ?? "",
						wilaya: data.wilaya ?? "Alger",
						fixed_price: data.fixed_price ?? 0,
						starting_price: data.starting_price ?? 0,
						paint_condition: data.paint_condition ?? "",
						documents_status: data.documents_status ?? ""
					});
				}
			} catch (e) {
				console.error("Error loading vehicle:", e);
			} finally {
				setIsLoading(false);
			}
		};
		loadVehicle();
	}, [id]);
	if (loading || isLoading) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "py-24 text-center text-muted-foreground",
		children: "Loading…"
	});
	if (!user) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "py-24 text-center text-muted-foreground",
		children: "Sign in required."
	});
	if (!vehicle) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "py-24 text-center text-muted-foreground",
		children: "Not found."
	});
	if (!(vehicle.sellerId === user.uid || vehicle.seller_id === user.uid) && !isAdmin) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "py-24 text-center text-muted-foreground",
		children: "You can only edit your own listings."
	});
	const save = async (e) => {
		e.preventDefault();
		if (!isAdmin && vehicle.status !== "pending") {
			toast.error("Only listings awaiting review can be edited. Contact the administrator for changes.");
			return;
		}
		setSaving(true);
		try {
			const patch = {
				model: f.model,
				description: f.description,
				phone: f.phone,
				wilaya: f.wilaya,
				paint_condition: f.paint_condition,
				documents_status: f.documents_status
			};
			if (vehicle.price_type === "fixed") patch.fixed_price = f.fixed_price;
			else patch.starting_price = f.starting_price;
			await update(ref(realtimeDb, `vehicles/${id}`), patch);
			toast.success("Listing updated");
			navigate({
				to: "/vehicle/$id",
				params: { id }
			});
		} catch (err) {
			toast.error(err.message || "Failed to update listing");
		} finally {
			setSaving(false);
		}
	};
	const deleteListing = async () => {
		if (!confirm("Delete this listing permanently? This cannot be undone.")) return;
		try {
			await remove(ref(realtimeDb, `vehicles/${id}`));
			toast.success("Listing deleted");
			navigate({ to: "/my-listings" });
		} catch (err) {
			toast.error(err.message || "Failed to delete listing");
		}
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-2xl mx-auto px-4 sm:px-6 py-10",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
				to: "/my-listings",
				className: "inline-flex items-center text-xs text-muted-foreground hover:text-gold mb-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowLeft, { className: "h-3 w-3 mr-1" }), " My Listings"]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mb-6 flex items-center justify-between",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "text-xs uppercase tracking-[0.3em] text-gold mb-1",
					children: "Edit Listing"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("h1", {
					className: "font-display text-3xl",
					children: [
						vehicle.brand,
						" ",
						f.model
					]
				})] }), /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
					variant: "destructive",
					size: "sm",
					onClick: deleteListing,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Trash2, { className: "h-4 w-4 mr-1" }), " Delete"]
				})]
			}),
			!isAdmin && vehicle.status !== "pending" && /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "mb-4 text-sm text-muted-foreground",
				children: "لا يمكن تعديل الإعلان بعد مراجعته. تواصل مع الإدارة لإجراء تغييرات."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("form", {
				onSubmit: save,
				className: "premium-card rounded-2xl p-6 space-y-5",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
						label: "Model",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							className: "bg-charcoal",
							value: f.model,
							onChange: (e) => setF({
								...f,
								model: e.target.value
							})
						})
					}),
					vehicle.price_type === "fixed" ? /* @__PURE__ */ import_jsx_runtime.jsx(Field, {
						label: "Price (DZD)",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							type: "number",
							className: "bg-charcoal",
							value: f.fixed_price,
							onChange: (e) => setF({
								...f,
								fixed_price: Number(e.target.value)
							})
						})
					}) : /* @__PURE__ */ import_jsx_runtime.jsx(Field, {
						label: "Starting Price (DZD)",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							type: "number",
							className: "bg-charcoal",
							value: f.starting_price,
							onChange: (e) => setF({
								...f,
								starting_price: Number(e.target.value)
							})
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
						label: "Phone Number",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							className: "bg-charcoal",
							value: f.phone,
							onChange: (e) => setF({
								...f,
								phone: e.target.value
							})
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
						label: "Wilaya",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
							value: f.wilaya,
							onValueChange: (x) => setF({
								...f,
								wilaya: x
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
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
						label: "Paint / Body Condition",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
							value: f.paint_condition || "none",
							onValueChange: (x) => setF({
								...f,
								paint_condition: x === "none" ? "" : x
							}),
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
								className: "bg-charcoal",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, { placeholder: "—" })
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(SelectContent, { children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
									value: "none",
									children: "— Unspecified —"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
									value: "original",
									children: "Peinture d'origine"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
									value: "touched",
									children: "Choc / Peinture"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
									value: "voile",
									children: "Voile / Raccord"
								})
							] })]
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
						label: "Documents Status",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs(Select, {
							value: f.documents_status || "none",
							onValueChange: (x) => setF({
								...f,
								documents_status: x === "none" ? "" : x
							}),
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(SelectTrigger, {
								className: "bg-charcoal",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(SelectValue, { placeholder: "—" })
							}), /* @__PURE__ */ import_jsx_runtime.jsxs(SelectContent, { children: [
								/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
									value: "none",
									children: "— Unspecified —"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
									value: "clean",
									children: "Carte Grise صافية"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
									value: "mujahidine",
									children: "Licence Mujahidine"
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx(SelectItem, {
									value: "other",
									children: "Autre"
								})
							] })]
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(Field, {
						label: "Description",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(Textarea, {
							className: "bg-charcoal",
							rows: 5,
							value: f.description,
							onChange: (e) => setF({
								...f,
								description: e.target.value
							})
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
						variant: "gold",
						type: "submit",
						disabled: saving || !isAdmin && vehicle.status !== "pending",
						className: "w-full h-12",
						children: [saving ? /* @__PURE__ */ import_jsx_runtime.jsx(Loader, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Save, { className: "h-4 w-4" }), " Save Changes"]
					})
				]
			})
		]
	});
}
function Field({ label, children }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Label, {
		className: "text-xs uppercase tracking-widest text-muted-foreground",
		children: label
	}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "mt-1.5",
		children
	})] });
}
export { EditListing as component };
