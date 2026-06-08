import React, { useRef, useEffect, useState } from "react";
import {
  Bell,
  BellRing,
  X,
  CreditCard,
  GraduationCap,
  MessageCircle,
  MoreHorizontal,
  ChevronRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { AlertTriangle, TicketPercent, Tag, Mail } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "../../lib/api";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/useAuthHook";
import { MdMenu } from "react-icons/md";

/* ─── Injected styles (once) ─────────────────────────────── */
const HEADER_STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600&family=DM+Sans:wght@300;400;500&display=swap');

.hdr-root {
  --crimson:   #74271E;
  --crimson-d: #5a1b14;
  --crimson-l: #8a2a1f;
  --gold:      #D4AF37;
  --gold-dim:  rgba(212,175,55,0.55);
  --gold-glow: rgba(212,175,55,0.12);
  --cream:     #F5ECD7;
  --glass-bg:  rgba(90,27,20,0.82);
  font-family: 'DM Sans', sans-serif;
}

/* Subtle animated shimmer on the gold border */
@keyframes borderShimmer {
  0%   { background-position: 200% center; }
  100% { background-position: -200% center; }
}
@keyframes pulseUnread {
  0%,100% { box-shadow: 0 0 0 0 rgba(212,175,55,0.5); }
  50%      { box-shadow: 0 0 0 5px rgba(212,175,55,0); }
}
.hdr-unread-dot { animation: pulseUnread 2s ease-in-out infinite; }

/* Notification item hover */
.notif-item {
  transition: background 0.2s ease, transform 0.18s ease;
}
.notif-item:hover {
  background: rgba(212,175,55,0.12) !important;
  transform: translateX(3px);
}

/* Avatar ring */
.avatar-ring {
  background: conic-gradient(#D4AF37 0deg, #f0d060 120deg, #D4AF37 240deg, #c9a028 360deg);
  animation: spin 8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* Filter pill */
.filter-pill {
  transition: all 0.2s cubic-bezier(0.4,0,0.2,1);
  cursor: pointer;
  border: 1px solid transparent;
}
.filter-pill:hover { border-color: var(--gold-dim); }
.filter-pill.active {
  background: var(--gold) !important;
  color: var(--crimson) !important;
  font-weight: 600;
}

/* Icon button */
.hdr-icon-btn {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(212,175,55,0.2);
  color: var(--gold);
  cursor: pointer;
  transition: all 0.2s ease;
}
.hdr-icon-btn:hover {
  background: var(--gold);
  color: var(--crimson);
  border-color: var(--gold);
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(212,175,55,0.25);
}

/* Scrollbar in notification list */
.notif-scroll::-webkit-scrollbar { width: 3px; }
.notif-scroll::-webkit-scrollbar-track { background: transparent; }
.notif-scroll::-webkit-scrollbar-thumb { background: var(--gold-dim); border-radius: 2px; }
`;

function injectStyles() {
  if (typeof document !== "undefined" && !document.getElementById("hdr-styles")) {
    const el = document.createElement("style");
    el.id = "hdr-styles";
    el.textContent = HEADER_STYLES;
    document.head.appendChild(el);
  }
}

/* ─── Icon resolver ───────────────────────────────────────── */
function getAlertIcon(type, size = 15) {
  const props = { size };
  switch (type) {
    case "coupon":      return <TicketPercent   {...props} />;
    case "payment":     return <CreditCard      {...props} />;
    case "discount":    return <Tag             {...props} />;
    case "inquiry":     return <Mail            {...props} />;
    case "enrollment":  return <GraduationCap   {...props} />;
    case "student_query": return <MessageCircle {...props} />;
    case "others":      return <MoreHorizontal  {...props} />;
    default:            return <AlertTriangle   {...props} />;
  }
}

/* ─── Alert type → accent color ──────────────────────────── */
const TYPE_COLOR = {
  payment:       { bg: "rgba(34,197,94,0.12)",  text: "#22c55e"  },
  enrollment:    { bg: "rgba(59,130,246,0.12)",  text: "#60a5fa"  },
  student_query: { bg: "rgba(168,85,247,0.12)", text: "#c084fc"  },
  coupon:        { bg: "rgba(251,191,36,0.12)",  text: "#fbbf24"  },
  discount:      { bg: "rgba(251,191,36,0.12)",  text: "#fbbf24"  },
  inquiry:       { bg: "rgba(244,114,182,0.12)", text: "#f472b6"  },
  others:        { bg: "rgba(156,163,175,0.12)", text: "#9ca3af"  },
};
function typeAccent(type) {
  return TYPE_COLOR[type] || { bg: "rgba(212,175,55,0.12)", text: "#D4AF37" };
}

/* ─── Notification detail modal ──────────────────────────── */
function NotificationModal({ notification, onClose }) {
  if (!notification) return null;
  const accent = typeAccent((notification.type || "").toLowerCase());

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{
          position: "fixed", inset: 0, zIndex: 999999,
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "1rem",
        }}
        onClick={onClose}
      >
        {/* Backdrop */}
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(10,3,1,0.72)",
          backdropFilter: "blur(8px)",
        }} />

        <motion.div
          initial={{ scale: 0.93, opacity: 0, y: 24 }}
          animate={{ scale: 1,    opacity: 1, y: 0  }}
          exit={  { scale: 0.93, opacity: 0, y: 24  }}
          transition={{ type: "spring", stiffness: 340, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            position: "relative",
            width: "100%", maxWidth: 480,
            background: "linear-gradient(160deg, #2a0d08 0%, #1a0704 100%)",
            border: "1px solid rgba(212,175,55,0.35)",
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(212,175,55,0.1)",
          }}
        >
          {/* Gold line top */}
          <div style={{ height: 2, background: "linear-gradient(90deg, transparent, #D4AF37 40%, #f0d060 60%, transparent)", opacity: 0.8 }} />

          {/* Header band */}
          <div style={{
            padding: "20px 24px 16px",
            display: "flex", alignItems: "flex-start", justifyContent: "space-between",
            borderBottom: "1px solid rgba(212,175,55,0.12)",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{
                width: 46, height: 46, borderRadius: 13,
                background: accent.bg,
                border: `1px solid ${accent.text}33`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: accent.text, flexShrink: 0,
              }}>
                {getAlertIcon((notification.type || "").toLowerCase(), 20)}
              </div>
              <div>
                <p style={{ margin: 0, fontFamily: "'Cinzel', serif", fontSize: 15, fontWeight: 600, color: "#F5ECD7", lineHeight: 1.3 }}>
                  {notification.title}
                </p>
                <p style={{ margin: "3px 0 0", fontSize: 11, color: "#D4AF37", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 500 }}>
                  {(notification.subType || notification.type || "notification").replace(/_/g, " ")}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              style={{
                width: 30, height: 30, borderRadius: 8,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(212,175,55,0.15)",
                color: "#D4AF37", cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(212,175,55,0.15)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
            >
              <X size={14} />
            </button>
          </div>

          {/* Body */}
          <div style={{ padding: "20px 24px 24px" }}>
            {/* User info */}
            {notification.metadata?.userDetails && (
              <div style={{
                marginBottom: 16, padding: "14px 16px",
                background: "rgba(212,175,55,0.06)",
                border: "1px solid rgba(212,175,55,0.15)",
                borderRadius: 12,
              }}>
                <p style={{ margin: "0 0 10px", fontSize: 10, color: "#D4AF37", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600 }}>
                  User
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 38, height: 38, borderRadius: "50%",
                    background: "rgba(116,39,30,0.6)",
                    border: "1.5px solid rgba(212,175,55,0.4)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontFamily: "'Cinzel', serif", fontSize: 14, fontWeight: 600,
                    color: "#D4AF37", flexShrink: 0,
                  }}>
                    {notification.metadata.userDetails.name?.charAt(0) || "U"}
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={{ margin: 0, fontWeight: 500, fontSize: 14, color: "#F5ECD7" }}>
                      {notification.metadata.userDetails.name}
                    </p>
                    <p style={{ margin: "2px 0 0", fontSize: 12, color: "rgba(245,236,215,0.55)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                      {notification.metadata.userDetails.email}
                    </p>
                    {notification.metadata.userDetails.phone && notification.metadata.userDetails.phone !== "N/A" && (
                      <p style={{ margin: "1px 0 0", fontSize: 12, color: "rgba(245,236,215,0.45)" }}>
                        {notification.metadata.userDetails.phone}
                      </p>
                    )}
                    {(notification.metadata.enrollmentId || notification.metadata.userDetails?.enrollmentId) && (
                      <p style={{ margin: "4px 0 0", fontSize: 11, color: "#D4AF37", fontWeight: 600 }}>
                        ID: {notification.metadata.enrollmentId || notification.metadata.userDetails?.enrollmentId}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Message */}
            <p style={{ margin: "0 0 16px", fontSize: 13, color: "rgba(245,236,215,0.75)", lineHeight: 1.7 }}>
              {notification.message}
            </p>

            {/* Metadata details */}
            {notification.metadata && Object.keys(notification.metadata).length > 0 && (
              <div style={{
                marginBottom: 20,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(212,175,55,0.1)",
                borderRadius: 12,
                overflow: "hidden",
              }}>
                <p style={{ margin: 0, padding: "10px 16px", fontSize: 10, color: "#D4AF37", textTransform: "uppercase", letterSpacing: "0.12em", fontWeight: 600, borderBottom: "1px solid rgba(212,175,55,0.1)" }}>
                  Details
                </p>
                {Object.entries(notification.metadata)
                  .filter(([key]) => !["studentId","courseId","userDetails"].includes(key))
                  .map(([key, value], i, arr) => (
                    <div key={key} style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      padding: "9px 16px",
                      borderBottom: i < arr.length - 1 ? "1px solid rgba(212,175,55,0.07)" : "none",
                    }}>
                      <span style={{ fontSize: 12, color: "rgba(245,236,215,0.45)" }}>
                        {key.replace(/([A-Z])/g," $1").replace(/^./,(s)=>s.toUpperCase()).trim()}
                      </span>
                      <span style={{ fontSize: 12, fontWeight: 500, color: "#F5ECD7" }}>
                        {String(value)}
                      </span>
                    </div>
                  ))}
              </div>
            )}

            <button
              onClick={onClose}
              style={{
                width: "100%", padding: "12px",
                borderRadius: 12,
                background: "rgba(212,175,55,0.1)",
                border: "1px solid rgba(212,175,55,0.3)",
                color: "#D4AF37", fontSize: 13, fontWeight: 500,
                cursor: "pointer", transition: "all 0.2s",
                fontFamily: "'DM Sans', sans-serif",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(212,175,55,0.18)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(212,175,55,0.1)"; }}
            >
              Dismiss
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ─── Notification panel ─────────────────────────────────── */
const ALERT_CATEGORIES = [
  { id: "all",           label: "All"          },
  { id: "payment",       label: "Payments"     },
  { id: "enrollment",    label: "Enrollment"   },
  { id: "student_query", label: "Queries"      },
  { id: "others",        label: "Others"       },
];

function NotificationPanel({ notifications, onClose, onClickItem, navigate, isMobile }) {
  const [filter, setFilter] = useState("all");
  const unread = notifications.filter((n) => !n.isRead).length;

  const filtered = notifications.filter((n) =>
    filter === "all" || (n.type || "").toLowerCase() === filter.toLowerCase()
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: -12, scale: 0.97 }}
      animate={{ opacity: 1,  y: 0,   scale: 1    }}
      exit={  { opacity: 0,  y: -12, scale: 0.97  }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      style={{
        position: "absolute",
        right: isMobile ? -60 : 0,
        top: "100%",
        marginTop: 8,
        width: isMobile ? "min(88vw, 340px)" : 360,
        background: "linear-gradient(160deg, #1e0907 0%, #150504 100%)",
        border: "1px solid rgba(212,175,55,0.28)",
        borderRadius: 20,
        overflow: "hidden",
        boxShadow: "0 24px 64px rgba(0,0,0,0.55), 0 0 0 1px rgba(212,175,55,0.08)",
        zIndex: 9999,
      }}
      className="notif-panel"
    >
      {/* Gold top line */}
      <div style={{ height: 2, background: "linear-gradient(90deg, transparent, #D4AF37 35%, #f5d96a 55%, transparent)" }} />

      {/* Header */}
      <div style={{
        padding: "16px 18px 12px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid rgba(212,175,55,0.1)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <BellRing size={16} style={{ color: "#D4AF37" }} />
          <span style={{ fontFamily: "'Cinzel', serif", fontSize: 13, fontWeight: 500, color: "#F5ECD7" }}>
            Alerts
          </span>
          {unread > 0 && (
            <span style={{
              display: "inline-flex", alignItems: "center", justifyContent: "center",
              minWidth: 18, height: 18, borderRadius: 9,
              background: "#D4AF37", color: "#5a1b14",
              fontSize: 10, fontWeight: 700, padding: "0 5px",
            }}>
              {unread}
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          style={{
            width: 26, height: 26, borderRadius: 7,
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(212,175,55,0.15)",
            color: "#D4AF37", cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >
          <X size={12} />
        </button>
      </div>

      {/* Category filters */}
      <div style={{
        padding: "10px 14px",
        display: "flex", flexWrap: "wrap", gap: 6,
        borderBottom: "1px solid rgba(212,175,55,0.08)",
      }}>
        {ALERT_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`filter-pill ${filter === cat.id ? "active" : ""}`}
            style={{
              padding: "4px 10px", borderRadius: 20,
              fontSize: 10, fontWeight: 500,
              background: filter === cat.id ? "#D4AF37" : "rgba(212,175,55,0.08)",
              color: filter === cat.id ? "#5a1b14" : "rgba(245,236,215,0.65)",
              border: "1px solid transparent",
              cursor: "pointer",
              letterSpacing: "0.04em", textTransform: "uppercase",
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="notif-scroll" style={{ maxHeight: 280, overflowY: "auto", padding: "8px 10px", display: "flex", flexDirection: "column", gap: 5 }}>
        {filtered.length === 0 ? (
          <div style={{ padding: "24px 0", textAlign: "center", color: "rgba(245,236,215,0.3)", fontSize: 12 }}>
            No alerts in this category
          </div>
        ) : (
          filtered.slice(0, 6).map((alert) => {
            const accent = typeAccent((alert.type || "").toLowerCase());
            return (
              <div
                key={alert._id}
                className="notif-item"
                onClick={() => onClickItem(alert)}
                style={{
                  display: "flex", alignItems: "flex-start", gap: 10,
                  padding: "10px 12px", borderRadius: 12,
                  background: "rgba(255,255,255,0.03)",
                  border: `1px solid ${alert.isRead ? "transparent" : "rgba(212,175,55,0.18)"}`,
                  cursor: "pointer",
                }}
              >
                <div style={{
                  width: 32, height: 32, borderRadius: 9, flexShrink: 0,
                  background: accent.bg,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: accent.text,
                }}>
                  {getAlertIcon((alert.type || "").toLowerCase())}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: 0, fontSize: 12, fontWeight: 500, color: "#F5ECD7", lineHeight: 1.3 }}>
                    {alert.title}
                  </p>
                  <p style={{ margin: "3px 0 0", fontSize: 11, color: "rgba(245,236,215,0.45)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {alert.message}
                  </p>
                </div>
                {!alert.isRead && (
                  <div className="hdr-unread-dot" style={{
                    width: 7, height: 7, borderRadius: "50%",
                    background: "#D4AF37", flexShrink: 0, marginTop: 5,
                  }} />
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Footer CTA */}
      <button
        onClick={() => { onClose(); navigate("/admin/notifications"); }}
        style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
          width: "100%", padding: "12px",
          background: "rgba(212,175,55,0.06)",
          borderTop: "1px solid rgba(212,175,55,0.12)",
          color: "#D4AF37", fontSize: 12, fontWeight: 500,
          cursor: "pointer", border: "none",
          transition: "background 0.2s",
          fontFamily: "'DM Sans', sans-serif",
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(212,175,55,0.12)"; }}
        onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(212,175,55,0.06)"; }}
      >
        View all notifications
        <ChevronRight size={13} />
      </button>
    </motion.div>
  );
}

/* ─── Main Header component ──────────────────────────────── */
function Header({ showAlerts, setShowAlerts, mobileOpen, setMobileOpen }) {
  injectStyles();

  const alertRef  = useRef(null);
  const navigate  = useNavigate();
  const location  = useLocation();
  const { user, loading } = useAuth();

  const [isMobile,              setIsMobile]              = useState(false);
  const [notifications,         setNotifications]         = useState([]);
  const [selectedNotification,  setSelectedNotification]  = useState(null);

  /* Fetch notifications */
  useEffect(() => {
    api.get("/admin/notifications")
      .then((res) => setNotifications(res.data?.data || []))
      .catch((err) => console.error("Failed to fetch notifications:", err));
  }, []);

  /* Close panel on outside click */
  useEffect(() => {
    const handler = (e) => {
      if (alertRef.current && !alertRef.current.contains(e.target)) setShowAlerts(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [setShowAlerts]);

  /* Responsive */
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  /* Mark as read + open modal */
  const handleNotificationClick = async (notification) => {
    try {
      if (!notification.isRead) {
        await api.patch(`/admin/notifications/${notification._id}/read`);
        setNotifications((prev) =>
          prev.map((n) => n._id === notification._id ? { ...n, isRead: true } : n)
        );
      }
    } catch (err) {
      console.error("Failed to mark notification as read:", err);
    }
    setSelectedNotification(notification);
    setShowAlerts(false);
  };

  /* Profile derived values */
  const displayName = (() => {
    if (user?.name) return user.name;
    if (user?.firstName || user?.lastName) return [user?.firstName, user?.lastName].filter(Boolean).join(" ");
    if (user?.email) return user.email;
    return "Admin";
  })();

  const displayRole = (() => {
    if (user?.role === "SUPER_ADMIN") return "Super Admin";
    if (user?.role === "ADMIN")       return "Administrator";
    if (user?.role) return user.role.replace(/_/g, " ");
    return "Administrator";
  })();

  const initials = (() => {
    if (user?.name) {
      const parts = user.name.trim().split(/\s+/).filter(Boolean);
      if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
      if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    }
    if (user?.firstName || user?.lastName) {
      return `${user?.firstName?.[0] || ""}${user?.lastName?.[0] || ""}`.trim().toUpperCase() || "AD";
    }
    if (user?.email) {
      const base = user.email.split("@")[0].replace(/[^a-zA-Z0-9]/g, "");
      return base.slice(0, 2).toUpperCase() || "AD";
    }
    return "AD";
  })();

  const profileName     = loading ? "Loading…"    : displayName;
  const profileRole     = loading ? "Checking…"   : displayRole;
  const profileInitials = loading ? "—"           : initials;

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  /* Page title from pathname */
  const pageLabel = (() => {
    const seg = location.pathname.split("/").filter(Boolean).pop() || "dashboard";
    return seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, " ");
  })();

  return (
    <div className="hdr-root" style={{ position: "relative", zIndex: 50 }}>

      {/* ══ MAIN HEADER BAR ══════════════════════════════════ */}
      <div style={{
        background: "linear-gradient(105deg, #5a1b14 0%, #74271E 45%, #6b2018 100%)",
        borderBottom: "1px solid rgba(212,175,55,0.22)",
        padding: "0 20px",
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "relative",
      }}>

        {/* Background container for accents that need overflow: hidden */}
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          {/* Background geometric accent — subtle diagonal lines */}
          <div style={{
            position: "absolute", inset: 0, pointerEvents: "none",
            backgroundImage: `repeating-linear-gradient(
              -55deg,
              transparent,
              transparent 28px,
              rgba(212,175,55,0.025) 28px,
              rgba(212,175,55,0.025) 29px
            )`,
          }} />

          {/* Subtle right-side gold radial bloom */}
          <div style={{
            position: "absolute", right: -60, top: "50%", transform: "translateY(-50%)",
            width: 220, height: 220, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(212,175,55,0.07) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />
        </div>

        {/* ── LEFT ZONE ── */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, position: "relative" }}>
          {/* Hamburger (mobile) */}
          {isMobile && (
            <motion.button
              onClick={() => setMobileOpen(!mobileOpen)}
              whileTap={{ scale: 0.90 }}
              className="hdr-icon-btn"
            >
              <MdMenu size={18} />
            </motion.button>
          )}

          {/* Title block */}
          <div>
            {/* Eyebrow label */}
            {!isMobile && (
              <p style={{
                margin: 0, fontSize: 9.5,
                color: "rgba(212,175,55,0.6)",
                textTransform: "uppercase",
                letterSpacing: "0.18em",
                fontWeight: 500,
                lineHeight: 1,
                marginBottom: 4,
              }}>
                Vaidehi Sanskrit Academy
              </p>
            )}

            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1,  x: 0  }}
              transition={{ duration: 0.28 }}
              style={{ display: "flex", alignItems: "baseline", gap: 10 }}
            >
              <h1 style={{
                margin: 0,
                fontFamily: "'Cinzel', serif",
                fontSize: isMobile ? 16 : 20,
                fontWeight: 600,
                color: "#F5ECD7",
                letterSpacing: "0.02em",
                lineHeight: 1.1,
              }}>
                {isMobile ? "Dashboard" : "Admin Dashboard"}
              </h1>
              {!isMobile && (
                <>
                  <span style={{ color: "rgba(212,175,55,0.3)", fontSize: 14 }}>·</span>
                  <span style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: 13, fontWeight: 400,
                    color: "#D4AF37",
                    letterSpacing: "0.04em",
                  }}>
                    {pageLabel}
                  </span>
                </>
              )}
            </motion.div>
          </div>
        </div>

        {/* ── RIGHT ZONE ── */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, position: "relative" }}>

          {/* ── Bell / Notifications ── */}
          <div ref={alertRef} style={{ position: "relative" }}>
            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setShowAlerts(!showAlerts)}
              className="hdr-icon-btn"
              aria-label="Notifications"
            >
              <Bell size={17} />
              {unreadCount > 0 && (
                <span style={{
                  position: "absolute", top: -4, right: -4,
                  minWidth: 17, height: 17, borderRadius: 9,
                  background: "#D4AF37", color: "#5a1b14",
                  fontSize: 9, fontWeight: 700,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  padding: "0 4px",
                  border: "1.5px solid #5a1b14",
                }}>
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </motion.button>

            <AnimatePresence>
              {showAlerts && (
                <NotificationPanel
                  notifications={notifications}
                  onClose={() => setShowAlerts(false)}
                  onClickItem={handleNotificationClick}
                  navigate={navigate}
                  isMobile={isMobile}
                />
              )}
            </AnimatePresence>
          </div>

          {/* ── Divider ── */}
          <div style={{
            width: 1, height: 28,
            background: "rgba(212,175,55,0.2)",
            borderRadius: 1,
          }} />

          {/* ── Profile chip ── */}
          <div style={{
            display: "flex", alignItems: "center", gap: 10,
            padding: "5px 12px 5px 6px",
            borderRadius: 12,
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(212,175,55,0.18)",
            cursor: "default",
            position: "relative",
          }}>
            {/* Avatar with animated ring */}
            <div style={{ position: "relative", flexShrink: 0 }}>
              {/* Spinning gold ring */}
              <div className="avatar-ring" style={{
                position: "absolute", inset: -2,
                borderRadius: "50%", zIndex: 0,
              }} />
              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                background: "linear-gradient(135deg, #3a0e09 0%, #5a1b14 100%)",
                border: "2px solid #1e0907",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "'Cinzel', serif",
                fontSize: 12, fontWeight: 600, color: "#D4AF37",
                position: "relative", zIndex: 1,
              }}>
                {profileInitials}
              </div>
            </div>

            {/* Name + role (hidden on smallest mobile) */}
            {!isMobile && (
              <div style={{ lineHeight: 1 }}>
                <p style={{ margin: 0, fontSize: 12, fontWeight: 500, color: "#F5ECD7", whiteSpace: "nowrap" }}>
                  {profileName}
                </p>
                <p style={{ margin: "3px 0 0", fontSize: 10, color: "rgba(212,175,55,0.7)", display: "flex", alignItems: "center", gap: 4 }}>
                  <ShieldCheck size={9} />
                  {profileRole}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ══ BREADCRUMB / META BAR ════════════════════════════ */}
      {!isMobile && (
        <div style={{
          height: 32,
          background: "linear-gradient(90deg, #3a0e09 0%, #2a0907 100%)",
          borderBottom: "1px solid rgba(212,175,55,0.1)",
          display: "flex", alignItems: "center",
          padding: "0 24px",
          gap: 6,
        }}>
          <Sparkles size={9} style={{ color: "rgba(212,175,55,0.45)" }} />
          <span style={{ fontSize: 10, color: "rgba(212,175,55,0.4)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
            Admin
          </span>
          <ChevronRight size={10} style={{ color: "rgba(212,175,55,0.25)" }} />
          <span style={{ fontSize: 10, color: "rgba(245,236,215,0.55)", letterSpacing: "0.06em", textTransform: "capitalize" }}>
            {pageLabel}
          </span>

          {/* Right side: live indicator */}
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{
              width: 6, height: 6, borderRadius: "50%",
              background: "#22c55e",
              boxShadow: "0 0 6px rgba(34,197,94,0.6)",
            }} />
            <span style={{ fontSize: 10, color: "rgba(245,236,215,0.35)", letterSpacing: "0.08em" }}>
              Live
            </span>
          </div>
        </div>
      )}

      {/* ══ NOTIFICATION DETAIL MODAL ═════════════════════════ */}
      <NotificationModal
        notification={selectedNotification}
        onClose={() => setSelectedNotification(null)}
      />
    </div>
  );
}

export default Header;