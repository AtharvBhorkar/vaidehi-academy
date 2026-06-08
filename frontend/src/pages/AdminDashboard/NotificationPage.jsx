import {
  Clock,
  Trash,
  Loader2,
  RefreshCw,
  Bell,
  CreditCard,
  GraduationCap,
  MessageCircle,
  MoreHorizontal,
  CheckCircle,
  X,
  ExternalLink,
  User,
  BookOpen,
  Mail,
  Phone,
  ChevronLeft,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { api } from "../../lib/api";

/* ─────────────────── DESIGN TOKENS ─────────────────── */
const C = {
  bg: "#FAF7F2",
  bgGrad: "linear-gradient(135deg, #FAF7F2 0%, #F6EFE3 100%)",
  surface: "#FFFFFF",
  primary: "#74271E",
  secondary: "#9B3A28",
  gold: "#C9A050",
  goldLight: "#E5C887",
  border: "#ECE7DD",
  text: "#1F1F1F",
  muted: "#6B7280",
  success: "#16A34A",
  warning: "#D97706",
  danger: "#DC2626",
};

/* ─────────────────── CATEGORY CONFIG ─────────────────── */
const CATEGORIES = [
  { id: "all", label: "All", icon: Bell, accent: C.primary, bg: "#FDF1EF" },
  { id: "payment", label: "Payments", icon: CreditCard, accent: C.gold, bg: "#FEF9EE" },
  { id: "enrollment", label: "Enrollment", icon: GraduationCap, accent: C.primary, bg: "#FDF1EF" },
  { id: "student_query", label: "Student Query", icon: MessageCircle, accent: "#3B6FD4", bg: "#EEF3FD" },
  { id: "others", label: "Others", icon: MoreHorizontal, accent: C.muted, bg: "#F3F4F6" },
];

/* ─────────────────── SKELETON CARD ─────────────────── */
function SkeletonCard() {
  return (
    <div className="bg-white rounded-3xl border border-[#ECE7DD] p-5 flex gap-4 animate-pulse">
      <div className="w-11 h-11 rounded-2xl bg-gray-100 flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3 w-24 rounded bg-gray-100" />
        <div className="h-4 w-3/4 rounded bg-gray-100" />
        <div className="h-3 w-1/2 rounded bg-gray-100" />
      </div>
      <div className="w-16 h-6 rounded-full bg-gray-100 self-start" />
    </div>
  );
}

/* ─────────────────── HERO BACKGROUND BLOBS ─────────────────── */
function HeroBlobs() {
  return (
    <>
      {/* Sacred geometry watermark */}
      <svg className="absolute right-8 top-1/2 -translate-y-1/2 opacity-[0.07] pointer-events-none" width="200" height="200" viewBox="0 0 200 200">
        <circle cx="100" cy="100" r="90" fill="none" stroke="white" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="60" fill="none" stroke="white" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="30" fill="none" stroke="white" strokeWidth="0.8" />
        {[0, 60, 120, 180, 240, 300].map(a => {
          const rad = (a * Math.PI) / 180;
          const x = 100 + 90 * Math.cos(rad);
          const y = 100 + 90 * Math.sin(rad);
          return <circle key={a} cx={x} cy={y} r="30" fill="none" stroke="white" strokeWidth="0.8" />;
        })}
        <polygon points="100,10 190,55 190,145 100,190 10,145 10,55" fill="none" stroke="white" strokeWidth="0.8" />
      </svg>

      {/* Golden flowing lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="#C9A050" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
        {[0.3, 0.5, 0.7].map((y, i) => (
          <motion.path
            key={i}
            d={`M 0 ${y * 100}% Q 30% ${(y - 0.15) * 100}%, 50% ${y * 100}% T 100% ${y * 100}%`}
            stroke="url(#lineGrad)"
            strokeWidth="1"
            fill="none"
            animate={{
              d: [
                `M 0 ${y * 100}% Q 30% ${(y - 0.15) * 100}%, 50% ${y * 100}% T 100% ${y * 100}%`,
                `M 0 ${y * 100}% Q 30% ${(y + 0.1) * 100}%, 50% ${y * 100}% T 100% ${y * 100}%`,
                `M 0 ${y * 100}% Q 30% ${(y - 0.15) * 100}%, 50% ${y * 100}% T 100% ${y * 100}%`,
              ]
            }}
            transition={{ duration: 6 + i * 2, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </svg>

      {/* Mesh gradient blobs */}
      <div className="absolute -left-8 -bottom-8 w-48 h-48 rounded-full opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, #D06620 0%, transparent 70%)" }}
      />
      <div className="absolute right-1/4 -top-4 w-32 h-32 rounded-full opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, #C9A050 0%, transparent 70%)" }}
      />
    </>
  );
}

/* ─────────────────── PAGE BACKGROUND DECOR ─────────────────── */
function PageDecor() {
  return (
    <>
      {/* Corner blob top-right */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{ background: "radial-gradient(circle at top right, rgba(196,144,75,0.08) 0%, transparent 60%)" }}
      />
      {/* Bottom left */}
      <div className="fixed bottom-0 left-0 w-[400px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(circle at bottom left, rgba(116,39,30,0.06) 0%, transparent 60%)" }}
      />
      {/* Dot grid top-right */}
      <svg className="fixed top-6 right-6 opacity-20 pointer-events-none" width="80" height="80">
        {[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => (
          <circle key={`${r}-${c}`} cx={c * 20 + 10} cy={r * 20 + 10} r="1.5" fill={C.primary} />
        )))}
      </svg>
      {/* Dot grid bottom-left */}
      <svg className="fixed bottom-6 left-6 opacity-20 pointer-events-none" width="60" height="60">
        {[0, 1, 2].map(r => [0, 1, 2].map(c => (
          <circle key={`${r}-${c}`} cx={c * 20 + 10} cy={r * 20 + 10} r="1.5" fill={C.gold} />
        )))}
      </svg>
    </>
  );
}

/* ─────────────────── NOTIFICATION CARD ─────────────────── */
function NotificationCard({ item, onDelete, onMarkRead, onClick, deletingId }) {
  const cat = CATEGORIES.find(c => c.id === item.type) || CATEGORIES[0];
  const Icon = cat.icon;

  const priorityBar = {
    HIGH: "from-red-500 to-red-400",
    MEDIUM: "from-amber-500 to-amber-400",
    LOW: "from-gray-300 to-gray-200",
  }[item.priority] || "from-gray-300 to-gray-200";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 80, scale: 0.96, transition: { duration: 0.3 } }}
      whileHover={{ y: -3, boxShadow: "0 12px 40px rgba(116,39,30,0.10)" }}
      onClick={() => onClick(item)}
      className="relative bg-white rounded-3xl border overflow-hidden cursor-pointer transition-all duration-200 group"
      style={{ borderColor: item.isRead ? C.border : "rgba(116,39,30,0.18)" }}
    >
      {/* Priority accent left bar */}
      {!item.isRead && (
        <div className={`absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b ${priorityBar} rounded-l-3xl`} />
      )}

      <div className="flex items-start gap-4 p-5 pl-6">
        {/* Icon badge */}
        <div
          className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm"
          style={{ background: cat.bg, color: cat.accent }}
        >
          <Icon size={18} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1.5">
            <span
              className="text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wide"
              style={{ background: cat.bg, color: cat.accent }}
            >
              {item.type.replace("_", " ")}
            </span>
            {item.priority === "HIGH" && (
              <span className="text-[9px] px-2 py-0.5 rounded-full bg-red-50 text-red-600 font-bold uppercase tracking-wide border border-red-100">
                Urgent
              </span>
            )}
            {!item.isRead && (
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 2.5 }}
                className="w-2 h-2 rounded-full bg-blue-500"
              />
            )}
          </div>

          <p className={`text-sm font-semibold truncate ${item.isRead ? "text-gray-500" : "text-[#1F1F1F]"}`}>
            {item.title}
          </p>

          {item.message && (
            <p className="text-xs text-gray-400 mt-1 line-clamp-2 leading-relaxed">
              {item.message}
            </p>
          )}

          {item.metadata?.amount && (
            <span className="inline-block mt-2 text-[10px] bg-green-50 text-green-700 border border-green-100 px-2 py-0.5 rounded-full font-semibold">
              ₹{item.metadata.amount}
            </span>
          )}

          <span className="text-[10px] text-gray-300 mt-2 block font-medium">
            {timeAgo(item.createdAt)}
          </span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1.5 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          {!item.isRead && (
            <motion.button
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
              onClick={e => { e.stopPropagation(); onMarkRead(item.id); }}
              className="w-8 h-8 rounded-xl bg-green-50 text-green-600 flex items-center justify-center hover:bg-green-100 transition border border-green-100"
              title="Mark as read"
            >
              <CheckCircle size={14} />
            </motion.button>
          )}
          <motion.button
            whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.95 }}
            onClick={e => { e.stopPropagation(); onDelete(item.id); }}
            disabled={deletingId === item.id}
            className="w-8 h-8 rounded-xl bg-red-50 text-red-400 flex items-center justify-center hover:bg-red-100 transition border border-red-100 disabled:opacity-40"
          >
            {deletingId === item.id
              ? <Loader2 size={13} className="animate-spin" />
              : <Trash size={13} />
            }
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────────── HELPERS ─────────────────── */
function timeAgo(dateStr) {
  if (!dateStr) return "Just now";
  const diff = Math.floor((Date.now() - new Date(dateStr)) / 1000);
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

/* ─────────────────── MAIN PAGE ─────────────────── */
function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const [stats, setStats] = useState(null);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => { fetchNotifications(); fetchStats(); }, []);

  useEffect(() => {
    const highlightId = searchParams.get("highlight");
    if (highlightId && notifications.length > 0) {
      const n = notifications.find(n => n.id === highlightId);
      if (n) { setSelectedNotification(n); navigate("/admin/notifications", { replace: true }); }
    }
  }, [notifications, searchParams]);

  const fetchNotifications = async (filter = activeFilter, page = currentPage) => {
    try {
      setLoading(true); setError(null);
      const params = new URLSearchParams();
      if (filter !== "all") params.append("type", filter);
      params.append("limit", "10");
      params.append("page", page.toString());
      const res = await api.get(`/admin/notifications?${params.toString()}`);
      const raw = res.data?.data || [];
      const pg = res.data?.pagination || {};
      setTotalPages(pg.pages || 1); setTotal(pg.total || 0); setCurrentPage(pg.page || 1);
      setNotifications(raw.map(n => ({
        id: n._id, type: (n.type || "notification").toLowerCase(),
        subType: n.subType || null, title: n.title, message: n.message,
        priority: n.priority || "MEDIUM", actionUrl: n.actionUrl || null,
        metadata: n.metadata || {}, createdAt: n.createdAt, isRead: n.isRead,
      })));
    } catch (err) {
      console.error("Failed to fetch notifications:", err);
      setError("Failed to load notifications.");
    } finally { setLoading(false); }
  };

  const fetchStats = async () => {
    try { const res = await api.get("/admin/notifications/stats"); setStats(res.data?.data || null); }
    catch (err) { console.error("Failed to fetch stats:", err); }
  };

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId); setCurrentPage(1); fetchNotifications(filterId, 1);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) { setCurrentPage(newPage); fetchNotifications(activeFilter, newPage); }
  };

  const handleMarkAllRead = async () => {
    try {
      await api.patch("/admin/notifications/read-all");
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      fetchStats();
    } catch (err) { console.error("Failed to mark all as read:", err); }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    setNotifications(prev => prev.filter(item => item.id !== id));
    try { await api.delete(`/admin/notifications/${id}`); fetchStats(); }
    catch (err) { console.error("Failed to delete notification:", err); fetchNotifications(); }
    finally { setDeletingId(null); }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await api.patch(`/admin/notifications/${id}/read`);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
      fetchStats();
    } catch (err) { console.error("Failed to mark as read:", err); }
  };

  const handleNotificationClick = (notification) => {
    setSelectedNotification(notification);
    if (!notification.isRead) handleMarkAsRead(notification.id);
  };

  const handleActionClick = (e, actionUrl) => {
    e.stopPropagation();
    if (actionUrl) { navigate(actionUrl); setSelectedNotification(null); }
  };

  const getBadgeCount = (categoryId) => {
    if (!stats) return 0;
    if (categoryId === "all") return stats.all?.unread || 0;
    return stats[categoryId]?.unread || 0;
  };

  const formatDetails = (notification) => {
    const details = [];
    const { metadata } = notification;
    if (metadata) {
      if (metadata.courseName) details.push({ label: "Course Name", value: metadata.courseName, isBold: true });
      if (metadata.totalPrice && (metadata.totalPaid !== undefined || metadata.remainingAmount !== undefined)) {
        details.push({ label: "Total Price", value: `₹${metadata.totalPrice}`, isBold: true });
        if (metadata.totalPaid !== undefined) details.push({ label: "Total Paid", value: `₹${metadata.totalPaid}`, isBold: true });
        if (metadata.remainingAmount !== undefined && metadata.remainingAmount > 0)
          details.push({ label: "Remaining", value: `₹${metadata.remainingAmount.toFixed(2)}`, isBold: true });
      } else if (metadata.totalPrice) {
        details.push({ label: "Total Price", value: `₹${metadata.totalPrice}`, isBold: true });
        const paidAmount = metadata.paidPrice || metadata.paidAmount || metadata.amount || 0;
        const remainingAmount = metadata.totalPrice - paidAmount;
        if (remainingAmount > 0) details.push({ label: "Remaining Amount", value: `₹${remainingAmount.toFixed(2)}`, isBold: true });
      }
      if (metadata.discountAmount) details.push({ label: "Discount", value: `₹${metadata.discountAmount}`, isBold: true });
      if (metadata.paidPrice || metadata.paidAmount) details.push({ label: "Paid Price", value: `₹${metadata.paidPrice || metadata.paidAmount}`, isBold: true });
      if (metadata.paymentId) details.push({ label: "Payment ID", value: String(metadata.paymentId).slice(-8) });
      if (metadata.amount && !metadata.paidPrice && !metadata.paidAmount && !metadata.totalPaid)
        details.push({ label: "Amount Paid", value: `₹${metadata.amount}`, isBold: true });
      if (metadata.inquiryId) details.push({ label: "Inquiry ID", value: String(metadata.inquiryId).slice(-8) });
      if (metadata.enrollmentId) details.push({ label: "Enrollment ID", value: String(metadata.enrollmentId) });
      if (metadata.isTest) details.push({ label: "Note", value: "Test Payment" });
    }
    if (notification.createdAt) details.push({ label: "Received", value: new Date(notification.createdAt).toLocaleString() });
    return details;
  };

  const getCategoryColor = (type) => {
    const cat = CATEGORIES.find(c => c.id === type);
    return cat?.accent || C.muted;
  };
  const getCategoryBg = (type) => {
    const cat = CATEGORIES.find(c => c.id === type);
    return cat?.bg || "#F3F4F6";
  };
  const getCategoryIcon = (type) => {
    const cat = CATEGORIES.find(c => c.id === type);
    if (cat) { const Icon = cat.icon; return <Icon size={16} />; }
    return <Bell size={16} />;
  };

  return (
    <div
      className="min-h-screen relative"
      style={{ background: "transparent" }}
    >
      <PageDecor />

      <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 py-8 md:py-10">

        {/* ── HERO BANNER ── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative rounded-[28px] overflow-hidden mb-8 shadow-xl"
          style={{ background: "linear-gradient(135deg, #74271E 0%, #A33D25 55%, #D06620 100%)", minHeight: 140 }}
        >
          <HeroBlobs />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 md:p-8">
            {/* Left: icon + text */}
            <div className="flex items-center gap-5">
              {/* Luxury notification badge */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="flex-shrink-0"
              >
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg relative"
                  style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}
                >
                  <Bell size={28} className="text-white" />
                  {getBadgeCount("all") > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full text-[10px] font-bold text-[#74271E] flex items-center justify-center shadow"
                      style={{ background: C.gold }}
                    >
                      {getBadgeCount("all") > 99 ? "99+" : getBadgeCount("all")}
                    </span>
                  )}
                </div>
              </motion.div>

              <div>
                <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  Notification Center
                </h1>
                <p className="text-white/70 text-sm mt-1">
                  Stay updated with academy activities & smart alerts
                </p>
              </div>
            </div>

            {/* Right: actions */}
            <div className="flex items-center gap-3 flex-shrink-0">
              <motion.button
                whileHover={{ scale: 1.06, background: "rgba(255,255,255,0.2)" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => fetchNotifications()}
                disabled={loading}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition"
                style={{ background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.18)" }}
                title="Refresh"
              >
                <RefreshCw size={16} className={`text-white ${loading ? "animate-spin" : ""}`} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleMarkAllRead}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg transition"
                style={{ background: C.gold, color: "#74271E" }}
              >
                <CheckCircle size={15} />
                <span>Mark All Read</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* ── FILTER TABS ── */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="bg-white rounded-2xl border p-1.5 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 mb-6 shadow-sm"
          style={{ borderColor: C.border }}
        >
          <LayoutGroup>
            {CATEGORIES.map(cat => {
              const Icon = cat.icon;
              const isActive = activeFilter === cat.id;
              const badge = getBadgeCount(cat.id);
              return (
                <motion.button
                  key={cat.id}
                  onClick={() => handleFilterChange(cat.id)}
                  className="relative flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wide transition-colors duration-150 flex-1 min-w-[80px] justify-center"
                  style={{ color: isActive ? "white" : C.muted }}
                  whileTap={{ scale: 0.97 }}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute inset-0 rounded-xl"
                      style={{ background: C.primary }}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.45 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Icon size={13} />
                    {cat.label}
                  </span>
                  {badge > 0 && (
                    <span
                      className="relative z-10 w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center"
                      style={{
                        background: isActive ? C.gold : "#FDF1EF",
                        color: isActive ? "#74271E" : C.primary,
                      }}
                    >
                      {badge > 9 ? "9+" : badge}
                    </span>
                  )}
                </motion.button>
              );
            })}
          </LayoutGroup>
        </motion.div>

        {/* ── LOADING SKELETONS ── */}
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}>
                <SkeletonCard />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* ── ERROR ── */}
        {!loading && error && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl border border-red-100 p-10 flex flex-col items-center text-center shadow-sm"
          >
            <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-4"
              style={{ background: "#FEF2F2" }}
            >
              <motion.div animate={{ rotate: [0, -8, 8, -8, 0] }} transition={{ duration: 0.6, delay: 0.3 }}>
                <AlertCircle size={36} className="text-red-500" />
              </motion.div>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">Failed to load notifications</h3>
            <p className="text-sm text-gray-400 mb-6">Something went wrong while fetching your notifications.</p>
            <motion.button
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => fetchNotifications()}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-sm font-bold shadow-md"
              style={{ background: C.primary }}
            >
              <RefreshCw size={14} />
              Retry
            </motion.button>
          </motion.div>
        )}

        {/* ── EMPTY STATE ── */}
        {!loading && !error && notifications.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl border p-12 flex flex-col items-center text-center shadow-sm"
            style={{ borderColor: C.border }}
          >
            {/* Illustration */}
            <div className="relative mb-6">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-24 h-24 rounded-3xl flex items-center justify-center shadow-md"
                style={{ background: "#FDF1EF" }}
              >
                <Bell size={40} style={{ color: C.primary }} />
              </motion.div>
              {/* Floating dots */}
              {[[-20, -10], [24, -18], [28, 16], [-22, 20]].map(([x, y], i) => (
                <motion.div key={i}
                  className="absolute w-2.5 h-2.5 rounded-full"
                  style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, background: i % 2 === 0 ? C.gold : C.primary, opacity: 0.5 }}
                  animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.9, 0.5] }}
                  transition={{ duration: 2 + i * 0.5, repeat: Infinity, delay: i * 0.4 }}
                />
              ))}
            </div>
            <h3 className="text-xl font-black mb-1" style={{ color: C.text, fontFamily: "'Georgia', serif" }}>
              No Notifications Yet
            </h3>
            <p className="text-sm mb-7" style={{ color: C.muted }}>
              Nothing here for the selected filter. New activities will appear here.
            </p>
            <motion.button
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => fetchNotifications()}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white text-sm font-semibold shadow"
              style={{ background: C.primary }}
            >
              <RefreshCw size={14} />
              Refresh Notifications
            </motion.button>
          </motion.div>
        )}

        {/* ── NOTIFICATION LIST ── */}
        {!loading && !error && notifications.length > 0 && (
          <div className="space-y-3">
            <AnimatePresence>
              {notifications.map(item => (
                <NotificationCard
                  key={item.id}
                  item={item}
                  onDelete={handleDelete}
                  onMarkRead={handleMarkAsRead}
                  onClick={handleNotificationClick}
                  deletingId={deletingId}
                />
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* ── PAGINATION ── */}
        {!loading && !error && totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-between mt-8"
          >
            <span className="text-xs font-medium" style={{ color: C.muted }}>
              Showing {(currentPage - 1) * 10 + 1}–{Math.min(currentPage * 10, total)} of {total}
            </span>
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="w-9 h-9 rounded-xl border flex items-center justify-center transition disabled:opacity-30"
                style={{ borderColor: C.border, color: C.primary }}
              >
                <ChevronLeft size={16} />
              </motion.button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <motion.button
                  key={page}
                  whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
                  onClick={() => handlePageChange(page)}
                  className="w-9 h-9 rounded-xl text-sm font-semibold transition border"
                  style={{
                    background: page === currentPage ? C.primary : C.surface,
                    color: page === currentPage ? "white" : C.text,
                    borderColor: page === currentPage ? C.primary : C.border,
                  }}
                >
                  {page}
                </motion.button>
              ))}

              <motion.button
                whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="w-9 h-9 rounded-xl border flex items-center justify-center transition disabled:opacity-30"
                style={{ borderColor: C.border, color: C.primary }}
              >
                <ChevronRight size={16} />
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>

      {/* ── NOTIFICATION DETAIL MODAL ── */}
      <AnimatePresence>
        {selectedNotification && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.35)", backdropFilter: "blur(4px)" }}
            onClick={() => setSelectedNotification(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 24 }}
              transition={{ type: "spring", bounce: 0.18, duration: 0.45 }}
              onClick={e => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col"
              style={{ maxHeight: "90vh", border: `1px solid ${C.border}` }}
            >
              {/* Modal Header */}
              <div className="relative overflow-hidden flex-shrink-0 p-6"
                style={{ background: "linear-gradient(135deg, #74271E 0%, #A33D25 60%, #D06620 100%)" }}
              >
                {/* Watermark */}
                <svg className="absolute right-4 bottom-0 opacity-10" width="80" height="80" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="90" fill="none" stroke="white" strokeWidth="1" />
                  <circle cx="100" cy="100" r="55" fill="none" stroke="white" strokeWidth="1" />
                  <polygon points="100,10 190,55 190,145 100,190 10,145 10,55" fill="none" stroke="white" strokeWidth="1" />
                </svg>

                <div className="relative z-10">
                  <span
                    className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-3"
                    style={{ background: C.gold, color: C.primary }}
                  >
                    {selectedNotification.type === "student_query"
                      ? "New Registration"
                      : selectedNotification.type?.replace("_", " ").toUpperCase()}
                  </span>

                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{
                          background: getCategoryBg(selectedNotification.type),
                          color: getCategoryColor(selectedNotification.type),
                        }}
                      >
                        {getCategoryIcon(selectedNotification.type)}
                      </div>
                      <h3 className="text-base font-bold text-white leading-snug">
                        {selectedNotification.title}
                      </h3>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                      onClick={() => setSelectedNotification(null)}
                      className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center"
                      style={{ background: "rgba(255,255,255,0.15)" }}
                    >
                      <X size={16} className="text-white" />
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto flex-1 space-y-5">
                {/* User info */}
                {selectedNotification.metadata?.userDetails && (
                  <div className="rounded-2xl p-4 border" style={{ background: "#FAF7F2", borderColor: C.border }}>
                    <p className="text-[10px] uppercase font-bold tracking-widest mb-3" style={{ color: C.gold }}>
                      User Information
                    </p>
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-2xl flex items-center justify-center font-bold text-white flex-shrink-0 shadow-sm"
                        style={{ background: C.primary }}
                      >
                        {selectedNotification.metadata.userDetails.name?.charAt(0) || "U"}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-sm truncate" style={{ color: C.text }}>
                          {selectedNotification.metadata.userDetails.name}
                        </p>
                        <p className="text-xs truncate" style={{ color: C.muted }}>
                          {selectedNotification.metadata.userDetails.email}
                        </p>
                        {selectedNotification.metadata.userDetails.phone && selectedNotification.metadata.userDetails.phone !== "N/A" && (
                          <p className="text-xs" style={{ color: C.muted }}>
                            {selectedNotification.metadata.userDetails.phone}
                          </p>
                        )}
                        {(selectedNotification.metadata.enrollmentId || selectedNotification.metadata.userDetails?.enrollmentId) && (
                          <p className="text-[10px] font-semibold mt-1" style={{ color: C.primary }}>
                            Enrollment ID: {selectedNotification.metadata.enrollmentId || selectedNotification.metadata.userDetails?.enrollmentId}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Message */}
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-widest mb-2" style={{ color: C.muted }}>
                    Message
                  </p>
                  <p className="text-sm leading-relaxed" style={{ color: C.text }}>
                    {selectedNotification.message}
                  </p>
                </div>

                {/* Details */}
                <div className="border-t pt-5" style={{ borderColor: C.border }}>
                  <p className="text-[10px] uppercase font-bold tracking-widest mb-3" style={{ color: C.muted }}>
                    Additional Details
                  </p>
                  <div className="space-y-2">
                    {formatDetails(selectedNotification).map((detail, index) => (
                      <div
                        key={index}
                        className={`flex justify-between items-center text-sm py-1.5 px-3 rounded-xl ${detail.isBold ? "" : ""}`}
                        style={{ background: detail.isBold ? "#FAF7F2" : "transparent" }}
                      >
                        <span className="text-xs" style={{ color: C.muted }}>{detail.label}</span>
                        {detail.isAction ? (
                          <button
                            onClick={e => handleActionClick(e, detail.value)}
                            className="flex items-center gap-1 text-xs font-semibold hover:underline"
                            style={{ color: C.primary }}
                          >
                            {detail.value} <ExternalLink size={11} />
                          </button>
                        ) : (
                          <span
                            className="text-xs font-semibold"
                            style={{ color: detail.isBold ? C.primary : C.text }}
                          >
                            {detail.value}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t flex-shrink-0" style={{ borderColor: C.border }}>
                <motion.button
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedNotification(null)}
                  className="w-full py-3 rounded-2xl text-sm font-semibold border transition"
                  style={{ borderColor: C.border, color: C.muted }}
                >
                  Close
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default NotificationsPage;