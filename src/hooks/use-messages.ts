import { useEffect, useState } from "react";
import { equalTo, onValue, orderByChild, query, ref } from "firebase/database";
import { realtimeDb } from "@/lib/firebase";

export type Message = {
  id: string;
  vehicleId: string;
  senderId: string;
  recipientId: string;
  body: string;
  createdAt: string | number;
  readAt?: string | number | null;
};

type MessageState = { uid: string; messages: Message[]; loading: boolean; error: boolean };

export function useMessages(uid?: string) {
  const [state, setState] = useState<MessageState | null>(null);

  useEffect(() => {
    if (!uid || !realtimeDb) return;
    const database = realtimeDb;
    let active = true;
    let failed = false;
    let sent: Record<string, Message> | null = null;
    let received: Record<string, Message> | null = null;
    const publish = () => {
      if (!active || failed || sent === null || received === null) return;
      const messages = Object.entries({ ...sent, ...received })
        .map(([id, value]) => ({ ...value, id }))
        .filter((message) => message.senderId === uid || message.recipientId === uid);
      setState({ uid, messages, loading: false, error: false });
    };
    setState({ uid, messages: [], loading: true, error: false });
    const fail = () => { failed = true; if (active) setState({ uid, messages: [], loading: false, error: true }); };
    const sentQuery = query(ref(database, "messages"), orderByChild("senderId"), equalTo(uid));
    const receivedQuery = query(ref(database, "messages"), orderByChild("recipientId"), equalTo(uid));
    const unsubscribeSent = onValue(sentQuery, (snapshot) => { sent = snapshot.val() || {}; publish(); }, fail);
    const unsubscribeReceived = onValue(receivedQuery, (snapshot) => { received = snapshot.val() || {}; publish(); }, fail);
    return () => { active = false; unsubscribeSent(); unsubscribeReceived(); };
  }, [uid]);

  if (!uid) return { messages: [] as Message[], loading: false, error: false };
  if (!realtimeDb) return { messages: [] as Message[], loading: false, error: true };
  return state?.uid === uid ? state : { messages: [] as Message[], loading: true, error: false };
}
