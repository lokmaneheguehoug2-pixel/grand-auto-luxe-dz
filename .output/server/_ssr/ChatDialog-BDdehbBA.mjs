import { s as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { A as useAuth, C as DialogContent, D as DialogTrigger, E as DialogTitle, F as Button, P as realtimeDb, S as Dialog, T as DialogHeader, a as useMessages, o as Input } from "./router-DYyjCDg-.mjs";
import "../_libs/firebase.mjs";
import { B as MessageCircle, q as Loader, w as Send } from "../_libs/lucide-react.mjs";
import { f as serverTimestamp, l as ref, p as set, s as push } from "../_libs/@firebase/database+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/ChatDialog-BDdehbBA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var QUICK_TEMPLATES = [
	"السلام عليكم، هل السيارة متوفرة؟",
	"ما هو آخر سعر؟",
	"هل يمكن المعاينة؟",
	"أرسل لي مزيد من الصور من فضلك."
];
function ChatDialog({ vehicleId, sellerId, recipientId, sellerPhone, recipientPhone, vehicleTitle, autoOpen = false, onClose, onOpenChat }) {
	const auth = useAuth();
	const user = auth?.user;
	const [open, setOpen] = import_react.useState(autoOpen);
	const { messages: allMessages, loading: messagesLoading, error: messagesError } = useMessages(open ? user?.uid : void 0);
	const [body, setBody] = import_react.useState("");
	const [sending, setSending] = import_react.useState(false);
	const scrollRef = import_react.useRef(null);
	import_react.useEffect(() => {
		if (autoOpen) setOpen(true);
	}, [autoOpen]);
	const otherId = recipientId || sellerId;
	const messages = allMessages.filter((m) => m.vehicleId === vehicleId && (m.senderId === user?.id && m.recipientId === otherId || m.senderId === otherId && m.recipientId === user?.id)).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
	import_react.useEffect(() => {
		if (!open || !user || !realtimeDb) return;
		const database = realtimeDb;
		for (const message of allMessages) if (message.vehicleId === vehicleId && message.senderId === otherId && message.recipientId === user.id && !message.readAt) set(ref(database, `messages/${message.id}/readAt`), serverTimestamp()).catch(() => toast.error("تعذر تحديث حالة قراءة الرسالة"));
	}, [
		allMessages,
		open,
		user,
		otherId,
		vehicleId
	]);
	import_react.useEffect(() => {
		scrollRef.current?.scrollTo({
			top: scrollRef.current.scrollHeight,
			behavior: "smooth"
		});
	}, [messages.length]);
	const send = async (text) => {
		const value = (text ?? body).trim();
		if (!value || !user || !otherId || !realtimeDb || sending) return;
		if (value.length > 2e3) {
			toast.error("الرسالة طويلة جدًا");
			return;
		}
		if (auth.access !== "active" && auth.access !== "trial") {
			toast.error("يجب تفعيل الاشتراك لإرسال الرسائل");
			return;
		}
		setSending(true);
		try {
			const msgRef = push(ref(realtimeDb, "messages"));
			const msgId = msgRef.key;
			await set(msgRef, {
				id: msgId,
				vehicleId,
				senderId: user.id,
				recipientId: otherId,
				body: value,
				createdAt: serverTimestamp()
			});
			setBody("");
		} catch (e) {
			toast.error(e.message || "Failed to send message");
		} finally {
			setSending(false);
		}
	};
	const handleOpenChange = (v) => {
		setOpen(v);
		if (v) onOpenChat?.();
		if (!v) onClose?.();
	};
	if (!user) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsxs(Dialog, {
		open,
		onOpenChange: handleOpenChange,
		children: [!autoOpen && /* @__PURE__ */ import_jsx_runtime.jsx(DialogTrigger, {
			asChild: true,
			children: /* @__PURE__ */ import_jsx_runtime.jsxs(Button, {
				variant: "outline",
				className: "h-12 w-full border-gold/50 text-gold hover:bg-gold/10",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-4 w-4 mr-2" }), " In-app Chat"]
			})
		}), /* @__PURE__ */ import_jsx_runtime.jsxs(DialogContent, {
			className: "bg-background border-gold/40 max-w-lg p-0 overflow-hidden",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx(DialogHeader, {
					className: "px-5 pt-5",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs(DialogTitle, {
						className: "font-display text-lg",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "text-gold",
								children: "Chat ·"
							}),
							" ",
							vehicleTitle
						]
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					ref: scrollRef,
					className: "px-5 py-4 h-80 overflow-y-auto space-y-2 bg-charcoal/30",
					children: [messagesError ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						role: "alert",
						className: "text-center text-sm text-destructive py-8",
						children: "تعذر تحميل المحادثة."
					}) : messagesLoading ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "text-center text-sm text-muted-foreground py-8",
						children: "جارٍ تحميل المحادثة…"
					}) : messages.length === 0 && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "text-center text-sm text-muted-foreground py-8",
						children: "Start the conversation with the seller."
					}), messages.map((m) => {
						const mine = m.senderId === user.id;
						return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: `flex ${mine ? "justify-end" : "justify-start"}`,
							children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: `max-w-[78%] rounded-2xl px-3 py-2 text-sm ${mine ? "gold-gradient text-gold-foreground" : "bg-card border border-border"}`,
								children: [m.body, /* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: `text-[9px] mt-1 ${mine ? "text-gold-foreground/70" : "text-muted-foreground"}`,
									children: new Date(m.createdAt).toLocaleTimeString([], {
										hour: "2-digit",
										minute: "2-digit"
									})
								})]
							})
						}, m.id);
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "px-5 pb-4 space-y-3 border-t border-border pt-3",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex flex-wrap gap-1.5",
						children: QUICK_TEMPLATES.map((t) => /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							onClick: () => send(t),
							disabled: sending,
							className: "text-[11px] px-2 py-1 rounded-full border border-gold/30 text-gold/90 hover:bg-gold-soft transition-colors",
							dir: "rtl",
							children: t
						}, t))
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Input, {
							value: body,
							onChange: (e) => setBody(e.target.value),
							onKeyDown: (e) => {
								if (e.key === "Enter" && !e.nativeEvent.isComposing && e.keyCode !== 229) send();
							},
							maxLength: 2e3,
							"aria-label": "Message",
							placeholder: "Type a message…",
							className: "bg-charcoal border-gold/30"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(Button, {
							variant: "gold",
							size: "icon",
							"aria-label": "Send message",
							disabled: sending || !body.trim() || messagesError,
							onClick: () => send(),
							children: sending ? /* @__PURE__ */ import_jsx_runtime.jsx(Loader, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ import_jsx_runtime.jsx(Send, { className: "h-4 w-4" })
						})]
					})]
				})
			]
		})]
	});
}
export { ChatDialog as t };
