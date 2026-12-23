import { Gt as MessageCircle, Jt as LoaderCircle, Tt as cn, Zt as Film, a as useMessages, cn as require_react, in as Link, ln as __toESM, on as require_jsx_runtime, ot as useAuth, wt as Button } from "./index-Bj2UtqPW.js";
import { t as Clock } from "./clock-wLRpvyGM.js";
import { t as Inbox } from "./inbox-B-u4ToKG.js";
import { t as Lock } from "./lock-BiOXXuYK.js";
import { t as PremiumPaywallModal } from "./PremiumPaywallModal-m9-PVHtz.js";
// src/hooks/use-unified-inbox.ts
function useUnifiedInbox() {
	const { user } = useAuth();
	const { messages, loading, error } = useMessages(user?.uid);
	return {
		data: messages.filter((message) => message.recipientId === user?.uid).map((message) => ({
			feed_type: "message",
			item_id: message.id,
			sender_id: message.senderId,
			recipient_id: message.recipientId,
			body: message.body,
			vehicle_id: message.vehicleId || null,
			story_id: null,
			story_video_url: null,
			story_caption: null,
			interaction_type: null,
			read_at: message.readAt ? new Date(message.readAt).toISOString() : null,
			created_at: new Date(message.createdAt).toISOString()
		})).sort((a, b) => b.created_at.localeCompare(a.created_at)),
		isLoading: loading,
		error
	};
}
// src/components/UnifiedMessageItem.tsx
var import_jsx_runtime = require_jsx_runtime();
function formatRelativeTime(iso) {
	const diff = Date.now() - new Date(iso).getTime();
	const mins = Math.floor(diff / 6e4);
	if (mins < 1) return "just now";
	if (mins < 60) return `${mins}m`;
	const hours = Math.floor(mins / 60);
	if (hours < 24) return `${hours}h`;
	const days = Math.floor(hours / 24);
	if (days < 7) return `${days}d`;
	return new Date(iso).toLocaleDateString();
}
function UnifiedMessageItem({ item }) {
	const isStory = item.feed_type === "story_interaction";
	const isUnread = !item.read_at;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: cn("w-full text-left premium-card rounded-xl p-4 hover:gold-border transition flex items-start gap-3", isUnread && "ring-1 ring-gold/30"),
		children: [
			isStory ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-charcoal/50",
				children: [item.story_video_url ? /* @__PURE__ */ import_jsx_runtime.jsx("video", {
					src: item.story_video_url,
					className: "h-full w-full object-cover",
					muted: true,
					preload: "metadata"
				}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "h-full w-full grid place-items-center",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-5 w-5 text-gold/60" })
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "absolute inset-0 grid place-items-center bg-black/20",
					children: /* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-4 w-4 text-white/90" })
				})]
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "h-11 w-11 shrink-0 rounded-full gold-gradient grid place-items-center text-gold-foreground font-bold",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-5 w-5" })
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "min-w-0 flex-1",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-semibold truncate text-sm",
								children: item.sender_id
							}), isStory && /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
								className: "shrink-0 inline-flex items-center gap-1 rounded-full bg-gold/15 px-2 py-0.5 text-[10px] font-medium text-gold",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-2.5 w-2.5" }), "Story Reply"]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-1 text-[10px] text-muted-foreground shrink-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx(Clock, { className: "h-2.5 w-2.5" }), formatRelativeTime(item.created_at)]
						})]
					}),
					isStory && item.story_caption && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "text-xs text-gold/70 truncate mt-0.5",
						children: [
							"\"",
							item.story_caption,
							"\""
						]
					}),
					isStory && item.vehicle_id && /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
						to: "/vehicle/$id",
						params: { id: item.vehicle_id },
						className: "text-[11px] text-gold/60 underline truncate block mt-0.5",
						children: "View vehicle"
					}),
					!isStory && item.vehicle_id && /* @__PURE__ */ import_jsx_runtime.jsx(Link, {
						to: "/vehicle/$id",
						params: { id: item.vehicle_id },
						className: "text-xs text-gold/80 truncate block mt-0.5",
						children: "Vehicle inquiry"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: cn("text-sm mt-1 truncate", isUnread ? "text-foreground font-medium" : "text-muted-foreground"),
						children: item.body
					})
				]
			}),
			isUnread && /* @__PURE__ */ import_jsx_runtime.jsx("div", { className: "shrink-0 min-w-[8px] h-[8px] rounded-full bg-gold mt-1.5" })
		]
	});
}
// src/routes/unified-inbox.tsx?tsr-split=component
var import_react = /* @__PURE__ */ __toESM(require_react());
function UnifiedInboxPage() {
	const auth = useAuth();
	const user = auth?.user;
	const loading = auth?.loading ?? true;
	const access = auth?.access ?? "locked";
	const [showPaywall, setShowPaywall] = import_react.useState(false);
	const { data: items, isLoading, error } = useUnifiedInbox();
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
				children: "Sign in to view your inbox"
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
				children: "فعّل اشتراكك للوصول إلى صندوق الموحد للرسائل وتفاعلات القصص."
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
	const storyCount = items?.filter((i) => i.feed_type === "story_interaction").length ?? 0;
	const messageCount = items?.filter((i) => i.feed_type === "message").length ?? 0;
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
					children: "صندوق موحد"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-xs text-muted-foreground uppercase tracking-widest",
					children: "رسائل الإعلانات · تفاعلات القصص متوقفة مؤقتًا"
				})] })]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "flex gap-4 mb-6 text-xs",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-1.5 text-muted-foreground",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(MessageCircle, { className: "h-3.5 w-3.5 text-gold/70" }),
						messageCount,
						" messages"
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-1.5 text-muted-foreground",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(Film, { className: "h-3.5 w-3.5 text-gold/70" }),
						storyCount,
						" story interactions"
					]
				})]
			}),
			isLoading ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "flex items-center justify-center py-20",
				children: /* @__PURE__ */ import_jsx_runtime.jsx(LoaderCircle, { className: "h-6 w-6 animate-spin text-gold" })
			}) : error ? /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "text-center py-20 premium-card gold-border rounded-2xl",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-sm text-red-400",
					children: "Failed to load inbox. Please try again."
				})
			}) : !items || items.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "text-center py-20 premium-card gold-border rounded-2xl",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx(Inbox, { className: "h-10 w-10 mx-auto mb-3 text-gold/60" }), /* @__PURE__ */ import_jsx_runtime.jsx("p", {
					className: "text-muted-foreground text-sm",
					children: "لا توجد رسائل أو تفاعلات بعد."
				})]
			}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "space-y-2",
				children: items.map((item) => /* @__PURE__ */ import_jsx_runtime.jsx(UnifiedMessageItem, { item }, `${item.feed_type}-${item.item_id}`))
			})
		]
	});
}
export { UnifiedInboxPage as component };
