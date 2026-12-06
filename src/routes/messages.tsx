import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useMessages } from "@/hooks/use-messages";
import { useAuth } from "@/hooks/use-auth";
import { ChatDialog } from "@/components/ChatDialog";
import { PremiumPaywallModal } from "@/components/PremiumPaywallModal";
import { Button } from "@/components/ui/button";
import { MessageCircle, Inbox, Lock, Send, Mail } from "lucide-react";

export const Route = createFileRoute("/messages")({
  head: () => ({ meta: [{ title: "Messages · GRAND Auto Luxe" }] }),
  component: MessagesPage,
});

type Thread = {
  vehicleId: string;
  otherId: string;
  lastBody: string;
  lastAt: string | number;
  unread: number;
  vehicleTitle?: string;
  otherName?: string;
};

function MessagesPage() {
  const auth = useAuth();
  const user = auth?.user;
  const loading = auth?.loading ?? true;
  const access = auth?.access ?? "locked";

  const [active, setActive] = useState<{ vehicleId: string; sellerId: string; title: string } | null>(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [messageFilter, setMessageFilter] = useState<"inbox" | "sent">("inbox");
  const { messages, loading: messagesLoading, error: messagesError } = useMessages(user?.uid);
  const threads = useMemo(() => {
    if (!user) return [];
    const map = new Map<string, Thread & { isSent: boolean }>();
    for (const m of messages) {
      const otherId = m.senderId === user.id ? m.recipientId : m.senderId;
      const key = `${m.vehicleId}|${otherId}`;
      const existing = map.get(key);
      const isUnread = !m.readAt && m.recipientId === user.id;
      if (!existing) {
        map.set(key, { vehicleId: m.vehicleId, otherId, lastBody: m.body, lastAt: m.createdAt, unread: isUnread ? 1 : 0, isSent: m.senderId === user.id, vehicleTitle: "إعلان سيارة", otherName: otherId });
      } else {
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

  if (loading) return <div className="py-20 text-center text-muted-foreground">Loading…</div>;
  if (!user) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        <Inbox className="h-10 w-10 mx-auto mb-3 text-gold" />
        <h1 className="font-display text-2xl mb-2">Sign in to view messages</h1>
        <Link to="/auth" className="text-gold underline">Sign in</Link>
      </div>
    );
  }

  if (access !== "active" && access !== "trial") {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        <Lock className="h-10 w-10 mx-auto mb-3 text-gold" />
        <h1 className="font-display text-2xl mb-2 gold-text">Premium Required</h1>
        <p className="text-sm text-muted-foreground mb-4">يجب تفعيل اشتراكك لاستخدام المحادثة الداخلية والتواصل مع البائعين.</p>
        <Button variant="gold" onClick={() => setShowPaywall(true)}>
          Activate Subscription
        </Button>
        <PremiumPaywallModal open={showPaywall} onOpenChange={setShowPaywall} />
      </div>
    );
  }

  const filteredThreads = threads.filter((t) => {
    if (messageFilter === "inbox") return !(t as any).isSent;
    return (t as any).isSent;
  });

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="h-10 w-10 rounded-lg gold-gradient grid place-items-center">
          <Inbox className="h-5 w-5 text-gold-foreground" />
        </div>
        <div>
          <h1 className="font-display text-3xl gold-text">صندوق الرسائل</h1>
          <p className="text-xs text-muted-foreground uppercase tracking-widest">All conversations · live</p>
        </div>
      </div>

      {/* Inbox / Sent sub-tabs */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setMessageFilter("inbox")}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition ${messageFilter === "inbox" ? "bg-gold text-gold-foreground" : "bg-charcoal text-muted-foreground border border-gold/20 hover:border-gold/40"}`}
        >
          <Mail className="h-4 w-4" /> الرسائل المستقبلة
        </button>
        <button
          onClick={() => setMessageFilter("sent")}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition ${messageFilter === "sent" ? "bg-gold text-gold-foreground" : "bg-charcoal text-muted-foreground border border-gold/20 hover:border-gold/40"}`}
        >
          <Send className="h-4 w-4" /> الرسائل المبعوثة
        </button>
      </div>

      {messagesError ? (
        <p role="alert" className="py-8 text-center text-destructive">تعذر تحميل الرسائل. تحقق من قواعد Firebase وحاول مجددًا.</p>
      ) : messagesLoading ? (
        <p className="py-8 text-center text-muted-foreground">جارٍ تحميل الرسائل…</p>
      ) : filteredThreads.length === 0 ? (
        <div className="text-center py-20 premium-card gold-border rounded-2xl">
          <MessageCircle className="h-10 w-10 mx-auto mb-3 text-gold/60" />
          <p className="text-muted-foreground text-sm">
            {messageFilter === "inbox" ? "لا توجد رسائل مستقبلة." : "لا توجد رسائل بعثت بها."}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filteredThreads.map((t) => (
            <button
              key={`${t.vehicleId}-${t.otherId}`}
              onClick={() => setActive({
                vehicleId: t.vehicleId,
                sellerId: t.otherId,
                title: t.vehicleTitle ?? "Conversation"
              })}
              className="w-full text-left premium-card rounded-xl p-4 hover:gold-border transition flex items-center gap-3"
            >
              <div className="h-11 w-11 rounded-full gold-gradient grid place-items-center text-gold-foreground font-bold shrink-0">
                {(t.otherName ?? "?").charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-semibold truncate">{t.otherName ?? "User"}</div>
                  <div className="text-[10px] text-muted-foreground shrink-0">
                    {new Date(t.lastAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="text-xs text-gold/80 truncate">{t.vehicleTitle}</div>
                <div className="text-sm text-muted-foreground truncate mt-0.5">{t.lastBody}</div>
              </div>
              {t.unread > 0 && (
                <div className="shrink-0 min-w-[22px] h-[22px] px-1.5 rounded-full bg-gold text-black text-[11px] font-bold grid place-items-center">
                  {t.unread > 9 ? "9+" : t.unread}
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {active && (
        <ChatDialog
          vehicleId={active.vehicleId}
          sellerId={active.sellerId}
          vehicleTitle={active.title}
          autoOpen
          onClose={() => setActive(null)}
        />
      )}
    </div>
  );
}
