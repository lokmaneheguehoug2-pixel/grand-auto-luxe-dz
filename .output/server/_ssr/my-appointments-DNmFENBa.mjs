import { s as __toESM } from "../_runtime.mjs";
import { A as useAuth, F as Button, P as realtimeDb } from "./router-DYyjCDg-.mjs";
import { It as Calendar, P as Phone, St as Clock, jt as Check, r as X } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import "../_libs/firebase.mjs";
import { a as onValue, i as off, l as ref, n as get, p as set } from "../_libs/@firebase/database+[...].mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/my-appointments-DNmFENBa.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MyAppointmentsPage() {
	const { user, loading } = useAuth();
	const [appointments, setAppointments] = import_react.useState([]);
	const [vehicles, setVehicles] = import_react.useState({});
	const [dataLoading, setDataLoading] = import_react.useState(true);
	import_react.useEffect(() => {
		const database = realtimeDb;
		if (!user || !database) {
			setDataLoading(false);
			return;
		}
		const apptsRef = ref(database, "appointments");
		const loadedVehicleIds = /* @__PURE__ */ new Set();
		const handleSnapshot = (snapshot) => {
			const data = snapshot.val();
			if (data) {
				const sorted = Object.values(data).filter((a) => a.seller_id === user.uid).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
				setAppointments(sorted);
				sorted.forEach(async (apt) => {
					if (apt.vehicle_id && !loadedVehicleIds.has(apt.vehicle_id)) {
						loadedVehicleIds.add(apt.vehicle_id);
						try {
							const vSnap = await get(ref(database, `vehicles/${apt.vehicle_id}`));
							if (vSnap.exists()) setVehicles((prev) => ({
								...prev,
								[apt.vehicle_id]: vSnap.val()
							}));
						} catch {
							loadedVehicleIds.delete(apt.vehicle_id);
						}
					}
				});
			} else setAppointments([]);
			setDataLoading(false);
		};
		const handleError = () => {
			setAppointments([]);
			setDataLoading(false);
		};
		onValue(apptsRef, handleSnapshot, handleError);
		return () => off(apptsRef, "value", handleSnapshot);
	}, [user]);
	const updateStatus = async (apt, status) => {
		if (!realtimeDb) {
			toast.error("Database is unavailable");
			return;
		}
		try {
			await set(ref(realtimeDb, `appointments/${apt.id}/status`), status);
			setAppointments((prev) => prev.map((a) => a.id === apt.id ? {
				...a,
				status
			} : a));
			toast.success("Status updated");
		} catch (e) {
			console.error("Error updating status:", e);
			toast.error("Failed to update status");
		}
	};
	if (loading || dataLoading) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "max-w-5xl mx-auto px-6 py-20 text-center text-muted-foreground",
		children: "Loading…"
	});
	if (!user) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className: "h-10 w-10 text-gold mx-auto mb-3" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "font-display text-2xl mb-2",
				children: "Sign in Required"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-muted-foreground text-sm mb-4",
				children: "Please sign in to view your appointments."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				asChild: true,
				variant: "gold",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
					to: "/auth",
					children: "Sign in"
				})
			})
		]
	});
	const pending = appointments.filter((a) => a.status === "pending");
	const confirmed = appointments.filter((a) => a.status === "confirmed");
	const completed = appointments.filter((a) => a.status === "completed");
	const cancelled = appointments.filter((a) => a.status === "cancelled");
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-5xl mx-auto px-4 sm:px-6 py-10",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "mb-6 flex items-center gap-3",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "h-10 w-10 rounded-lg gold-gradient grid place-items-center",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className: "h-5 w-5 text-gold-foreground" })
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "font-display text-3xl",
					children: "My Appointments"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-muted-foreground",
					children: "Manage viewing requests from interested buyers"
				})] })]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-2 md:grid-cols-4 gap-3 mb-8",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(StatCard, {
						label: "Pending",
						value: pending.length,
						className: "bg-gold-soft text-gold"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(StatCard, {
						label: "Confirmed",
						value: confirmed.length,
						className: "bg-emerald-500/15 text-emerald-400"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(StatCard, {
						label: "Completed",
						value: completed.length,
						className: "bg-blue-500/15 text-blue-400"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx(StatCard, {
						label: "Cancelled",
						value: cancelled.length,
						className: "bg-destructive/15 text-destructive"
					})
				]
			}),
			appointments.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "premium-card rounded-xl p-12 text-center",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className: "h-12 w-12 text-gold/40 mx-auto mb-4" }),
					/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
						className: "font-display text-xl mb-2",
						children: "No Appointments Yet"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("p", {
						className: "text-muted-foreground text-sm",
						children: "When buyers request to view your vehicles, they will appear here."
					})
				]
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "space-y-4",
				children: appointments.map((apt) => {
					const vehicle = vehicles[apt.vehicle_id];
					return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "premium-card rounded-xl p-4 grid sm:grid-cols-[auto_1fr_auto] gap-4 items-center",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "w-20 h-16 rounded-lg bg-charcoal overflow-hidden shrink-0",
								children: vehicle?.photos?.[0] ? /* @__PURE__ */ import_jsx_runtime.jsx("img", {
									src: vehicle.photos[0],
									alt: "",
									className: "w-full h-full object-cover"
								}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "w-full h-full grid place-items-center text-gold/40",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(Calendar, { className: "h-6 w-6" })
								})
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-2 flex-wrap",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
											to: "/vehicle/$id",
											params: { id: apt.vehicle_id },
											className: "font-semibold hover:text-gold transition-colors",
											children: [
												vehicle?.brand,
												" ",
												vehicle?.model,
												" (",
												vehicle?.year,
												")"
											]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: `px-2 py-0.5 rounded-full text-xs ${apt.status === "pending" ? "bg-gold-soft text-gold" : apt.status === "confirmed" ? "bg-emerald-500/15 text-emerald-400" : apt.status === "completed" ? "bg-blue-500/15 text-blue-400" : "bg-destructive/15 text-destructive"}`,
											children: apt.status
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "text-sm mt-1",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "font-medium",
												children: apt.client_name
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-muted-foreground mx-2",
												children: "·"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("a", {
												href: `tel:${apt.client_phone}`,
												className: "text-gold hover:underline",
												children: apt.client_phone
											})
										]
									}),
									apt.preferred_date && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "text-xs text-muted-foreground mt-1 flex items-center gap-1",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "h-3 w-3" }),
											new Date(apt.preferred_date).toLocaleDateString(),
											apt.preferred_time && ` at ${apt.preferred_time}`
										]
									}),
									apt.message && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "text-xs text-muted-foreground mt-1 italic",
										children: [
											"\"",
											apt.message,
											"\""
										]
									})
								]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex gap-2 flex-wrap justify-end",
								children: [apt.status === "pending" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
									variant: "gold",
									size: "sm",
									onClick: () => updateStatus(apt, "confirmed"),
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-4 w-4" }), " Confirm"]
								}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => updateStatus(apt, "cancelled"),
									children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "h-4 w-4" })
								})] }), apt.status === "confirmed" && /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
									asChild: true,
									variant: "gold-outline",
									size: "sm",
									children: /* @__PURE__ */ import_jsx_runtime.jsxs("a", {
										href: `tel:${apt.client_phone}`,
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Phone, { className: "h-4 w-4" }), " Call"]
									})
								}), /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => updateStatus(apt, "completed"),
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-4 w-4" }), " Mark Done"]
								})] })]
							})
						]
					}, apt.id);
				})
			})
		]
	});
}
function StatCard({ label, value, className }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `premium-card rounded-lg p-4 text-center ${className}`,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "text-2xl font-display font-bold",
			children: value
		}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "text-xs uppercase tracking-widest opacity-70",
			children: label
		})]
	});
}
export { MyAppointmentsPage as component };
