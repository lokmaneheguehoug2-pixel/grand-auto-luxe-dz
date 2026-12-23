import { s as __toESM } from "../_runtime.mjs";
import { c as Link, l as useNavigate, r as useRouterState } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { A as useAuth, F as Button, h as SUBSCRIPTION_PRICES } from "./router-DYyjCDg-.mjs";
import "../_libs/sonner.mjs";
import "../_libs/firebase.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/checkout-C0dRUaap.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PLANS = [{
	id: "individual-monthly",
	label: "Individual Monthly · 1,000 DZD",
	amount: SUBSCRIPTION_PRICES.individualMonthly
}, {
	id: "showroom-monthly",
	label: "Showroom Monthly · 2,500 DZD",
	amount: SUBSCRIPTION_PRICES.showroomMonthly
}];
function CheckoutPage() {
	const auth = useAuth();
	const user = auth?.user;
	const loading = auth?.loading ?? true;
	useNavigate();
	const routerState = useRouterState();
	const checkoutState = {
		...routerState.location.search ?? {},
		...routerState.location.state ?? {}
	};
	const pinListingId = checkoutState.pinListingId;
	const [pinDays, setPinDays] = import_react.useState(Number(checkoutState.pinDays) || 1);
	const planFromState = checkoutState.plan || "individual-monthly";
	const [plan, setPlan] = import_react.useState(planFromState);
	const [file, setFile] = import_react.useState(null);
	const [previewUrl, setPreviewUrl] = import_react.useState(null);
	const [senderPhone, setSenderPhone] = import_react.useState(user?.phone ?? "");
	const [transactionReference, setTransactionReference] = import_react.useState("");
	const [submitting, setSubmitting] = import_react.useState(false);
	import_react.useEffect(() => {
		if (!file) {
			setPreviewUrl(null);
			return;
		}
		const url = URL.createObjectURL(file);
		setPreviewUrl(url);
		return () => URL.revokeObjectURL(url);
	}, [file]);
	const selected = PLANS.find((p) => p.id === plan) || PLANS[0];
	pinDays * SUBSCRIPTION_PRICES.pinPerDay;
	pinListingId || selected.amount;
	if (!loading && !user) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center",
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
			className: "font-display text-2xl mb-3",
			children: "Sign in required"
		}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
			asChild: true,
			variant: "gold",
			children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
				to: "/auth",
				children: "Go to sign in"
			})
		})]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "font-display text-2xl mb-3",
				children: "الدفع غير متاح مؤقتًا"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-muted-foreground",
				children: "يرجى عدم إرسال أي دفعة حتى يتم تفعيل التحقق الآمن من المدفوعات."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				asChild: true,
				variant: "gold",
				className: "mt-6",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
					to: "/",
					children: "العودة للرئيسية"
				})
			})
		]
	});
}
export { CheckoutPage as component };
