import "../_libs/firebase.mjs";
import { a as onValue, i as off, l as ref, n as get, p as set, s as push } from "../_libs/@firebase/database+[...].mjs";
import { P as realtimeDb } from "./router-DYyjCDg-.mjs";
// node_modules/.nitro/vite/services/ssr/assets/vehicle-engagement-QQ1NH8vT.js
var pendingViewWrites = /* @__PURE__ */ new Map();
var viewedInMemory = /* @__PURE__ */ new Set();
function requireDatabase() {
	if (!realtimeDb) throw new Error("Firebase Realtime Database is not configured");
	return realtimeDb;
}
function parseComments(value) {
	if (!value || typeof value !== "object") return [];
	return Object.entries(value).flatMap(([id, raw]) => {
		if (!raw || typeof raw !== "object") return [];
		const item = raw;
		const text = typeof item.text === "string" ? item.text.trim() : "";
		if (!text) return [];
		return [{
			id,
			text,
			authorId: typeof item.authorId === "string" ? item.authorId : "",
			createdAt: typeof item.createdAt === "string" ? item.createdAt : ""
		}];
	}).sort((a, b) => a.createdAt.localeCompare(b.createdAt));
}
function subscribeAllVehicleComments(onComments, onError) {
	if (!realtimeDb) {
		onError(/* @__PURE__ */ new Error("Firebase Realtime Database is not configured"));
		return () => void 0;
	}
	const commentsRef = ref(realtimeDb, "vehicle_comments");
	const listener = (snapshot) => {
		const raw = snapshot.val();
		const next = {};
		if (raw && typeof raw === "object") Object.entries(raw).forEach(([vehicleId, value]) => {
			next[vehicleId] = parseComments(value);
		});
		onComments(next);
	};
	onValue(commentsRef, listener, onError);
	return () => off(commentsRef, "value", listener);
}
function subscribeVehicleComments(vehicleId, onComments, onError) {
	if (!realtimeDb) {
		onError(/* @__PURE__ */ new Error("Firebase Realtime Database is not configured"));
		return () => void 0;
	}
	const commentsRef = ref(realtimeDb, `vehicle_comments/${vehicleId}`);
	const listener = (snapshot) => {
		onComments(parseComments(snapshot.val()));
	};
	onValue(commentsRef, listener, onError);
	return () => off(commentsRef, "value", listener);
}
async function addVehicleComment(vehicleId, authorId, text) {
	const database = requireDatabase();
	const normalizedText = text.trim();
	if (!vehicleId || !authorId || !normalizedText) throw new Error("A vehicle, author, and comment are required");
	const commentRef = push(ref(database, `vehicle_comments/${vehicleId}`));
	if (!commentRef.key) throw new Error("Firebase could not allocate a comment ID");
	const comment = {
		id: commentRef.key,
		text: normalizedText,
		authorId,
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	};
	await set(commentRef, {
		text: comment.text,
		authorId: comment.authorId,
		createdAt: comment.createdAt
	});
	return comment;
}
async function readVehicleLikeState(vehicleId, uid) {
	const database = requireDatabase();
	const raw = (await get(ref(database, `vehicleLikes/${vehicleId}`))).val();
	const users = raw && typeof raw === "object" ? Object.keys(raw) : [];
	return {
		count: users.length,
		liked: users.includes(uid)
	};
}
async function readVehicleFavoriteState(vehicleId, uid) {
	const database = requireDatabase();
	return (await get(ref(database, `vehicleFavorites/${vehicleId}/${uid}`))).exists();
}
async function recordVehicleViewOnce(vehicleId, viewerId) {
	const database = requireDatabase();
	const key = `${viewerId}:${vehicleId}`;
	const storageKey = `grand-auto-luxe-viewed:${key}`;
	const alreadyViewed = () => {
		if (viewedInMemory.has(key)) return true;
		if (typeof window === "undefined") return false;
		try {
			return window.sessionStorage.getItem(storageKey) === "1";
		} catch {
			return false;
		}
	};
	if (alreadyViewed()) return false;
	const pending = pendingViewWrites.get(key);
	if (pending) {
		await pending;
		return false;
	}
	const write = (async () => {
		if (alreadyViewed()) return false;
		const viewRef = push(ref(database, "vehicle_views"));
		await set(viewRef, {
			vehicle_id: vehicleId,
			viewer_id: viewerId,
			created_at: (/* @__PURE__ */ new Date()).toISOString()
		});
		viewedInMemory.add(key);
		if (typeof window !== "undefined") try {
			window.sessionStorage.setItem(storageKey, "1");
		} catch {}
		return true;
	})();
	pendingViewWrites.set(key, write);
	try {
		return await write;
	} finally {
		pendingViewWrites.delete(key);
	}
}
export { subscribeAllVehicleComments as a, recordVehicleViewOnce as i, readVehicleFavoriteState as n, subscribeVehicleComments as o, readVehicleLikeState as r, addVehicleComment as t };
