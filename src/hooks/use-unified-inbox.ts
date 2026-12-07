import { useAuth } from "@/hooks/use-auth";
import { useMessages } from "@/hooks/use-messages";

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

export function useUnifiedInbox() {
  const { user } = useAuth();
  const { messages, loading, error } = useMessages(user?.uid);
  const items: UnifiedInboxItem[] = messages
    .filter((message) => message.recipientId === user?.uid)
    .map((message): UnifiedInboxItem => ({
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
      created_at: new Date(message.createdAt).toISOString(),
    }))
    .sort((a, b) => b.created_at.localeCompare(a.created_at));
  return { data: items, isLoading: loading, error };
}
