import { createFileRoute, Link } from "@tanstack/react-router";
import { Component, useState, useMemo, useEffect, useCallback, useRef } from "react";
import type { ReactNode, MouseEvent } from "react";
import { ref, set, remove, onValue, off } from "firebase/database";
import { auth as firebaseAuth, FIREBASE_DATABASE_URL, getFirebaseActorId, realtimeDb } from "@/lib/firebase";
import { WILAYAS, BRANDS } from "@/lib/wilayas";
import { formatDZD, formatDZDArabic } from "@/lib/format";
import { calculateDeal } from "@/lib/pricing";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Search, MapPin, Play, Grid3x2 as Grid3X3, Film, Heart, Eye, Star, TrendingDown, Bookmark, Pin, Bell, MessageCircle } from "lucide-react";
import { Countdown } from "@/components/Countdown";
import { compareStore, useCompare } from "@/lib/compare";
import { useAuth } from "@/hooks/use-auth";
import { StoriesStrip } from "@/components/StoriesStrip";
import { toast } from "sonner";
import { ShareButton } from "@/components/ShareButton";
import { AnalyzeWithGrandouButton } from "@/components/AnalyzeWithGrandouButton";
import { demoKeys, useDemoSet } from "@/lib/demo-state";
import { getFirebaseStore, normalizeVehicleImages } from "@/lib/firebase-data";
import { addVehicleComment, readVehicleFavoriteState, readVehicleLikeState, recordVehicleViewOnce, subscribeAllVehicleComments, type VehicleComment } from "@/lib/vehicle-engagement";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "GRAND Auto Luxe — Premium Algerian Vehicle Marketplace" },
      { name: "description", content: "Browse vehicle listings across Algeria, compare available details and contact sellers directly." }
    ],
  }),
  component: Home,
});

type Vehicle = {
  id: string;
  title?: string;
  description?: string;
  brand: string;
  model: string;
  year: number;
  mileage: number;
  fuel_type: string;
  transmission: string;
  wilaya: string;
  phone: string;
  images: string[];
  photos?: unknown;
  image_urls?: unknown;
  image_url?: unknown;
  image?: unknown;
  thumbnail_url?: unknown;
  video_url: string | null;
  price_type: "fixed" | "auction";
  fixed_price: number | null;
  starting_price: number | null;
  current_highest_bid: number | null;
  auction_ends_at: string | null;
  status: string;
  created_at: string;
  previous_price?: number | null;
  pinned?: boolean;
  condition?: string;
  documents_status?: string;
  original_color?: string;
  paint_condition?: string;
  inquiry_count?: number;
  views?: number;
  likes?: number;
  comments?: number;
  comments_count?: number;
};

type LikeData = Record<string, { count: number; liked: boolean }>;
type FavoriteData = Record<string, boolean>;
type ViewData = Record<string, number>;

type MaybeVehicle = Vehicle | null | undefined;
type FeedComment = VehicleComment;

function isValidVehicle(value: MaybeVehicle): value is Vehicle {
  return Boolean(value && typeof value === "object" && typeof value.id === "string" && value.id.length > 0);
}

function priceOf(v: Vehicle): number {
  return v.price_type === "fixed" ? (v.fixed_price ?? 0) : (v.current_highest_bid ?? v.starting_price ?? 0);
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function seededShuffle<T>(arr: T[], seed: string): T[] {
  if (arr.length <= 1) return [...arr];
  const copy = [...arr];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0;
  }
  for (let i = copy.length - 1; i > 0; i--) {
    hash = (hash * 9301 + 49297) % 233280;
    const j = Math.floor((hash / 233280) * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

class VehicleRenderBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error("[v0] Skipping corrupted vehicle card", error);
  }

  render() {
    if (this.state.hasError) {
      return <div className="min-h-48 rounded-xl border border-border/50 bg-charcoal/60" aria-label="Vehicle unavailable" />;
    }
    return this.props.children;
  }
}

type HomeErrorBoundaryState = {
  error: Error | null;
  retryKey: number;
  retryAttempts: number;
};

class HomeErrorBoundary extends Component<{ children: (retryKey: number) => ReactNode }, HomeErrorBoundaryState> {
  state: HomeErrorBoundaryState = { error: null, retryKey: 0, retryAttempts: 0 };

  static getDerivedStateFromError(error: Error): Partial<HomeErrorBoundaryState> {
    return { error };
  }

  componentDidCatch(error: Error) {
    console.error("EXACT RUNTIME ERROR:", error);
    if (this.state.retryAttempts < 2) {
      window.setTimeout(() => {
        this.setState((state) => ({
          error: null,
          retryKey: state.retryKey + 1,
          retryAttempts: state.retryAttempts + 1,
        }));
      }, 120);
    }
  }

  render() {
    if (!this.state.error) return this.props.children(this.state.retryKey);

    return (
      <main className="min-h-screen bg-background px-4 py-10 text-foreground">
        <section className="mx-auto max-w-md rounded-xl border border-red-500/30 bg-charcoal p-6 text-center shadow-lg sm:p-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-red-400">GRAND Auto Luxe</p>
          <h1 className="mb-3 text-2xl font-bold text-foreground">حدث خطأ مؤقت</h1>
          <p className="mb-6 text-sm text-muted-foreground">تعذر تحميل الصفحة. حاول مرة أخرى.</p>
          <div className="flex justify-center gap-3">
            <button type="button" onClick={() => this.setState((state) => ({ error: null, retryKey: state.retryKey + 1, retryAttempts: 0 }))} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">إعادة المحاولة</button>
            <a href="/" className="rounded-md border border-input px-4 py-2 text-sm font-medium">الرئيسية</a>
          </div>
        </section>
      </main>
    );
  }
}

function Home() {
  return (
    <HomeErrorBoundary>
      {(retryKey) => <HomeContent key={retryKey} />}
    </HomeErrorBoundary>
  );
}

function SoldOverlay() {
  return (
    <div className="absolute inset-0 grid place-items-center bg-black/55 backdrop-blur-[2px] z-10 pointer-events-none">
      <div className="rotate-[-12deg] border-2 border-gold bg-gold/20 backdrop-blur-md px-6 py-2 rounded-md gold-glow">
        <div className="font-display text-2xl gold-shine font-bold tracking-widest">SOLD</div>
        <div className="text-[10px] text-gold text-center tracking-[0.3em]">مباع</div>
      </div>
    </div>
  );
}

function DealBadge({ vehicle: v, allVehicles }: { vehicle: Vehicle; allVehicles: Vehicle[] }) {
  const safeVehicle = isValidVehicle(v) ? v : null;
  const safeVehicles = (Array.isArray(allVehicles) ? allVehicles : []).filter(isValidVehicle);
  if (!safeVehicle) return null;
  const deal = calculateDeal(priceOf(safeVehicle), safeVehicle.brand, safeVehicle.model, safeVehicle.year, safeVehicles);
  if (!deal) return null;
  return (
    <div className={`inline-flex items-center gap-0.5 text-[9px] px-1.5 py-0.5 rounded-full border ${deal.badgeClass}`} title={deal.tooltip}>
      {deal.rating === "great" && <Star className="h-2.5 w-2.5" />}
      {deal.label}
    </div>
  );
}

function PriceDropTag({ vehicle: v }: { vehicle: Vehicle }) {
  if (!isValidVehicle(v)) return null;
  const price = priceOf(v);
  const hasDrop = v.previous_price && v.previous_price > price;
  if (!hasDrop) return null;
  const savings = v.previous_price! - price;
  return (
    <div className="flex items-center gap-1 text-[9px] text-green-400">
      <TrendingDown className="h-2.5 w-2.5" />
      <span className="line-through text-muted-foreground">{formatDZD(v.previous_price)}</span>
      <span>→ {formatDZD(price)}</span>
      <span className="text-green-400 font-medium">Save {formatDZD(savings)}</span>
    </div>
  );
}

function HomeContent() {
  const [filters, setFilters] = useState({
    q: "",
    brand: "all",
    fuel: "all",
    trans: "all",
    wilaya: "all",
    min: "",
    max: "",
    year: "",
    sort: "newest"
  });

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [vehiclesError, setVehiclesError] = useState(false);
  const [vehiclesRetryKey, setVehiclesRetryKey] = useState(0);
  const auth = useAuth();
  const [guestId] = useState(() => {
    if (typeof window === "undefined") return "guest-preview";
    const key = "grand-auto-luxe-guest-id";
    try {
      const existing = window.localStorage.getItem(key);
      if (existing) return existing;
      const created = `guest-${crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`}`;
      window.localStorage.setItem(key, created);
      return created;
    } catch {
      return `guest-${Date.now()}-${Math.random()}`;
    }
  });
  const userId = auth?.user?.id ?? auth?.user?.phone ?? guestId;
  const [firebaseActorId, setFirebaseActorId] = useState(firebaseAuth?.currentUser?.uid ?? "");
  const [likeData, setLikeData] = useState<LikeData>({});
  const [favorites, setFavorites] = useState<FavoriteData>({});
  const [viewData, setViewData] = useState<ViewData>({});
  const [viewsLoaded, setViewsLoaded] = useState(false);
  const [localPinned] = useDemoSet(demoKeys.pinned);
  const [localAlerts, toggleLocalAlert] = useDemoSet(demoKeys.alerts);
  const [commentVehicleId, setCommentVehicleId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState("");
  const [commentSubmitting, setCommentSubmitting] = useState(false);
  const [comments, setComments] = useState<Record<string, FeedComment[]>>({});
  const shuffleSeed = useRef<string>("");
  const feedSettledRef = useRef(true);

  useEffect(() => {

    // Safety net: never leave the feed skeleton hanging if Firebase connects
    // but neither a value nor an error event settles within 12 seconds.
    feedSettledRef.current = false;
    const feedTimeoutId = window.setTimeout(() => {
      if (!feedSettledRef.current) {
        setVehicles([]);
        setVehiclesError(true);
        setLoading(false);
      }
    }, 12000);
    const markFeedSettled = () => {
      feedSettledRef.current = true;
      window.clearTimeout(feedTimeoutId);
    };

    const handleSnapshot = (data: unknown) => {
      try {
        if (!data || typeof data !== "object") {
          setVehicles([]);
          setVehiclesError(false);
          return;
        }

        const rows: Record<string, unknown>[] = [];
        const collectRows = (value: unknown, fallbackId?: string) => {
          if (!value || typeof value !== "object") return;
          if (Array.isArray(value)) { value.forEach((item, index) => collectRows(item, String(index))); return; }
          const record = value as Record<string, unknown>;
          const looksLikeVehicle = ["brand", "model", "make", "price", "fixed_price", "photos", "images", "image_urls", "image", "title", "description", "vehicle_title"].some((key) => key in record);
          if (looksLikeVehicle) rows.push({ ...record, id: record.id ?? fallbackId });
          else Object.entries(record).forEach(([id, child]) => collectRows(child, id));
        };
        collectRows(data);
        const list: Vehicle[] = rows
          .filter((raw) => Boolean(raw && typeof raw === "object"))
          .map((raw) => {
            const v = raw as Record<string, unknown>;
            const id = String(v.id);
            const images = normalizeVehicleImages(v.images, v.photos, v.image_urls, v.image, v.image_url, v.thumbnail_url);
            const videoUrl = typeof v.video_url === "string" && v.video_url.length > 0 ? v.video_url : null;
            return {
              id,
              title: typeof v.title === "string" && v.title.trim() ? v.title : typeof v.vehicle_title === "string" && v.vehicle_title.trim() ? v.vehicle_title : undefined,
              description: typeof v.description === "string" && v.description.trim() ? v.description : undefined,
              brand: typeof v.brand === "string" ? v.brand : typeof v.make === "string" ? v.make : "Unknown",
              model: typeof v.model === "string" ? v.model : typeof v.name === "string" ? v.name : "Vehicle",
              year: Number.isFinite(Number(v.year)) ? Number(v.year) : 0,
              mileage: Number.isFinite(Number(v.mileage)) ? Number(v.mileage) : 0,
              fuel_type: typeof v.fuel_type === "string" ? v.fuel_type : "Unknown",
              transmission: typeof v.transmission === "string" ? v.transmission : "Unknown",
              wilaya: typeof v.wilaya === "string" ? v.wilaya : "Algeria",
              phone: typeof v.phone === "string" ? v.phone : "",
              images,
              photos: v.photos,
              image_urls: v.image_urls,
              image_url: typeof v.image_url === "string" ? v.image_url : undefined,
              thumbnail_url: typeof v.thumbnail_url === "string" ? v.thumbnail_url : undefined,
              video_url: videoUrl,
              price_type: v.price_type === "auction" ? "auction" : "fixed",
              fixed_price: Number.isFinite(Number(v.fixed_price ?? v.price)) ? Number(v.fixed_price ?? v.price) : null,
              starting_price: Number.isFinite(Number(v.starting_price)) ? Number(v.starting_price) : null,
              current_highest_bid: Number.isFinite(Number(v.current_highest_bid)) ? Number(v.current_highest_bid) : null,
              auction_ends_at: typeof v.auction_ends_at === "string" ? v.auction_ends_at : null,
              status: typeof v.status === "string" ? v.status : "active",
              created_at: typeof v.created_at === "string" ? v.created_at : new Date().toISOString(),
              previous_price: Number.isFinite(Number(v.previous_price)) ? Number(v.previous_price) : null,
              pinned: v.isPinned === true || v.pinned === true || localPinned.has(id),
              condition: typeof v.condition === "string" ? v.condition : undefined,
              documents_status: typeof v.documents_status === "string" ? v.documents_status : undefined,
              original_color: typeof v.original_color === "string" ? v.original_color : undefined,
              paint_condition: typeof v.paint_condition === "string" ? v.paint_condition : undefined,
  inquiry_count: Number(v.inquiry_count) || 0,
  views: Number(v.views) || 0,
  likes: Number(v.likes) || 0,
  comments: Number(v.comments) || 0,
  comments_count: Number(v.comments_count) || 0,
            } satisfies Vehicle;
          })
          .filter((vehicle) => {
            const status = String(vehicle.status ?? "").toLowerCase();
            return !status || ["active", "sold", "published", "available", "approved"].includes(status);
          });

        setVehiclesError(false);
        setVehicles(list);
      } catch (error) {
        console.error("[v0] Failed to sanitize Firebase vehicles", error);
        setVehiclesError(true);
        setVehicles([]);
      } finally {
        markFeedSettled();
        setLoading(false);
      }
    };

    let cancelled = false;
    const loadRestVehicles = async () => {
      for (const path of ["vehicles", "listings", "advertisements", "cars"]) {
        try {
          const response = await fetch(`${FIREBASE_DATABASE_URL}/${path}.json`);
          if (!response.ok) continue;
            const data = await response.json();
            if (data && typeof data === "object" && Object.keys(data).length > 0) {
            if (!cancelled) handleSnapshot(data);
            return true;
          }
        } catch (error) {
          console.warn("[v0] Firebase REST feed failed", error);
        }
      }
      return false;
    };
    void loadRestVehicles();

    if (realtimeDb && !firebaseAuth?.currentUser?.uid) {
      void getFirebaseActorId()
        .then((actorId) => {
          if (!cancelled) setFirebaseActorId(actorId);
        })
        .catch((error) => {
          console.warn("[v0] Firebase sign-in failed", error);
          if (cancelled) return;
          markFeedSettled();
          setVehicles([]);
          setVehiclesError(true);
          setLoading(false);
        });
      return () => { cancelled = true; };
    }

    const currentActorId = firebaseAuth?.currentUser?.uid;
    if (currentActorId && firebaseActorId !== currentActorId) setFirebaseActorId(currentActorId);

    if (!realtimeDb) {
      const loadFromFirebase = async () => {
        const client = getFirebaseStore();
        if (!client) {
          for (const path of ["vehicles", "listings", "advertisements", "cars"]) {
            try {
              const response = await fetch(`${FIREBASE_DATABASE_URL}/${path}.json`);
              if (!response.ok) continue;
              const data = await response.json();
              if (data && typeof data === "object" && Object.keys(data).length > 0) {
                if (!cancelled) handleSnapshot(data);
                return;
              }
            } catch (error) {
              console.warn("[v0] Firebase REST fallback failed", error);
            }
          }
          if (!cancelled) { markFeedSettled(); setVehicles([]); setVehiclesError(true); setLoading(false); }
          return;
        }
        const { data, error } = await client.from("vehicles").select("*").in("status", ["active", "sold"]).order("created_at", { ascending: false });
        if (cancelled) return;
        if (error) {
          console.warn("[v0] Firebase vehicle feed unavailable", error.message);
          markFeedSettled();
          setVehicles([]); setVehiclesError(true); setLoading(false);
          return;
        }
        handleSnapshot(data ?? []);
      };
      void loadFromFirebase();
      return () => { cancelled = true; };
    }
  const database = realtimeDb;
  if (!database) return;
  const vehiclePaths = ["vehicles", "listings", "advertisements", "cars"];
  const initializedPaths = new Set<string>();
  let hasFeedData = false;
  let primaryFeedUnavailable = false;
  const finishEmptyFeed = () => {
    if (hasFeedData || initializedPaths.size !== vehiclePaths.length) return;
    if (primaryFeedUnavailable) {
      setVehicles([]);
      setVehiclesError(true);
      setLoading(false);
      return;
    }
    handleSnapshot({});
  };
  const handles = vehiclePaths.map((path) => {
    const vehiclesRef = ref(database, path);
    const handleValue = (snapshot: { val: () => unknown }) => {
      const value = snapshot.val();
      initializedPaths.add(path);
      if (value && typeof value === "object" && Object.keys(value as Record<string, unknown>).length > 0) {
        hasFeedData = true;
        handleSnapshot(value);
      } else {
        finishEmptyFeed();
      }
    };
    const handleError = (error: Error) => {
      console.warn(`[v0] Firebase ${path} unavailable`, error.message);
      if (path === "vehicles") primaryFeedUnavailable = true;
      void fetch(`${FIREBASE_DATABASE_URL}/${path}.json`)
        .then((response) => response.ok ? response.json() : null)
        .then((value) => {
          initializedPaths.add(path);
          if (value && typeof value === "object" && Object.keys(value as Record<string, unknown>).length > 0) {
            hasFeedData = true;
            handleSnapshot(value);
          } else {
            finishEmptyFeed();
          }
        })
        .catch((fallbackError) => {
          console.warn("[v0] Firebase REST fallback failed", fallbackError);
          initializedPaths.add(path);
          finishEmptyFeed();
        });
    };
    onValue(vehiclesRef, handleValue, handleError);
    return () => off(vehiclesRef, "value", handleValue);
  });
  return () => { cancelled = true; window.clearTimeout(feedTimeoutId); handles.forEach((unsubscribe) => unsubscribe()); };
  }, [vehiclesRetryKey, firebaseActorId]);

  const loadLikes = useCallback(async () => {
    if (realtimeDb) return;
    const client = getFirebaseStore();
    if (!client) return;
    try {
      const { data, error } = await client.from("vehicle_likes").select("vehicle_id, user_id");
      if (error) throw error;
      const map: LikeData = {};
      for (const row of data ?? []) {
        if (!row || typeof row.vehicle_id !== "string") continue;
        const current = map[row.vehicle_id] ?? { count: 0, liked: false };
        map[row.vehicle_id] = { count: current.count + 1, liked: current.liked || row.user_id === userId };
      }
      setLikeData(map);
    } catch (error) {
      console.warn("[v0] Likes unavailable", error);
      setLikeData({});
    }
  }, [userId]);

  const loadFavorites = useCallback(async () => {
    if (realtimeDb) return;
    const client = getFirebaseStore();
    if (!client || !userId) {
      setFavorites({});
      return;
    }
    try {
      const { data } = await client.from("vehicle_favorites").select("vehicle_id").eq("user_id", userId).throwOnError();
      if (!Array.isArray(data)) return;
    const map: FavoriteData = {};
    for (const row of data) {
      if (row && typeof row.vehicle_id === "string") map[row.vehicle_id] = true;
    }
      setFavorites(map);
    } catch (error) {
      console.warn("[v0] Favorites unavailable", error);
      setFavorites({});
    }
  }, [userId]);

  const loadViews = useCallback(async () => {
    if (realtimeDb) return;
    const client = getFirebaseStore();
    if (!client) return;
    try {
      const { data } = await client.from("vehicle_views").select("vehicle_id").throwOnError();
      if (!Array.isArray(data)) return;
      const map: ViewData = {};
    for (const row of data) {
      if (!row || typeof row.vehicle_id !== "string") continue;
      map[row.vehicle_id] = (map[row.vehicle_id] ?? 0) + 1;
    }
      setViewData(map);
      setViewsLoaded(true);
    } catch (error) {
      console.warn("[v0] Views unavailable", error);
      setViewData({});
    }
  }, []);

  useEffect(() => {
    if (!realtimeDb || !firebaseActorId) {
      void Promise.allSettled([loadLikes(), loadFavorites(), loadViews()]);
      return;
    }
    const likesRef = ref(realtimeDb, "vehicleLikes");
    const favoritesRef = ref(realtimeDb, "vehicleFavorites");
    const viewsRef = ref(realtimeDb, "vehicle_views");
    const handleLikes = (snapshot: { val: () => unknown }) => {
      const raw = snapshot.val();
      const next: LikeData = {};
      if (raw && typeof raw === "object") Object.entries(raw as Record<string, unknown>).forEach(([vehicleId, value]) => {
        const users = value && typeof value === "object" ? Object.keys(value as Record<string, unknown>) : [];
        next[vehicleId] = { count: users.length, liked: users.includes(firebaseActorId) };
      });
      setLikeData(next);
    };
    const handleFavorites = (snapshot: { val: () => unknown }) => {
      const raw = snapshot.val();
      const next: FavoriteData = {};
      if (raw && typeof raw === "object") Object.entries(raw as Record<string, unknown>).forEach(([vehicleId, value]) => {
        if (value && typeof value === "object" && Object.prototype.hasOwnProperty.call(value, firebaseActorId)) next[vehicleId] = true;
      });
      setFavorites(next);
    };
    const handleViews = (snapshot: { val: () => unknown }) => {
      const raw = snapshot.val();
      const next: ViewData = {};
      if (raw && typeof raw === "object") Object.values(raw as Record<string, unknown>).forEach((value) => {
        const vehicleId = value && typeof value === "object" ? (value as Record<string, unknown>).vehicle_id : null;
        if (typeof vehicleId === "string") next[vehicleId] = (next[vehicleId] ?? 0) + 1;
      });
      setViewData(next);
      setViewsLoaded(true);
    };
    onValue(likesRef, handleLikes, (error) => console.error("[v0] Likes permission/read failed", error));
    onValue(favoritesRef, handleFavorites, (error) => console.error("[v0] Favorites permission/read failed", error));
    onValue(viewsRef, handleViews, (error) => console.error("[v0] Views permission/read failed", error));
    return () => { off(likesRef, "value", handleLikes); off(favoritesRef, "value", handleFavorites); off(viewsRef, "value", handleViews); };
  }, [firebaseActorId, loadLikes, loadFavorites, loadViews]);

  const effectiveLikeData = likeData;
  const effectiveFavorites = favorites;
  const effectiveViewData = viewData;

  const validVehicles = useMemo(
    () => (vehicles || []).filter((vehicle): vehicle is Vehicle => Boolean(vehicle && vehicle.id)),
    [vehicles],
  );

  const filtered = useMemo(() => {
    const list = validVehicles
      .filter((vehicle): vehicle is Vehicle => Boolean(vehicle?.id))
      .map((vehicle) => ({ ...vehicle, pinned: vehicle.pinned === true || localPinned.has(vehicle.id) }))
      .filter((vehicle) => {
      if (!isValidVehicle(vehicle)) return false;
      const v = vehicle;
      const brand = typeof v.brand === "string" ? v.brand : "";
      const model = typeof v.model === "string" ? v.model : "";
      const fuel = typeof v.fuel_type === "string" ? v.fuel_type : "";
      const transmission = typeof v.transmission === "string" ? v.transmission : "";
      const wilaya = typeof v.wilaya === "string" ? v.wilaya : "";
      const query = typeof filters.q === "string" ? filters.q.trim().toLowerCase() : "";
      if (query && !`${brand} ${model}`.toLowerCase().includes(query)) return false;
      if (filters.brand !== "all" && brand !== filters.brand) return false;
      if (filters.fuel !== "all" && fuel !== filters.fuel) return false;
      if (filters.trans !== "all" && transmission !== filters.trans) return false;
      if (filters.wilaya !== "all" && wilaya !== filters.wilaya) return false;
      if (filters.year && Number.isFinite(Number(filters.year)) && v.year !== Number(filters.year)) return false;
      const price = Number.isFinite(priceOf(v)) ? priceOf(v) : 0;
      if (filters.min && price < Number(filters.min)) return false;
      if (filters.max && price > Number(filters.max)) return false;
      return true;
    });

    if (filters.sort === "price_asc") list.sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || priceOf(a) - priceOf(b));
    else if (filters.sort === "price_desc") list.sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || priceOf(b) - priceOf(a));
    else if (filters.sort === "year_desc") list.sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)) || b.year - a.year);
    else {
      // Default: pinned first, then randomized with a stable seed
      const pinned = list.filter((v) => v.pinned);
      const nonPinned = list.filter((v) => !v.pinned);

      // Generate one random seed per vehicle-set change so the initial feed is shuffled
      // without reshuffling on every render caused by filters or engagement updates.
      const vehicleSetKey = nonPinned.map((vehicle) => vehicle.id).sort().join(",");
      if (!shuffleSeed.current.startsWith(`${vehicleSetKey}:`)) {
        shuffleSeed.current = `${vehicleSetKey}:${Math.random()}`;
      }

      const shuffled = seededShuffle(nonPinned, shuffleSeed.current);
      return [...pinned, ...shuffled];
    }

    return list;
  }, [validVehicles, filters, localPinned]);

  const safeFiltered = (Array.isArray(filtered) ? filtered : []).filter(isValidVehicle);
  const popularVehicles = safeFiltered.filter((vehicle) => vehicle && vehicle.id && ((effectiveLikeData[vehicle.id]?.count ?? 0) >= 3 || (effectiveViewData[vehicle.id] ?? (viewsLoaded ? 0 : vehicle.views ?? 0)) >= 10));
  const reelsVehicles = safeFiltered
    .filter((vehicle) => typeof vehicle.video_url === "string" && vehicle.video_url.length > 0);

  const openComments = useCallback((item: Vehicle | null | undefined) => {
    if (!item?.id) return;
    setCommentVehicleId(item.id);
    setCommentText("");
  }, []);

  useEffect(() => {
    if (!firebaseActorId) return;
    return subscribeAllVehicleComments(
      (next) => setComments(next),
      (error) => {
        console.error("[v0] Firebase comments read failed", error);
        toast.error("تعذر تحميل التعليقات من قاعدة البيانات.");
      },
    );
  }, [firebaseActorId]);

  const submitFeedComment = useCallback(async () => {
    const text = commentText.trim();
    const actorId = firebaseAuth?.currentUser?.uid;
    if (!commentVehicleId || !text || commentSubmitting) return;
    if (!realtimeDb || !actorId || actorId !== firebaseActorId) {
      toast.error("جارٍ الاتصال بحساب Firebase. أعد المحاولة بعد لحظة.");
      return;
    }

    setCommentSubmitting(true);
    try {
      await addVehicleComment(commentVehicleId, actorId, text);
      setCommentText("");
    } catch (error) {
      console.error("[v0] Firebase comment write failed", error);
      toast.error("تعذر إرسال التعليق. تحقق من صلاحيات قاعدة البيانات ثم أعد المحاولة.");
    } finally {
      setCommentSubmitting(false);
    }
  }, [commentSubmitting, commentText, commentVehicleId, firebaseActorId]);

  const handleView = useCallback(async (item: Vehicle | null | undefined) => {
    if (!item?.id) return;
    try {
      const actorId = await getFirebaseActorId();
      if (!actorId || firebaseAuth?.currentUser?.uid !== actorId) throw new Error("Firebase authentication is not ready");
      await recordVehicleViewOnce(item.id, actorId);
    } catch (error) {
      console.error("[v0] Failed to record vehicle view", error);
    }
  }, []);

  const handleLike = useCallback(async (item: Vehicle | null | undefined) => {
    if (!item?.id) return;
    const vehicleId = item.id;
    const actorId = firebaseAuth?.currentUser?.uid;
    if (!realtimeDb || !actorId || actorId !== firebaseActorId) {
      toast.error("جارٍ الاتصال بحساب Firebase. أعد المحاولة بعد لحظة.");
      return;
    }
    const current = effectiveLikeData[vehicleId] ?? { count: item.likes ?? 0, liked: false };
    const newLiked = !current.liked;
    setLikeData((prev) => ({ ...prev, [vehicleId]: { count: Math.max(0, current.count + (newLiked ? 1 : -1)), liked: newLiked } }));
    try {
      const confirmedActorId = await getFirebaseActorId();
      if (confirmedActorId !== actorId || firebaseAuth?.currentUser?.uid !== actorId) {
        throw new Error("Firebase authentication changed during the like request");
      }
      const likeRef = ref(realtimeDb, `vehicleLikes/${vehicleId}/${actorId}`);
      if (newLiked) await set(likeRef, { user_id: actorId, vehicle_id: vehicleId, created_at: new Date().toISOString() });
      else await remove(likeRef);
    } catch (error) {
      let actual = { count: current.count, liked: current.liked };
      try {
        actual = await readVehicleLikeState(vehicleId, actorId);
      } catch (readError) {
        console.error("[v0] Firebase like state refresh failed", readError);
      }
      setLikeData((previous) => ({ ...previous, [vehicleId]: actual }));
      console.error("[v0] Firebase like write failed", error);
      toast.error("تعذر حفظ الإعجاب. تحقق من صلاحيات قاعدة البيانات ثم أعد المحاولة.");
    }
  }, [firebaseActorId, effectiveLikeData]);

  const handleFavorite = useCallback(async (item: Vehicle | null | undefined) => {
    if (!item?.id) return;
    const vehicleId = item.id;
    const actorId = firebaseAuth?.currentUser?.uid;
    if (!realtimeDb || !actorId || actorId !== firebaseActorId) {
      toast.error("جارٍ الاتصال بحساب Firebase. أعد المحاولة بعد لحظة.");
      return;
    }
    const isFav = effectiveFavorites[vehicleId] ?? false;
    setFavorites((previous) => ({ ...previous, [vehicleId]: !isFav }));
    try {
      const confirmedActorId = await getFirebaseActorId();
      if (confirmedActorId !== actorId || firebaseAuth?.currentUser?.uid !== actorId) {
        throw new Error("Firebase authentication changed during the favorite request");
      }
      const favoriteRef = ref(realtimeDb, `vehicleFavorites/${vehicleId}/${actorId}`);
      if (!isFav) await set(favoriteRef, { user_id: actorId, vehicle_id: vehicleId, created_at: new Date().toISOString() });
      else await remove(favoriteRef);
    } catch (error) {
      let actual = isFav;
      try {
        actual = await readVehicleFavoriteState(vehicleId, actorId);
      } catch (readError) {
        console.error("[v0] Firebase favorite state refresh failed", readError);
      }
      setFavorites((previous) => ({ ...previous, [vehicleId]: actual }));
      console.error("[v0] Firebase favorite write failed", error);
      toast.error("تعذر حفظ الإعلان في المحفوظات. تحقق من صلاحيات قاعدة البيانات ثم أعد المحاولة.");
    }
  }, [firebaseActorId, effectiveFavorites]);

  return (
    <div>
      <VehicleRenderBoundary>
        <StoriesStrip />
      </VehicleRenderBoundary>

      {/* Filters */}
      <section className="border-b border-border/60 sticky top-14 z-20 bg-background/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3">
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <div className="relative flex-1 min-w-[140px] max-w-[260px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search brand, model..."
                className="pl-9 bg-charcoal h-9"
                value={filters.q}
                onChange={(e) => setFilters({ ...filters, q: e.target.value })}
              />
            </div>
            <Select value={filters.brand} onValueChange={(v) => setFilters({ ...filters, brand: v })}>
              <SelectTrigger className="w-[120px] sm:w-[140px] bg-charcoal h-9"><SelectValue placeholder="Brand" /></SelectTrigger>
              <SelectContent>{BRANDS.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}</SelectContent>
            </Select>
            <Select value={filters.wilaya} onValueChange={(v) => setFilters({ ...filters, wilaya: v })}>
              <SelectTrigger className="w-[120px] sm:w-[140px] bg-charcoal h-9"><SelectValue placeholder="Wilaya" /></SelectTrigger>
              <SelectContent>{WILAYAS.map((w) => <SelectItem key={w} value={w}>{w}</SelectItem>)}</SelectContent>
            </Select>
            <Select value={filters.sort} onValueChange={(v) => setFilters({ ...filters, sort: v })}>
              <SelectTrigger className="w-[100px] sm:w-[120px] bg-charcoal h-9"><SelectValue placeholder="Sort" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Shuffled</SelectItem>
                <SelectItem value="price_asc">Price ↑</SelectItem>
                <SelectItem value="price_desc">Price ↓</SelectItem>
                <SelectItem value="year_desc">Year ↓</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="max-w-7xl mx-auto px-3 sm:px-6 py-4">
        {popularVehicles.length > 0 && (
          <div className="mb-4 rounded-xl border border-gold/20 bg-gold-soft/10 px-4 py-3">
            <div className="flex items-center justify-between gap-3 mb-2">
              <div><p className="text-[10px] uppercase tracking-[0.2em] text-gold">Popular in Algeria</p><p className="text-xs text-muted-foreground">High-interest vehicles right now</p></div>
              <TrendingDown className="h-4 w-4 text-gold rotate-180" />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">{popularVehicles.slice(0, 4).map((vehicle) => <Link key={vehicle.id} to="/vehicle/$id" params={{ id: vehicle.id }} className="shrink-0 rounded-lg bg-charcoal px-3 py-2 text-xs hover:border-gold/40 border border-transparent">{vehicle.brand} {vehicle.model}</Link>)}</div>
          </div>
        )}
        <Tabs defaultValue="grid">
          <TabsList className="mb-4">
            <TabsTrigger value="grid"><Grid3X3 className="h-4 w-4 mr-1" />Grid</TabsTrigger>
            {reelsVehicles.length > 0 && (
              <TabsTrigger value="reels"><Film className="h-4 w-4 mr-1" />Reels</TabsTrigger>
            )}
          </TabsList>

          <TabsContent value="grid">
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="animate-pulse bg-charcoal rounded-xl h-48 sm:h-64" />
                ))}
              </div>
            ) : vehiclesError ? (
              <div className="premium-card rounded-xl p-8 text-center">
                <p className="text-muted-foreground">تعذّر الوصول إلى إعلانات السيارات الآن. حاول مرة أخرى لاحقًا.</p>
                <Button variant="gold" size="sm" className="mt-4" onClick={() => { setVehiclesError(false); setLoading(true); setVehiclesRetryKey((key) => key + 1); }}>إعادة المحاولة</Button>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground">لا توجد سيارات منشورة حاليًا.</div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {(Array.isArray(filtered) ? filtered : []).filter(isValidVehicle).map((v, index) => (
                  <VehicleRenderBoundary key={v?.id ? `car-${v.id}` : `car-index-${index}`}>
                    <VehicleCard
                      vehicle={v}
                      allVehicles={validVehicles}
likeInfo={v?.id ? effectiveLikeData[v.id] ?? { count: v.likes ?? 0, liked: false } : undefined}
  isFavorite={v?.id ? effectiveFavorites[v.id] ?? false : false}
  viewCount={v?.id ? effectiveViewData[v.id] ?? (viewsLoaded ? 0 : v.views ?? 0) : 0}
                    onLike={() => handleLike(v)}
                      onFavorite={() => handleFavorite(v)}
                      onView={() => handleView(v)}
                      priceAlert={v?.id ? localAlerts.has(v.id) : false}
                      onPriceAlert={() => v?.id && toggleLocalAlert(v.id)}
                      commentCount={v?.id ? comments[v.id]?.length ?? v.comments_count ?? v.comments ?? 0 : 0}
                      onComments={() => openComments(v)}
                    />
                  </VehicleRenderBoundary>
                ))}
              </div>
            )}
          </TabsContent>

          {reelsVehicles.length > 0 && (
            <TabsContent value="reels">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
                {(Array.isArray(reelsVehicles) ? reelsVehicles : []).filter(isValidVehicle).map((v, index) => (
                  <VehicleRenderBoundary key={v?.id ? `car-${v.id}` : `car-index-${index}`}>
                    <VehicleReelCard
                      vehicle={v}
                      likeInfo={v?.id ? effectiveLikeData[v.id] ?? { count: v.likes ?? 0, liked: false } : undefined}
                      isFavorite={v?.id ? effectiveFavorites[v.id] ?? false : false}
                      viewCount={v?.id ? effectiveViewData[v.id] ?? (viewsLoaded ? 0 : v.views ?? 0) : 0}
                      commentCount={v?.id ? comments[v.id]?.length ?? v.comments_count ?? v.comments ?? 0 : 0}
                      onLike={() => handleLike(v)}
                      onFavorite={() => handleFavorite(v)}
                      onComments={() => openComments(v)}
                      onView={() => handleView(v)}
                    />
                  </VehicleRenderBoundary>
                ))}
              </div>
            </TabsContent>
          )}
        </Tabs>
      </section>
      <Dialog open={Boolean(commentVehicleId)} onOpenChange={(open) => { if (!open) setCommentVehicleId(null); }}>
        <DialogContent className="max-w-md bg-background border-gold/40">
          <DialogHeader><DialogTitle>Comments</DialogTitle></DialogHeader>
          {commentVehicleId ? (
            <CommentList
              comments={comments[commentVehicleId] ?? []}
              commentText={commentText}
              onChange={setCommentText}
              onSubmit={submitFeedComment}
              submitting={commentSubmitting}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function CommentList({ comments, commentText, onChange, onSubmit, submitting }: {
  comments: FeedComment[];
  commentText: string;
  onChange: (value: string) => void;
  onSubmit: () => void | Promise<void>;
  submitting: boolean;
}) {
  return (
    <>
      <div className="max-h-64 overflow-y-auto space-y-2">
        {comments.length > 0 ? comments.map((comment) => (
          <div key={comment.id} className="rounded-lg bg-charcoal px-3 py-2 text-sm">{comment.text}</div>
        )) : <p className="text-sm text-muted-foreground">No comments yet.</p>}
      </div>
      <div className="flex gap-2">
        <Input
          aria-label="Write a comment"
          value={commentText}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Write a comment"
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.nativeEvent.isComposing && event.keyCode !== 229) void onSubmit();
          }}
        />
        <Button type="button" variant="gold" disabled={!commentText.trim() || submitting} onClick={() => { void onSubmit(); }}>{submitting ? "Sending…" : "Post"}</Button>
      </div>
    </>
  );
}

function VehicleCard({ vehicle: v, allVehicles, likeInfo, isFavorite, viewCount, onLike, onFavorite, onView, priceAlert, onPriceAlert, commentCount, onComments }: {
  vehicle: Vehicle | null | undefined;
  allVehicles: Vehicle[];
  likeInfo?: { count: number; liked: boolean };
  isFavorite: boolean;
  viewCount: number;
  onLike: () => void;
  onFavorite: () => void;
  onView: () => void;
  priceAlert: boolean;
  onPriceAlert: () => void;
  commentCount: number;
  onComments: () => void;
}) {
  const compare = useCompare();
  const [imageIndex, setImageIndex] = useState(0);
  if (!v?.id) return null;
  const fallbackImage = "/my-logo.png.PNG";
  const gallery = normalizeVehicleImages(v);
  const imageUrl = gallery[imageIndex] ?? gallery[0] ?? fallbackImage;
  const moveImage = (event: MouseEvent, direction: number) => {
    event.preventDefault();
    event.stopPropagation();
    if (gallery.length < 2) return;
    setImageIndex((current) => (current + direction + gallery.length) % gallery.length);
  };
  const likeCount = likeInfo?.count ?? 0;
  const liked = likeInfo?.liked ?? false;
  const price = priceOf(v);
  const hasPriceDrop = v.previous_price && v.previous_price > price;

  return (
    <article className="group premium-card rounded-xl overflow-hidden border border-gold/20 relative">
      {v.status === "sold" && <SoldOverlay />}

      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
        <Link to="/vehicle/$id" params={{ id: v.id }} onClick={onView} aria-label={`View ${v.brand} ${v.model}`} className="absolute inset-0 z-0 block">
          <img
            src={imageUrl}
            alt={`${v.brand} ${v.model} — image ${imageIndex + 1} of ${Math.max(gallery.length, 1)}`}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            onError={(event) => {
              if (event.currentTarget.src.endsWith(fallbackImage)) return;
              event.currentTarget.src = fallbackImage;
            }}
          />
        </Link>
        {gallery.length > 1 && (
          <>
            <button type="button" aria-label="Previous image" onClick={(event) => moveImage(event, -1)} className="absolute left-2 top-1/2 z-10 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-lg text-white">‹</button>
            <button type="button" aria-label="Next image" onClick={(event) => moveImage(event, 1)} className="absolute right-2 top-1/2 z-10 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full bg-black/65 text-lg text-white">›</button>
            <div className="absolute bottom-2 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/65 px-2 py-0.5 text-[10px] text-white">{imageIndex + 1} / {gallery.length}</div>
          </>
        )}
        {v.pinned && <div className="absolute top-2 left-2 z-10 flex items-center gap-0.5 rounded-full bg-gold px-1.5 py-0.5 text-[9px] font-bold text-gold-foreground"><Pin className="h-2.5 w-2.5" />Pinned</div>}
        {v.video_url && <div className="absolute bottom-2 right-2 z-10 rounded-full bg-black/70 p-1"><Play className="h-3 w-3 text-gold" /></div>}
        {v.price_type === "auction" && v.auction_ends_at && <div className="absolute top-2 left-2 z-10 rounded-full bg-red-500/90 px-2 py-0.5 text-[10px] text-white">LIVE</div>}
        <button type="button" onClick={onFavorite} className="absolute top-2 right-2 z-10" aria-label="Save to watchlist">
          <Bookmark className={`h-5 w-5 ${isFavorite ? "text-gold fill-gold" : "text-white/80"} drop-shadow-lg`} />
        </button>
      </div>

      <div className="p-2.5 sm:p-3">
        <Link to="/vehicle/$id" params={{ id: v.id }} onClick={onView} className="mb-1 block truncate text-xs font-medium sm:text-sm">{v.title?.trim() || `${v.brand} ${v.model} (${v.year})`}</Link>
        {v.description && <p className="mb-1 line-clamp-2 text-[10px] leading-relaxed text-muted-foreground sm:text-xs" dir="auto">{v.description}</p>}
        <div className="mb-1.5 flex items-center gap-1.5 text-[10px] text-muted-foreground sm:text-xs"><MapPin className="h-3 w-3 shrink-0" />{v.wilaya}</div>
        <div className="mb-1.5"><DealBadge vehicle={v} allVehicles={allVehicles} /></div>
        {hasPriceDrop ? (
          <div className="mb-1.5 flex items-center justify-between gap-1">
            <PriceDropTag vehicle={v} />
            <button type="button" onClick={onPriceAlert} className={`inline-flex items-center gap-1 text-[9px] ${priceAlert ? "text-gold" : "text-muted-foreground"}`} aria-label="Watch price"><Bell className={`h-3 w-3 ${priceAlert ? "fill-gold" : ""}`} />{priceAlert ? "Watching" : "Alert"}</button>
          </div>
        ) : (
          <div className="mb-1.5 flex items-baseline gap-1.5"><span className="text-sm text-gold font-display sm:text-base">{formatDZD(price)}</span><span className="text-[9px] text-muted-foreground">{formatDZDArabic(price)}</span></div>
        )}
        {v.price_type === "auction" && v.auction_ends_at && <Countdown endsAt={v.auction_ends_at} />}

        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border/50 pt-2">
          <button type="button" onClick={onLike} className="flex items-center gap-1 transition-transform active:scale-90" aria-label="Like">
            <Heart className={`h-4 w-4 ${liked ? "text-red-500 fill-red-500" : "text-muted-foreground"}`} /><span className="text-[10px] text-muted-foreground">{likeCount}</span>
          </button>
          <div className="flex items-center gap-1"><Eye className="h-4 w-4 text-muted-foreground" /><span className="text-[10px] text-muted-foreground">{viewCount || 0}</span></div>
          <button type="button" onClick={onComments} className="flex items-center gap-1 text-muted-foreground hover:text-gold" aria-label="Comments"><MessageCircle className="h-4 w-4" /><span className="text-[10px]">{commentCount || 0}</span></button>
          <AnalyzeWithGrandouButton listing={`${v.brand} ${v.model} ${v.year} - ${formatDZD(price)} ${v.wilaya}`} />
          <ShareButton title={`${v.brand} ${v.model} (${v.year})`} text="إعلان سيارة من GRAND Auto Luxe" path={`/vehicle/${v.id}`} />
          <button type="button" onClick={() => { if (compare.includes(v.id) || compareStore.canAdd()) compareStore.toggle(v.id); }} className={`ml-auto flex size-5 items-center justify-center rounded-md border transition ${compare.includes(v.id) ? "bg-gold border-gold" : compareStore.canAdd() ? "border-gold/40 hover:border-gold" : "border-muted/30 opacity-40 cursor-not-allowed"}`} title={compare.includes(v.id) ? "Remove from compare" : compareStore.canAdd() ? "Add to compare" : "Compare is full (4/4)"}>
            {compare.includes(v.id) && <span className="text-black text-[8px] font-bold">✓</span>}
          </button>
        </div>
      </div>
    </article>
  );
}

function VehicleReelCard({ vehicle: v, likeInfo, isFavorite, viewCount, commentCount, onLike, onFavorite, onComments, onView }: {
  vehicle: Vehicle | null | undefined;
  likeInfo?: { count: number; liked: boolean };
  isFavorite: boolean;
  viewCount: number;
  commentCount: number;
  onLike: () => void;
  onFavorite: () => void;
  onComments: () => void;
  onView: () => void;
}) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [showPhotos, setShowPhotos] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  if (!v?.id) return null;
  const likeCount = likeInfo?.count ?? 0;
  const liked = likeInfo?.liked ?? false;
  const price = priceOf(v);
  const videoUrl = typeof v.video_url === "string" && v.video_url.length > 0 ? v.video_url : null;
  const gallery = normalizeVehicleImages(v);
  const fallbackImage = "/my-logo.png.PNG";
  const imageUrl = gallery[imageIndex] ?? gallery[0] ?? fallbackImage;
  const showingVideo = Boolean(videoUrl && !videoFailed && !showPhotos);

  return (
    <article className="group relative aspect-[9/16] overflow-hidden rounded-xl border border-gold/20 bg-charcoal">
      <Link to="/vehicle/$id" params={{ id: v.id }} onClick={onView} aria-label={`View ${v.brand} ${v.model}`} className="absolute inset-0 z-0 block">
        {showingVideo ? (
          <video
            src={videoUrl ?? undefined}
            poster={gallery[0] ?? fallbackImage}
            className="h-full w-full object-cover"
            muted
            loop
            playsInline
            preload="metadata"
            onError={() => setVideoFailed(true)}
            onMouseOver={(event) => { void event.currentTarget.play().catch(() => undefined); }}
            onMouseOut={(event) => event.currentTarget.pause()}
          />
        ) : (
          <img
            src={imageUrl}
            alt={`${v.brand} ${v.model} — image ${imageIndex + 1} of ${Math.max(gallery.length, 1)}`}
            className="h-full w-full object-cover"
            loading="lazy"
            onError={(event) => {
              const image = event.currentTarget;
              if (image.dataset.fallbackApplied === "true") return;
              image.dataset.fallbackApplied = "true";
              image.src = fallbackImage;
            }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/15" />
      </Link>

      {videoUrl && gallery.length > 0 && (
        <button type="button" onClick={() => setShowPhotos((showing) => !showing)} className="absolute right-3 top-3 z-10 rounded-full bg-black/70 px-2.5 py-1 text-[10px] text-white" aria-label={showPhotos ? "Return to video" : "Show car photos"}>
          {showPhotos ? "Video" : `Photos ${gallery.length}`}
        </button>
      )}
      {!showingVideo && gallery.length > 1 && (
        <>
          <button type="button" aria-label="Previous image" onClick={() => setImageIndex((current) => (current - 1 + gallery.length) % gallery.length)} className="absolute left-2 top-1/2 z-10 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-lg text-white">‹</button>
          <button type="button" aria-label="Next image" onClick={() => setImageIndex((current) => (current + 1) % gallery.length)} className="absolute right-2 top-1/2 z-10 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-lg text-white">›</button>
          <div className="absolute left-1/2 top-3 z-10 -translate-x-1/2 rounded-full bg-black/70 px-2 py-0.5 text-[10px] text-white">{imageIndex + 1} / {gallery.length}</div>
        </>
      )}

      <div className="pointer-events-none absolute bottom-[4.25rem] left-0 right-0 p-3 text-white">
        <div className="mb-1 font-display text-base sm:text-lg">{v.title?.trim() || `${v.brand} ${v.model}`}</div>
        <div className="text-[10px] text-white/70 sm:text-xs">{v.year} · {v.wilaya}</div>
        <div className="mt-1 flex items-baseline gap-1.5"><span className="text-sm text-gold font-display sm:text-base">{formatDZD(price)}</span><span className="text-[9px] text-white/60">{formatDZDArabic(price)}</span></div>
      </div>

      <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center gap-3 border-t border-white/20 pt-2 text-white/80">
        <button type="button" onClick={onLike} className="flex items-center gap-1" aria-label="Like"><Heart className={`h-4 w-4 ${liked ? "fill-red-500 text-red-500" : "text-white/80"}`} /><span className="text-[10px]">{likeCount}</span></button>
        <button type="button" onClick={onFavorite} className="flex items-center gap-1" aria-label="Save to watchlist"><Bookmark className={`h-4 w-4 ${isFavorite ? "fill-gold text-gold" : "text-white/80"}`} /></button>
        <button type="button" onClick={onComments} className="flex items-center gap-1" aria-label="Comments"><MessageCircle className="h-4 w-4" /><span className="text-[10px]">{commentCount}</span></button>
        <div className="flex items-center gap-1"><Eye className="h-4 w-4" /><span className="text-[10px]">{viewCount}</span></div>
        <ShareButton title={`${v.brand} ${v.model}`} text="شاهد هذا الريل على GRAND Auto Luxe" path={`/vehicle/${v.id}`} className="text-white/80" />
      </div>

      {v.status === "sold" && <SoldOverlay />}
    </article>
  );
}
