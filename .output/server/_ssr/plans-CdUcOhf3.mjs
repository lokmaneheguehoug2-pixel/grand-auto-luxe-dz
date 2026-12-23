import { s as __toESM } from "../_runtime.mjs";
import { c as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as useAuth, F as Button, h as SUBSCRIPTION_PRICES } from "./router-DYyjCDg-.mjs";
import { Ht as ArrowRight, Lt as Building2, bt as Copy, g as Tag, jt as Check, n as Zap, vt as Crown, y as Sparkles } from "../_libs/lucide-react.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as PremiumPaywallModal } from "./PremiumPaywallModal-B4Vmw0S-.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/plans-CdUcOhf3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PLANS = [
	{
		id: "free",
		planId: null,
		name: "المجانية",
		nameEn: "FREE",
		period: "دائم",
		periodEn: "Forever",
		icon: Check,
		price: 0,
		features: [
			"إعلانان نشطان كحد أقصى",
			"ريل واحد شهرياً",
			"تصفح وابحث عن السيارات",
			"التواصل مع البائعين"
		],
		featuresEn: [
			"Up to 2 active listings",
			"1 reel per month",
			"Browse and search vehicles",
			"Contact sellers"
		],
		popular: false
	},
	{
		id: "individual-monthly",
		planId: "individual-monthly",
		name: "برو فردية",
		nameEn: "Individual Pro",
		period: "شهري",
		periodEn: "Monthly",
		icon: Zap,
		price: SUBSCRIPTION_PRICES.individualMonthly,
		features: [
			"إدارة إعلاناتك الفردية",
			"حتى 30 صورة للإعلان",
			"نشر Reels وفق أهلية الحساب",
			"تفعيل بعد مراجعة الدفع"
		],
		featuresEn: [
			"Manage your individual listings",
			"Up to 30 photos per listing",
			"Reels subject to account eligibility",
			"Activation after payment review"
		],
		popular: false
	},
	{
		id: "showroom-monthly",
		planId: "showroom-monthly",
		name: "برو معرض",
		nameEn: "Showroom Pro",
		period: "شهري",
		periodEn: "Monthly",
		icon: Building2,
		price: SUBSCRIPTION_PRICES.showroomMonthly,
		features: [
			"ملف مخصص للمعرض",
			"إدارة مخزون المعرض",
			"حتى 30 صورة للإعلان",
			"نشر Reels وفق أهلية الحساب",
			"التوثيق بعد مراجعة الإدارة فقط",
			"تفعيل بعد مراجعة الدفع"
		],
		featuresEn: [
			"Dedicated showroom profile",
			"Manage showroom inventory",
			"Up to 30 photos per listing",
			"Reels subject to account eligibility",
			"Verification only after admin review",
			"Activation after payment review"
		],
		popular: true
	}
];
var CCP_DETAILS = {
	beneficiary: "HEGUEHOUG LOKMANE CHAOUKI",
	rip: "007 99999 0043958063 39",
	account: "0043958063",
	key: "39"
};
function PlansPage() {
	const auth = useAuth();
	const profile = auth?.profile;
	const access = auth?.access ?? "locked";
	const [showPaywall, setShowPaywall] = import_react.useState(false);
	const [promoCode, setPromoCode] = import_react.useState("");
	const [selectedPlan, setSelectedPlan] = import_react.useState(null);
	const handleApplyPromo = () => {
		if (!promoCode.trim()) {
			toast.error("أدخل كود الترويج");
			return;
		}
		toast.info("استرداد الأكواد متوقف مؤقتًا حتى يصبح التحقق من الخادم.");
	};
	const handleSelectPlan = (planId) => {
		setSelectedPlan(planId);
		setShowPaywall(true);
	};
	const copyCCP = (value, label) => {
		navigator.clipboard.writeText(value);
		toast.success(`${label} copied`);
	};
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "min-h-screen bg-black text-white",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.15),transparent_50%)]" }),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative max-w-6xl mx-auto px-4 py-16",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-center mb-12",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/5 mb-6",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Crown, { className: "h-4 w-4 text-gold" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "text-sm text-gold",
									children: "GRAND Premium"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
								className: "font-display text-4xl md:text-5xl gold-shine mb-4",
								children: "اختر خطتك الفاخرة"
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("p", {
								className: "text-white/60 max-w-xl mx-auto",
								children: "انضم إلى مجتمع GRAND Auto Luxe وتمتع بمزايا حصرية لنشر إعلاناتك وريلزاتك"
							})
						]
					}),
					profile && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "mx-auto mb-8 max-w-xl rounded-xl border border-white/10 bg-white/[0.03] p-4 text-center",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-xs uppercase tracking-[0.2em] text-white/40",
							children: "حالة حسابك"
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "mt-2 flex flex-wrap items-center justify-center gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: `rounded-full px-3 py-1 text-sm ${access === "active" ? "bg-emerald-500/15 text-emerald-300" : "bg-amber-500/15 text-amber-300"}`,
								children: access === "active" ? "اشتراك فعال" : "بانتظار التفعيل"
							}), profile.subscription_until && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "text-xs text-white/50",
								children: ["حتى ", new Date(profile.subscription_until).toLocaleDateString("ar-DZ")]
							})]
						})]
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12",
						children: PLANS.map((plan) => {
							const Icon = plan.icon;
							const isFree = plan.id === "free";
							return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: `relative rounded-2xl overflow-hidden ${plan.popular ? "border-2 border-gold shadow-[0_0_40px_rgba(212,175,55,0.3)]" : "border border-white/10"}`,
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent backdrop-blur-sm" }),
									plan.popular && /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "absolute top-0 right-0 left-0 h-1 gold-gradient" }),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "relative p-5",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-start justify-between mb-4",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [
													/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
														className: "flex items-center gap-2 mb-1",
														children: [/* @__PURE__ */ import_jsx_runtime.jsx(Icon, { className: `h-4 w-4 ${plan.popular ? "text-gold" : "text-white/60"}` }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
															className: "text-xs text-white/60",
															children: plan.nameEn
														})]
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("h3", {
														className: "font-display text-xl gold-text",
														children: plan.name
													}),
													/* @__PURE__ */ import_jsx_runtime.jsx("div", {
														className: `text-xs px-2 py-0.5 rounded mt-1 ${plan.popular ? "bg-gold/20 text-gold" : "bg-white/10 text-white/60"}`,
														children: plan.period
													})
												] }), plan.popular && /* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "px-2 py-1 rounded text-xs bg-gold text-black font-medium",
													children: "الأكثر طلباً"
												})]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "mb-4",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
													className: "flex items-baseline gap-1",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "font-display text-3xl gold-shine",
														children: plan.price.toLocaleString()
													}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "text-white/60 text-sm",
														children: "DZD"
													})]
												}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
													className: "text-xs text-white/40",
													children: plan.periodEn
												})]
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("ul", {
												className: "space-y-2 mb-5 text-xs",
												children: plan.features.map((f, i) => /* @__PURE__ */ import_jsx_runtime.jsxs("li", {
													className: "flex items-center gap-2",
													children: [/* @__PURE__ */ import_jsx_runtime.jsx(Check, { className: "h-3 w-3 text-gold shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
														className: "text-white/80",
														children: f
													})]
												}, i))
											}),
											isFree ? /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
												variant: "outline",
												className: "w-full h-10 text-sm border-white/20 text-white/70",
												disabled: true,
												children: "الخطة الحالية الافتراضية"
											}) : /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
												variant: plan.popular ? "gold" : "outline",
												className: `w-full h-10 text-sm ${!plan.popular ? "border-gold/50 text-gold hover:bg-gold/10" : ""}`,
												onClick: () => handleSelectPlan(plan.id),
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "h-3 w-3 mr-1" }), "اختر الخطة"]
											})
										]
									})
								]
							}, plan.id);
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "max-w-xl mx-auto mb-12",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl border border-gold/30 bg-black/50 p-6",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 mb-4",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(DollarSign, { className: "h-5 w-5 text-gold" }), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "font-medium gold-text",
										children: "معلومات الدفع - CCP"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "space-y-3 text-sm",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex justify-between items-center gap-4 py-2 border-b border-gold/20",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-white/60",
												children: "Beneficiary"
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-white font-mono",
													children: CCP_DETAILS.beneficiary
												}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
													size: "icon",
													variant: "ghost",
													className: "h-6 w-6",
													onClick: () => copyCCP(CCP_DETAILS.beneficiary, "Beneficiary"),
													children: /* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "h-3 w-3" })
												})]
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex justify-between items-center gap-4 py-2 border-b border-gold/20",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-white/60",
												children: "RIP"
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
													className: "text-white font-mono",
													children: CCP_DETAILS.rip
												}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
													size: "icon",
													variant: "ghost",
													className: "h-6 w-6",
													onClick: () => copyCCP(CCP_DETAILS.rip, "RIP"),
													children: /* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "h-3 w-3" })
												})]
											})]
										}),
										/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex justify-between items-center gap-4 py-2",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-white/60",
												children: "CCP Account / Key"
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
												className: "flex items-center gap-2",
												children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
													className: "text-white font-mono",
													children: [
														CCP_DETAILS.account,
														" / ",
														CCP_DETAILS.key
													]
												}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
													size: "icon",
													variant: "ghost",
													className: "h-6 w-6",
													onClick: () => copyCCP(`${CCP_DETAILS.account}/${CCP_DETAILS.key}`, "CCP"),
													children: /* @__PURE__ */ import_jsx_runtime.jsx(Copy, { className: "h-3 w-3" })
												})]
											})]
										})
									]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-white/40 mt-4 text-center",
									children: "After payment, send receipt to WhatsApp for manual activation"
								})
							]
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "max-w-md mx-auto mb-8",
						children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl border border-gold/30 bg-black/50 p-6",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 mb-4",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx(Tag, { className: "h-5 w-5 text-gold" }), /* @__PURE__ */ import_jsx_runtime.jsx("h3", {
										className: "font-medium gold-text",
										children: "كود ترويجي"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("input", {
										type: "text",
										value: promoCode,
										onChange: (e) => setPromoCode(e.target.value.toUpperCase()),
										placeholder: "أدخل الكود هنا",
										className: "flex-1 bg-black/50 border border-gold/30 rounded-lg px-4 py-2 text-white placeholder:text-white/40 focus:border-gold focus:outline-none",
										dir: "ltr"
									}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
										variant: "gold",
										onClick: handleApplyPromo,
										disabled: !promoCode.trim(),
										children: "تطبيق"
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("p", {
									className: "text-xs text-white/40 mt-3",
									children: "التحقق من الأكواد موقوف مؤقتًا حتى ربطه بخدمة آمنة على الخادم."
								})
							]
						})
					}),
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-center",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("p", {
							className: "text-sm text-white/40",
							children: "الدفع عبر CCP / Baridimob · التفعيل يدوي خلال دقائق"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							variant: "link",
							asChild: true,
							className: "mt-4 text-gold",
							children: /* @__PURE__ */ import_jsx_runtime.jsxs(Link, {
								to: "/",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(ArrowRight, { className: "h-4 w-4 ml-2" }), "العودة للرئيسية"]
							})
						})]
					})
				]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(PremiumPaywallModal, {
				open: showPaywall,
				onOpenChange: setShowPaywall,
				selectedPlan
			})
		]
	});
}
function DollarSign({ className }) {
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		className,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("line", {
			x1: "12",
			y1: "1",
			x2: "12",
			y2: "23"
		}), /* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" })]
	});
}
export { PlansPage as component };
