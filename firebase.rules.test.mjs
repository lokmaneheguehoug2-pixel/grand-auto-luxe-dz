import { after, before, beforeEach, test } from "node:test";
import { readFile } from "node:fs/promises";
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} from "@firebase/rules-unit-testing";
import firebase from "firebase/compat/app";
import "firebase/compat/database";

let env;
const projectId = "demo-grand-auto-luxe";
const timestamp = firebase.database.ServerValue.TIMESTAMP;
const auth = (uid, claims = {}) =>
  env
    .authenticatedContext(uid, {
      firebase: { sign_in_provider: "password" },
      ...claims,
    })
    .database();
const anonymous = (uid) =>
  env
    .authenticatedContext(uid, { firebase: { sign_in_provider: "anonymous" } })
    .database();
const trial = () => ({
  is_banned: false,
  phone: "0123456789",
  subscription_status: "trial",
  trial_started_at: Date.now(),
});
const message = (
  id,
  senderId = "buyer",
  recipientId = "seller",
  vehicleId = "car",
) => ({
  id,
  senderId,
  recipientId,
  vehicleId,
  body: "Hello",
  createdAt: timestamp,
});
const vehicle = (id = "new-car") => ({
  id,
  sellerId: "seller",
  brand: "Brand",
  model: "Model",
  year: 2020,
  mileage: 100,
  fuel_type: "petrol",
  transmission: "manual",
  wilaya: "Alger",
  phone: "0123456789",
  description: "Nice car",
  condition: "used",
  documents_status: "clean",
  paint_condition: "original",
  images: ["https://example.com/car.jpg"],
  price_type: "fixed",
  fixed_price: 10000,
  status: "pending",
  created_at: timestamp,
});
const reel = (id = "new-reel", authorId = "seller") => ({
  id,
  authorId,
  authorPhone: "0123456789",
  videoUrl: "https://res.cloudinary.com/demo/video/upload/sample.mp4",
  likesCount: 0,
  viewsCount: 0,
  createdAt: timestamp,
  status: "pending",
});

before(async () => {
  env = await initializeTestEnvironment({
    projectId,
    database: {
      rules: await readFile(
        new URL("./database.rules.json", import.meta.url),
        "utf8",
      ),
    },
  });
});
after(async () => {
  if (env) await env.cleanup();
});
beforeEach(async () => {
  await env.clearDatabase();
  await env.withSecurityRulesDisabled(async (context) => {
    await context
      .database()
      .ref()
      .set({
        users: {
          admin: { ...trial(), role: "admin" },
          buyer: trial(),
          seller: trial(),
          stranger: trial(),
          banned: { ...trial(), is_banned: true },
          expired: { ...trial(), trial_started_at: Date.now() - 4 * 86400000 },
        },
        vehicles: {
          car: { id: "car", sellerId: "seller", status: "active" },
          pending: { ...vehicle("pending"), created_at: Date.now() },
        },
        messages: {
          existing: { ...message("existing"), createdAt: Date.now() },
        },
      });
  });
});

test("public can read listings, but not messages or private users", async () => {
  const db = env.unauthenticatedContext().database();
  await assertSucceeds(db.ref("vehicles").get());
  await assertFails(db.ref("messages/existing").get());
  await assertFails(db.ref("users/seller").get());
});

test("reels allow public reads, owner creation and limited owner updates", async () => {
  const seller = auth("seller");
  await assertSucceeds(
    seller.ref("reels/new-reel").set(reel("new-reel", "seller")),
  );
  await assertSucceeds(
    seller.ref("reels/new-reel/caption").set("Updated caption"),
  );
  await assertFails(seller.ref("reels/new-reel/status").set("active"));
  await assertFails(seller.ref("reels/new-reel/authorId").set("buyer"));
  await assertFails(seller.ref("reels/new-reel/likesCount").set(500));
  await assertSucceeds(seller.ref("reels/new-reel/viewsCount").set(1));
  await assertSucceeds(seller.ref("reels/new-reel/likedBy/seller").set(true));
  await assertFails(seller.ref("reels/new-reel/likedBy/buyer").set(true));
  await assertFails(auth("buyer").ref("reels/new-reel").remove());
  await assertSucceeds(seller.ref("reels/new-reel").remove());
  await assertSucceeds(
    env.unauthenticatedContext().database().ref("reels").get(),
  );
  await assertFails(
    anonymous("seller").ref("reels/anon-reel").set(reel("anon-reel", "seller")),
  );
  await assertFails(
    auth("expired")
      .ref("reels/expired-reel")
      .set(reel("expired-reel", "expired")),
  );
  await assertFails(
    auth("banned").ref("reels/banned-reel").set(reel("banned-reel", "banned")),
  );
});

test("admin claim can moderate and delete reels", async () => {
  await assertSucceeds(
    auth("admin", { admin: true })
      .ref("reels/new-reel")
      .set(reel("new-reel", "seller")),
  );
  await assertSucceeds(
    auth("admin", { admin: true }).ref("reels/new-reel/status").set("active"),
  );
  await assertSucceeds(
    auth("admin", { admin: true }).ref("reels/new-reel").remove(),
  );
  await assertFails(auth("admin").ref("reels/new-reel/status").set("active"));
});

test("only a non-anonymous administrator can access private root data", async () => {
  await assertSucceeds(auth("admin", { admin: true }).ref("users").get());
  await assertFails(auth("stranger").ref("users").get());
  await assertFails(anonymous("admin").ref("users").get());
});

test("legacy account archives are restricted to active administrators", async () => {
  const publicDb = env.unauthenticatedContext().database();
  await assertFails(publicDb.ref("legacyUsers").get());
  await assertFails(auth("seller").ref("legacyUsers").get());
  await assertSucceeds(auth("admin", { admin: true }).ref("legacyUsers").get());
  await assertFails(
    auth("seller").ref("legacyUsers/legacy-key").set({ phone: "hidden" }),
  );
});

test("administrator access requires an active administrator record", async () => {
  await env.withSecurityRulesDisabled(async (context) => {
    await context.database().ref("users/admin/role").set("user");
  });
  await assertFails(auth("admin", { admin: true }).ref("users").get());
  await assertFails(
    auth("admin", { admin: true }).ref("vehicles/pending/status").set("active"),
  );
  await env.withSecurityRulesDisabled(async (context) => {
    await context
      .database()
      .ref("users/admin")
      .update({ role: "admin", is_banned: true });
  });
  await assertFails(auth("admin", { admin: true }).ref("users").get());
  await assertFails(
    auth("admin", { admin: true }).ref("vehicles/pending/status").set("active"),
  );
});

test("expired users can still read their own profile", async () => {
  await assertSucceeds(auth("expired").ref("users/expired").get());
});

test("messages are visible only to participants with scoped queries", async () => {
  const buyer = auth("buyer");
  const seller = auth("seller");
  await assertSucceeds(buyer.ref("messages/existing").get());
  await assertSucceeds(
    seller.ref("messages").orderByChild("recipientId").equalTo("seller").get(),
  );
  await assertSucceeds(
    buyer.ref("messages").orderByChild("senderId").equalTo("buyer").get(),
  );
  await assertFails(buyer.ref("messages").get());
  await assertFails(auth("stranger").ref("messages/existing").get());
  await assertFails(
    auth("stranger")
      .ref("messages")
      .orderByChild("senderId")
      .equalTo("buyer")
      .get(),
  );
  await assertFails(auth("banned").ref("messages/existing").get());
  await assertFails(anonymous("buyer").ref("messages/existing").get());
});

test("valid buyer and seller can message about an active vehicle", async () => {
  await assertSucceeds(
    auth("buyer").ref("messages/buyer-message").set(message("buyer-message")),
  );
  await assertSucceeds(
    auth("seller")
      .ref("messages/seller-message")
      .set(message("seller-message", "seller", "buyer")),
  );
});

test("message creation rejects impersonation, strangers, banned users and expired subscriptions", async () => {
  await assertFails(
    auth("stranger").ref("messages/spoof").set(message("spoof")),
  );
  await assertFails(
    auth("buyer")
      .ref("messages/unrelated")
      .set(message("unrelated", "buyer", "stranger")),
  );
  await assertFails(
    auth("buyer")
      .ref("messages/inactive")
      .set(message("inactive", "buyer", "seller", "pending")),
  );
  await assertFails(
    auth("banned")
      .ref("messages/banned")
      .set(message("banned", "banned", "seller")),
  );
  await assertFails(
    auth("expired")
      .ref("messages/expired")
      .set(message("expired", "expired", "seller")),
  );
  await assertFails(
    anonymous("buyer").ref("messages/anon").set(message("anon")),
  );
  await assertFails(
    auth("buyer")
      .ref("messages/extra")
      .set({ ...message("extra"), role: "admin" }),
  );
});

test("only the recipient can mark a message read, and messages cannot be edited", async () => {
  await assertFails(
    auth("buyer").ref("messages/existing/readAt").set(timestamp),
  );
  await assertFails(
    auth("stranger").ref("messages/existing/readAt").set(timestamp),
  );
  await assertFails(auth("buyer").ref("messages/existing/body").set("Changed"));
  await assertFails(auth("seller").ref("messages/existing").remove());
  await assertSucceeds(
    auth("seller").ref("messages/existing/readAt").set(timestamp),
  );
  await assertFails(
    auth("seller").ref("messages/existing/readAt").set(timestamp),
  );
});

test("eligible owners can create and edit pending listings, not grant moderation privileges", async () => {
  const seller = auth("seller");
  await assertSucceeds(seller.ref("vehicles/new-car").set(vehicle()));
  await assertSucceeds(
    seller.ref("vehicles/new-car/model").set("Updated model"),
  );
  await assertSucceeds(
    seller.ref("vehicles/new-car/starting_price").set(12000),
  );
  await assertSucceeds(
    seller.ref("vehicles/new-car/starting_price").set(12000),
  );
  await assertFails(seller.ref("vehicles/new-car/status").set("active"));
  await assertFails(seller.ref("vehicles/new-car/sellerId").set("buyer"));
  await assertFails(seller.ref("vehicles/new-car/isPinned").set(true));
  await assertFails(
    auth("buyer").ref("vehicles/new-car/model").set("Hijacked"),
  );
  await assertFails(
    anonymous("seller").ref("vehicles/anon-car").set(vehicle("anon-car")),
  );
  await assertSucceeds(seller.ref("vehicles/new-car").remove());
});

test("registration allows only a new user's own trial profile", async () => {
  const newcomer = auth("newcomer");
  const profile = {
    id: "newcomer",
    first_name: "New",
    last_name: "User",
    phone: "0123456789",
    role: "user",
    is_banned: false,
    subscription_status: "trial",
    trial_started_at: timestamp,
    created_at: timestamp,
  };
  await assertFails(
    newcomer.ref("users/newcomer").set({ ...profile, role: "admin" }),
  );
  await assertFails(
    newcomer
      .ref("users/newcomer")
      .set({ ...profile, subscription_status: "active" }),
  );
  await assertFails(newcomer.ref("users/another").set(profile));
  await assertSucceeds(newcomer.ref("users/newcomer").set(profile));
  await assertSucceeds(
    newcomer
      .ref("publicProfiles/newcomer")
      .set({ first_name: "New", last_name: "User", phone: "0123456789" }),
  );
  await assertFails(newcomer.ref("users/newcomer").set(profile));
});

test("listing creation rejects expired users, ownership spoofing and unsafe URLs", async () => {
  await assertFails(auth("buyer").ref("vehicles/spoof").set(vehicle("spoof")));
  await assertFails(
    auth("expired")
      .ref("vehicles/expired")
      .set({ ...vehicle("expired"), sellerId: "expired" }),
  );
  await assertFails(
    auth("seller")
      .ref("vehicles/unsafe")
      .set({ ...vehicle("unsafe"), images: ["javascript:alert(1)"] }),
  );
  await assertFails(
    auth("seller")
      .ref("vehicles/unsafe-video")
      .set({
        ...vehicle("unsafe-video"),
        video_url: "http://example.com/video",
      }),
  );
});

test("user cannot change role, ban or subscription and admin can moderate", async () => {
  const seller = auth("seller");
  await assertFails(seller.ref("users/seller/role").set("admin"));
  await assertFails(seller.ref("users/seller/is_banned").set(false));
  await assertFails(
    seller.ref("users/seller/subscription_status").set("active"),
  );
  await assertSucceeds(
    auth("admin", { admin: true }).ref("vehicles/pending/status").set("active"),
  );
  await assertFails(
    auth("stranger").ref("vehicles/pending/status").set("active"),
  );
});
