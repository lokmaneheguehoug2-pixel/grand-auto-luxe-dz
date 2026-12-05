import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { realtimeDb } from "@/lib/firebase";
import { ref, onValue, off, get } from "firebase/database";
import { useAuth } from "@/hooks/use-auth";

export type UnifiedInboxItem = {
  feed_type: "message" | "story_interaction";
  item_id: string;
  sender_id: string;
  recipient_id: string;
  body: string;
  vehicle_id: string | null;
  story_id: string | null;
  story_video_url: string | null;
  story_caption: string | null;
  interaction_type: string | null;
  read_at: string | null;
  created_at: string;
};

async function fetchUnifiedInbox(userId: string): Promise<UnifiedInboxItem[]> {
  if (!realtimeDb) return [];

  const [messagesSnap, storiesSnap] = await Promise.all([
    get(ref(realtimeDb, "messages")),
    get(ref(realtimeDb, "stories")),
  ]);

  const items: UnifiedInboxItem[] = [];

  if (messagesSnap.exists()) {
    const all = messagesSnap.val() as Record<string, any>;
    for (const [id, m] of Object.entries(all)) {
      if (!m || typeof m !== "object") continue;
      if (m.senderId !== userId && m.recipientId !== userId) continue;
      items.push({
        feed_type: "message",
        item_id: id,
        sender_id: String(m.senderId ?? ""),
        recipient_id: String(m.recipientId ?? ""),
        body: String(m.body ?? ""),
        vehicle_id: m.vehicleId ? String(m.vehicleId) : null,
        story_id: null,
        story_video_url: null,
        story_caption: null,
        interaction_type: null,
        read_at: m.readAt ? String(m.readAt) : null,
        created_at: String(m.createdAt ?? new Date(0).toISOString()),
      });
    }
  }

  if (storiesSnap.exists()) {
    const all = storiesSnap.val() as Record<string, any>;
    for (const [id, s] of Object.entries(all)) {
      if (!s || typeof s !== "object") continue;
      if (s.authorId !== userId) continue;
      const likedBy: string[] = Array.isArray(s.likedBy) ? s.likedBy.filter((x: unknown) => typeof x === "string") : [];

      for (const likerId of likedBy) {
        if (likerId === userId) continue;
        items.push({
          feed_type: "story_interaction",
          item_id: `${id}:${likerId}:like`,
          sender_id: likerId,
          recipient_id: userId,
          body: "liked your story",
          vehicle_id: s.vehicleId ? String(s.vehicleId) : null,
          story_id: id,
          story_video_url: s.videoUrl ? String(s.videoUrl) : null,
          story_caption: s.caption ? String(s.caption) : null,
          interaction_type: "like",
          read_at: null,
          created_at: String(s.createdAt ?? new Date(0).toISOString()),
        });
      }
    }
  }

  items.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  return items;
}

export function useUnifiedInbox() {
  const auth = useAuth();
  const user = auth?.user;
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["unified-inbox", user?.id],
    queryFn: () => fetchUnifiedInbox(user!.id),
    enabled: !!user?.id,
    staleTime: 30_000,
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    if (!user?.id || !realtimeDb) return;

    const messagesRef = ref(realtimeDb, "messages");
    const storiesRef = ref(realtimeDb, "stories");
    const handler = () => {
      queryClient.invalidateQueries({ queryKey: ["unified-inbox", user.id] });
    };
    onValue(messagesRef, handler);
    onValue(storiesRef, handler);

    return () => {
      off(messagesRef, "value", handler);
      off(storiesRef, "value", handler);
    };
  }, [user?.id, queryClient]);

  return query;
}
