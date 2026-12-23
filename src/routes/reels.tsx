import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, useCallback } from "react";
import { onValue, ref, off, update, get, runTransaction, remove, set, push } from "firebase/database";
import { auth as firebaseAuth, FIREBASE_DATABASE_URL, realtimeDb } from "@/lib/firebase";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Film, Plus, Heart, ExternalLink, Eye, Pencil, Trash2, Flag } from "lucide-react";
import { toast } from "sonner";
import { ShareButton } from "@/components/ShareButton";
import { AnalyzeWithGrandouButton } from "@/components/AnalyzeWithGrandouButton";

export const Route = createFileRoute("/reels")({
  head: () => ({ meta: [{ title: "Reels · GRAND Auto Luxe" }] }),
  component: ReelsPage,
});

type Reel = {
  id: string;
  authorId: string;
  authorPhone: string;
  videoUrl: string;
  caption: string | null;
  vehicleId: string | null;
  likesCount: number;
  viewsCount: number;
  createdAt: string;
  author?: { first_name: string; last_name: string; phone: string };
};

function ReelsPage() {
  const auth = useAuth();
  const user = auth?.user;
  const isAdmin = auth?.isAdmin ?? false;
  const viewerId = user?.id ?? user?.phone ?? "guest-reels";

  const [reels, setReels] = useState<Reel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;
    setError(false);
    setLoading(true);

    const parseReelsAndProfiles = async (
      data: Record<string, unknown> | null,
      profilesData: Record<string, unknown> | null,
    ) => {
      if (!data || typeof data !== "object" || Array.isArray(data)) {
        if (!isCurrent) return;
        setReels([]);
        setLoading(false);
        return;
      }

      const reelList: Reel[] = Object.entries(data)
        .filter(([, value]) => Boolean(value && typeof value === "object"))
        .map(([id, raw]) => {
          const value = raw as Record<string, unknown>;
          return {
            id,
            authorId: typeof value.authorId === "string" ? value.authorId : "",
            authorPhone: typeof value.authorPhone === "string" ? value.authorPhone : "",
            videoUrl: typeof value.videoUrl === "string" ? value.videoUrl : "",
            caption: typeof value.caption === "string" ? value.caption : null,
            vehicleId: typeof value.vehicleId === "string" ? value.vehicleId : null,
            likesCount: Number(value.likesCount) || 0,
            viewsCount: Number(value.viewsCount) || 0,
            createdAt: typeof value.createdAt === "number" ? new Date(value.createdAt).toISOString() : typeof value.createdAt === "string" ? value.createdAt : new Date(0).toISOString(),
          };
        })
        .filter((reel) => Boolean(reel.id && reel.videoUrl));

      reelList.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

      const normalizeDigits = (val: string) => val.replace(/\D/g, "").replace(/^213/, "0");
      const profileEntries = profilesData && typeof profilesData === "object" && !Array.isArray(profilesData)
        ? Object.entries(profilesData).filter(([, value]) => value && typeof value === "object")
        : [];

      const findAuthor = (reel: Reel) => {
        const direct = profilesData && reel.authorId ? profilesData[reel.authorId] : null;
        if (direct && typeof direct === "object") {
          const p = direct as Record<string, unknown>;
          return {
            first_name: typeof p.first_name === "string" ? p.first_name : "",
            last_name: typeof p.last_name === "string" ? p.last_name : "",
            phone: typeof p.phone === "string" ? p.phone : reel.authorPhone,
          };
        }
        const target = reel.authorPhone ? normalizeDigits(reel.authorPhone) : "";
        if (target) {
          const matched = profileEntries.find(([, raw]) => {
            const p = raw as Record<string, unknown>;
            return typeof p.phone === "string" && normalizeDigits(p.phone) === target;
          });
          if (matched) {
            const p = matched[1] as Record<string, unknown>;
            return {
              first_name: typeof p.first_name === "string" ? p.first_name : "",
              last_name: typeof p.last_name === "string" ? p.last_name : "",
              phone: typeof p.phone === "string" ? p.phone : reel.authorPhone,
            };
          }
        }
        return undefined;
      };

      if (!isCurrent) return;
      setReels(reelList.map((reel) => ({ ...reel, author: findAuthor(reel) })));
      setError(false);
      setLoading(false);
    };

    if (!realtimeDb) {
      Promise.all([
        fetch(`${FIREBASE_DATABASE_URL}/reels.json`).then((r) => (r.ok ? r.json() : null)),
        fetch(`${FIREBASE_DATABASE_URL}/publicProfiles.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null),
      ])
        .then(([reelsJson, profilesJson]) => parseReelsAndProfiles(reelsJson as Record<string, unknown> | null, profilesJson as Record<string, unknown> | null))
        .catch((err) => {
          if (!isCurrent) return;
          console.error("[v0] Failed to load reels via REST", err);
          setReels([]);
          setError(true);
          setLoading(false);
        });
      return () => { isCurrent = false; };
    }

    const database = realtimeDb;
    const reelsRef = ref(database, "reels");

    const timeoutId = window.setTimeout(() => {
      if (!isCurrent) return;
      setError(true);
      setLoading(false);
    }, 12000);

    const fail = (err: unknown) => {
      if (!isCurrent) return;
      console.error("[v0] Failed to load reels", err);
      window.clearTimeout(timeoutId);
      setReels([]);
      setError(true);
      setLoading(false);
    };

    const handleSnapshot = async (snapshot: { val: () => Record<string, unknown> | null }) => {
      try {
        const profilesSnap = await get(ref(database, "publicProfiles")).catch(() => null);
        if (!isCurrent) return;
        window.clearTimeout(timeoutId);
        await parseReelsAndProfiles(
          snapshot.val(),
          profilesSnap?.exists() ? (profilesSnap.val() as Record<string, unknown>) : null,
        );
      } catch (err) {
        fail(err);
      }
    };

    onValue(reelsRef, handleSnapshot, fail);
    return () => {
      isCurrent = false;
      window.clearTimeout(timeoutId);
      off(reelsRef, "value", handleSnapshot);
    };
  }, [retryKey]);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-black">
      <div className="max-w-md mx-auto py-3 px-3 flex items-center justify-between sticky top-14 z-30 bg-gradient-to-b from-black/95 to-transparent">
        <div className="flex items-center gap-2">
          <Film className="h-5 w-5 text-gold" />
          <h1 className="font-display text-xl gold-text">Reels</h1>
        </div>
        {user && (
          <Button asChild variant="gold" size="sm">
            <Link to="/post-reel"><Plus className="h-4 w-4" /> ريل</Link>
          </Button>
        )}
      </div>

      {loading && (
        <div className="text-center py-24 text-muted-foreground">
          <Film className="h-12 w-12 mx-auto mb-3 text-gold/40 animate-pulse" />
          <p>Loading reels...</p>
        </div>
      )}

      {!loading && error && (
        <div className="text-center py-24 text-muted-foreground">
          <Film className="h-12 w-12 mx-auto mb-3 text-gold/40" />
          <p>تعذر تحميل Reels.</p>
          <Button variant="gold" size="sm" className="mt-4" onClick={() => setRetryKey((key) => key + 1)}>إعادة المحاولة</Button>
        </div>
      )}

      {!loading && !error && reels.length === 0 && (
        <div className="text-center py-24 text-muted-foreground">
          <Film className="h-12 w-12 mx-auto mb-3 text-gold/40" />
          <p>لا توجد Reels حاليًا.</p>
        </div>
      )}

      {!loading && reels.length > 0 && (
        <div id="reels-scroll-container" className="mx-auto h-[calc(100dvh-10.5rem)] w-full max-w-[520px] overflow-y-scroll snap-y snap-mandatory scrollbar-none overscroll-y-contain">
          {reels.map((r, index) => (
            <ReelCard key={r.id} reel={r} currentUserId={viewerId} isAdmin={isAdmin} index={index} total={reels.length} onRefresh={() => setRetryKey((key) => key + 1)} />
          ))}
        </div>
      )}
    </div>
  );
}

function ReelCard({ reel, currentUserId, isAdmin, index, total, onRefresh }: { reel: Reel; currentUserId?: string; isAdmin: boolean; index: number; total: number; onRefresh: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [liked, setLiked] = useState(false);
  const [actorId, setActorId] = useState(firebaseAuth?.currentUser?.uid ?? "");
  const [likes, setLikes] = useState(Number(reel.likesCount) || 0);
  const [views, setViews] = useState(Number(reel.viewsCount) || 0);
  const viewedRef = useRef(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showReportDialog, setShowReportDialog] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [reporting, setReporting] = useState(false);
  const [editCaption, setEditCaption] = useState(reel.caption || "");
  const [editVehicleId, setEditVehicleId] = useState(reel.vehicleId || "");
  const [saving, setSaving] = useState(false);

  const isOwner = currentUserId && (reel.authorId === currentUserId || reel.authorPhone === currentUserId);
  const canEdit = isOwner || isAdmin;

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const observer = new IntersectionObserver(
      async (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            video.play().then(() => setPlaying(true)).catch(() => {});
            if (!viewedRef.current && realtimeDb) {
              viewedRef.current = true;
              try {
                const result = await runTransaction(ref(realtimeDb, `reels/${reel.id}/viewsCount`), (current) => (Number(current) || 0) + 1);
                setViews(Number(result.snapshot.val()) || 0);
              } catch (e) {
                console.error("Failed to increment views:", e);
              }
            }
          } else {
            video.pause();
            setPlaying(false);
          }
        }
      },
      { threshold: [0, 0.6, 1] },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [reel.id]);

  useEffect(() => {
    const database = realtimeDb;
    if (!database) return;
    const uid = firebaseAuth?.currentUser && !firebaseAuth.currentUser.isAnonymous ? firebaseAuth.currentUser.uid : null;
    setActorId(uid ?? "");
    const likedRef = ref(database, `reels/${reel.id}/likedBy`);
    const handleValue = (snapshot: { val: () => unknown }) => {
      const users = snapshot.val();
      const likedUsers = users && typeof users === "object" ? users as Record<string, unknown> : {};
      setLiked(uid ? Object.prototype.hasOwnProperty.call(likedUsers, uid) : false);
      setLikes(Object.keys(likedUsers).length);
    };
    onValue(likedRef, handleValue, (error) => console.error("[v0] Reel like status read failed", error));
    return () => off(likedRef, "value", handleValue);
  }, [reel.id]);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setPlaying(false);
    }
  }, []);

  const handleLike = async () => {
    const database = realtimeDb;
    if (!database || !actorId || firebaseAuth?.currentUser?.uid !== actorId) {
      toast.error("يرجى تسجيل الدخول للمتابعة.");
      return;
    }
    const newLiked = !liked;
    const previousCount = likes;
    setLiked(newLiked);
    setLikes(Math.max(0, previousCount + (newLiked ? 1 : -1)));
    try {
      const likedByRef = ref(database, `reels/${reel.id}/likedBy`);
      const result = await runTransaction(likedByRef, (current) => {
        const users = current && typeof current === "object" ? { ...current } as Record<string, boolean> : {};
        if (newLiked) users[actorId] = true;
        else delete users[actorId];
        return users;
      });
      if (!result.committed) throw new Error("Reel like transaction was not committed");
      const count = Object.keys(result.snapshot.val() ?? {}).length;
      setLikes(count);
    } catch (error) {
      console.error("[v0] Failed to update Reel like", error);
      setLiked(!newLiked);
      setLikes(previousCount);
      toast.error("تعذر تحديث الإعجاب. تحقق من صلاحيات قاعدة البيانات.");
    }
  };

  const handleReport = async () => {
    if (!reportReason.trim()) { toast.error("Please describe the issue"); return; }
    const database = realtimeDb;
    if (!database) { toast.error("Firebase is unavailable"); return; }
    setReporting(true);
    try {
      const reportRef = push(ref(database, "reports"));
      await set(reportRef, {
        id: reportRef.key,
        contentType: "reel",
        contentId: reel.id,
        contentTitle: reel.caption || "Reel",
        reporterId: currentUserId || "anonymous",
        reason: reportReason.trim(),
        status: "pending",
        createdAt: new Date().toISOString(),
      });
      toast.success("Report submitted. Admin will review it.");
      setShowReportDialog(false);
      setReportReason("");
    } catch (err) {
      toast.error("Failed to submit report");
    } finally {
      setReporting(false);
    }
  };

  const handleEdit = async () => {
    const database = realtimeDb;
    if (!database) { toast.error("Firebase is unavailable"); return; }
    setSaving(true);
    try {
      await update(ref(database, `reels/${reel.id}`), {
        caption: editCaption || null,
        vehicleId: editVehicleId || null,
      });
      toast.success("تم تحديث الريل");
      setShowEditDialog(false);
      onRefresh();
    } catch (e) {
      console.error("Failed to update reel:", e);
      toast.error("فشل في تحديث الريل");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const database = realtimeDb;
    if (!database) { toast.error("Firebase is unavailable"); return; }
    setSaving(true);
    try {
      await remove(ref(database, `reels/${reel.id}`));
      toast.success("تم حذف الريل");
      setShowDeleteDialog(false);
      onRefresh();
    } catch (e) {
      console.error("Failed to delete reel:", e);
      toast.error("فشل في حذف الريل");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div
        ref={containerRef}
      className="h-full min-h-full w-full snap-start relative flex flex-col items-center justify-center overflow-hidden bg-black"
      >
        <div
          className="relative h-full w-full max-w-[480px] overflow-hidden rounded-2xl bg-black shadow-2xl ring-1 ring-white/10"
          onClick={togglePlay}
        >
          {videoFailed ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-charcoal p-6 text-center">
              <Film className="h-10 w-10 text-gold" />
              <p className="text-sm text-white/75">تعذر تشغيل هذا الفيديو. جرّب الريل التالي.</p>
            </div>
          ) : (
            <video
              ref={videoRef}
              src={reel.videoUrl}
              className="h-full w-full object-cover"
              loop
              playsInline
              muted
              controls={false}
              preload="metadata"
              onError={() => setVideoFailed(true)}
            />
          )}
          {!playing && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 pointer-events-none">
              <div className="h-16 w-16 rounded-full bg-gold/20 grid place-items-center">
                <div className="h-0 w-0 border-l-[20px] border-l-white border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent ml-1" />
              </div>
            </div>
          )}

          <div className="absolute top-3 left-1/2 -translate-x-1/2 z-20 rounded-full bg-black/50 px-2.5 py-0.5 text-[11px] font-medium text-white/80 backdrop-blur-sm pointer-events-none">
            {index + 1} / {total}
          </div>

          <div className="absolute bottom-0 left-0 right-0 p-4 pb-6 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none">
            <div className="flex items-center gap-2.5 mb-2">
              <div className="h-9 w-9 rounded-full gold-gradient grid place-items-center ring-2 ring-gold/40">
                <span className="text-xs font-bold text-gold-foreground">
                  {(reel.author?.first_name || reel.authorPhone)?.[0]?.toUpperCase() || "?"}
                </span>
              </div>
              <div>
                <div className="text-sm font-semibold text-white leading-tight">
                  {reel.author?.first_name || "مستخدم"} {reel.author?.last_name || ""}
                </div>
                {reel.authorPhone && <div className="text-[10px] text-white/60">{reel.authorPhone}</div>}
              </div>
              {reel.vehicleId && (
                <Link
                  to={`/vehicle/$id`}
                  params={{ id: reel.vehicleId }}
                  onClick={(e) => e.stopPropagation()}
                  className="ms-auto rounded-full border border-gold/50 bg-gold/15 px-3 py-1 text-[11px] font-medium text-gold backdrop-blur-sm"
                >
                  عرض السيارة
                </Link>
              )}
            </div>
            {reel.caption && (
              <p className="text-sm leading-relaxed text-white/90 line-clamp-2" dir="auto">{reel.caption}</p>
            )}
          </div>

          <div className="absolute left-3 bottom-24 flex flex-col items-center gap-4 z-10">
            <button onClick={(e) => { e.stopPropagation(); handleLike(); }} className="flex flex-col items-center gap-0.5 transition-transform active:scale-90" aria-label="Like">
              <Heart className={`h-7 w-7 drop-shadow-lg transition-all ${liked ? "text-red-500 fill-red-500 scale-110" : "text-white"}`} />
              <span className="text-[11px] text-white font-medium drop-shadow">{likes}</span>
            </button>
            <div className="flex flex-col items-center gap-0.5" aria-label="Views">
              <Eye className="h-6 w-6 text-white/85 drop-shadow" />
              <span className="text-[11px] text-white/85 font-medium drop-shadow">{views}</span>
            </div>
            <AnalyzeWithGrandouButton listing={reel.caption || "منشور سيارة من GRAND Auto Luxe"} className="border-white/40 text-white" />
            <ShareButton title={reel.caption || "Reel من GRAND Auto Luxe"} path={`/reels#${reel.id}`} className="flex-col text-white" />
            {reel.vehicleId && (
              <Link to={`/vehicle/$id`} params={{ id: reel.vehicleId }} onClick={(e) => e.stopPropagation()} aria-label="Open vehicle">
                <ExternalLink className="h-6 w-6 text-gold hover:text-gold/80 drop-shadow" />
              </Link>
            )}
            {!isOwner && (
              <button onClick={(e) => { e.stopPropagation(); setShowReportDialog(true); }} className="flex flex-col items-center gap-0.5" aria-label="Report">
                <Flag className="h-6 w-6 text-white/70 hover:text-red-500 transition-colors drop-shadow" />
                <span className="text-[11px] text-white/70">تبليغ</span>
              </button>
            )}
            {canEdit && (
              <>
                <button onClick={(e) => { e.stopPropagation(); setShowEditDialog(true); }} className="flex flex-col items-center gap-0.5" aria-label="Edit reel">
                  <Pencil className="h-6 w-6 text-gold hover:text-gold/80 drop-shadow" />
                  <span className="text-[11px] text-gold">تعديل</span>
                </button>
                <button onClick={(e) => { e.stopPropagation(); setShowDeleteDialog(true); }} className="flex flex-col items-center gap-0.5" aria-label="Delete reel">
                  <Trash2 className="h-6 w-6 text-red-500 hover:text-red-400 drop-shadow" />
                  <span className="text-[11px] text-red-500">حذف</span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Edit Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-md bg-background border-gold/40">
          <DialogHeader>
            <DialogTitle className="gold-text">تعديل الريل</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label className="text-xs text-muted-foreground">ا��وصف (Caption)</Label>
              <Textarea
                value={editCaption}
                onChange={(e) => setEditCaption(e.target.value)}
                placeholder="أضف وصفاً..."
                className="bg-charcoal mt-1"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">Vehicle ID (optional)</Label>
              <Input
                value={editVehicleId}
                onChange={(e) => setEditVehicleId(e.target.value)}
                placeholder="معرف السيارة"
                className="bg-charcoal mt-1"
              />
            </div>
            <div className="flex gap-2">
              <Button variant="gold" onClick={handleEdit} disabled={saving}>
                {saving ? "جاري الحفظ..." : "حفظ التغييرات"}
              </Button>
              <Button variant="ghost" onClick={() => setShowEditDialog(false)}>إلغاء</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <DialogContent className="max-w-sm bg-background border-gold/40">
          <DialogHeader>
            <DialogTitle className="text-red-500">حذف الريل</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground text-sm">هل أنت متأكد من حذف هذا الريل؟ لا يمكن التراجع عن هذا الإجراء.</p>
          <div className="flex gap-2 mt-4">
            <Button variant="destructive" onClick={handleDelete} disabled={saving}>
              {saving ? "جاري الحذف..." : "حذف"}
            </Button>
            <Button variant="ghost" onClick={() => setShowDeleteDialog(false)}>إلغاء</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Report Dialog */}
      <Dialog open={showReportDialog} onOpenChange={setShowReportDialog}>
        <DialogContent className="max-w-md bg-background border-gold/40">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-destructive">
              <Flag className="h-5 w-5" /> تبليغ عن محتوى / Report
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">صف سبب التبليغ. سيقوم المسؤول بمراجعته.</p>
          <Textarea
            value={reportReason}
            onChange={(e) => setReportReason(e.target.value)}
            placeholder="e.g. inappropriate content, spam, scam..."
            className="bg-charcoal min-h-[80px]"
          />
          <div className="flex gap-2">
            <Button variant="destructive" onClick={handleReport} disabled={reporting}>
              {reporting ? "Submitting..." : "Submit Report"}
            </Button>
            <Button variant="ghost" onClick={() => setShowReportDialog(false)}>Cancel</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
