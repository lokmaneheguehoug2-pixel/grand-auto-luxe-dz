import { s as __toESM } from "../_runtime.mjs";
import { c as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { A as useAuth, F as Button, a as useMessages } from "./router-DYyjCDg-.mjs";
import { t as ChatDialog } from "./ChatDialog-BDdehbBA.mjs";
import { t as PremiumPaywallModal } from "./PremiumPaywallModal-B4Vmw0S-.mjs";
import { B as MessageCircle, G as Lock, U as Mail, Z as Inbox, w as Send } from "../_libs/lucide-react.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/messages-BLAYoy8S.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MessagesPage() {
	const auth = useAuth();
	const user = auth?.user;
	const loading = auth?.loading ?? true;
	const access = auth?.access ?? "locked";
	const [active, setActive] = import_react.useState(null);
	const [showPaywall, setShowPaywall] = import_react.useState(false);
	const [messageFilter, setMessageFilter] = import_react.useState("inbox");
	const { messages, loading: messagesLoading, error: messagesError } = useMessages(user?.uid);
	const threads = import_react.useMemo(() => {
		if (!user) return [];
		const map = /* @__PURE__ */ new Map();
		for (const m of messages) {
			const otherId = m.senderId === user.id ? m.recipientId : m.senderId;
			const key = `${m.vehicleId}|${otherId}`;
			const existing = map.get(key);
			const isUnread = !m.readAt && m.recipientId === user.id;
			if (!existing) map.set(key, {
				vehicleId: m.vehicleId,
				otherId,
				lastBody: m.body,
				lastAt: m.createdAt,
				unread: isUnread ? 1 : 0,
				isSent: m.senderId === user.id,
				vehicleTitle: "إعلان سيارة",
				otherName: otherId
			});
			else {
				if (new Date(m.createdAt).getTime() > new Date(existing.lastAt).getTime()) {
					existing.lastBody = m.body;
					existing.lastAt = m.createdAt;
					existing.isSent = m.senderId === user.id;
				}
				if (isUnread) existing.unread += 1;
			}
		}
		return Array.from(map.values()).sort((a, b) => new Date(b.lastAt).getTime() - new Date(a.lastAt).getTime());
	}, [messages, user]);
	if (loading) return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "py-20 text-center text-muted-foreground",
		children: "Loading…"
	});
	if (!user) return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Inbox, { className: "h-10 w-10 mx-auto mb-3 text-gold" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "font-display text-2xl mb-2",
				children: "Sign in to view messages"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Link, {
				to: "/auth",
				className: "text-gold underline",
				children: "Sign in"
			})
		]
	});
	if (access !== "active" && access !== "trial") return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-md mx-auto px-6 py-24 text-center",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx(Lock, { className: "h-10 w-10 mx-auto mb-3 text-gold" }),
			/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
				className: "font-display text-2xl mb-2 gold-text",
				children: "Premium Required"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "text-sm text-muted-foreground mb-4",
				children: "يجب تفعيل اشتراكك لاستخدام المحادثة الداخلية والتواصل مع البائعين."
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(Button, {
				variant: "gold",
				onClick: () => setShowPaywall(true),
				children: "Activate Subscription"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(PremiumPaywallModal, {
				open: showPaywall,
				onOpenChange: setShowPaywall
			})
		]
	});
	const filteredThreads = threads.filter((t) => {
		if (messageFilter === "inbox") return !t.isSent;
		return t.isSent;
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: "max-w-3xl mx-auto px-4 sm:px-6 py-8",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex items-center gap-3 mb-6",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "h-10 w-10 rounded-lg gold-gradient grid place-items-center",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Inbox, { className: "h-5 w-5 text-gold-foreground" })
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("h1", {
					className: "font-display text-3xl gold-text",
					children: "صندوق الرسائل"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs text-muted-foreground uppercase tracking-widest",
					children: "All conversations · live"
				})] })]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex gap-2 mb-4",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					onClick: () => setMessageFilter("inbox"),
					className: `flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition ${messageFilter === "inbox" ? "bg-gold text-gold-foreground" : "bg-charcoal text-muted-foreground border border-gold/20 hover:border-gold/40"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Mail, { className: "h-4 w-4" }), " الرسائل المستقبلة"]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					onClick: () => setMessageFilter("sent"),
					className: `flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition ${messageFilter === "sent" ? "bg-gold text-gold-foreground" : "bg-charcoal text-muted-foreground border border-gold/20 hover:border-gold/40"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Send, { className: "h-4 w-4" }), " الرسائل المبعوثة"]
				})]
			}),
			messagesError ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				role: "alert",
				className: "py-8 text-center text-destructive",
				children: "تعذر تحميل الرسائل. تحقق من قواعد Firebase وحاول مجددًا."
			}) : messagesLoading ? /* @__PURE__ */ import_jsx_runtime.jsx("p", {
				className: "py-8 text-center text-muted-foreground",
				children: "جارٍ تحميل الرسائل…"
			}) : filteredThreads.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "text-center py-20 premium-card gold-border rounded-2xl",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-10 w-10 mx-auto mb-3 text-gold/60" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-muted-foreground text-sm",
					children: messageFilter === "inbox" ? "لا توجد رسائل مستقبلة." : "لا توجد رسائل بعثت بها."
				})]
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "space-y-2",
				children: filteredThreads.map((t) => /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					onClick: () => setActive({
						vehicleId: t.vehicleId,
						sellerId: t.otherId,
						title: t.vehicleTitle ?? "Conversation"
					}),
					className: "w-full text-left premium-card rounded-xl p-4 hover:gold-border transition flex items-center gap-3",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "h-11 w-11 rounded-full gold-gradient grid place-items-center text-gold-foreground font-bold shrink-0",
							children: (t.otherName ?? "?").charAt(0).toUpperCase()
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "font-semibold truncate",
										children: t.otherName ?? "User"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-[10px] text-muted-foreground shrink-0",
										children: new Date(t.lastAt).toLocaleDateString()
									})]
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-xs text-gold/80 truncate",
									children: t.vehicleTitle
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-sm text-muted-foreground truncate mt-0.5",
									children: t.lastBody
								})
							]
						}),
						t.unread > 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "shrink-0 min-w-[22px] h-[22px] px-1.5 rounded-full bg-gold text-black text-[11px] font-bold grid place-items-center",
							children: t.unread > 9 ? "9+" : t.unread
						})
					]
				}, `${t.vehicleId}-${t.otherId}`))
			}),
			active && /* @__PURE__ */ import_jsx_runtime.jsx(ChatDialog, {
				vehicleId: active.vehicleId,
				sellerId: active.sellerId,
				vehicleTitle: active.title,
				autoOpen: true,
				onClose: () => setActive(null)
			})
		]
	});
}
export { MessagesPage as component };
