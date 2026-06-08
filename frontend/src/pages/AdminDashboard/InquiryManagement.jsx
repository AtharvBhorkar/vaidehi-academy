import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MdSearch,
  MdSchool,
  MdEmail,
  MdPhone,
  MdDelete,
  MdInbox,
  MdContactPhone,
  MdDoneAll,
  MdTrendingUp,
} from "react-icons/md";
import {
  getAdminInquiries,
  updateAdminInquiryStatus,
  deleteAdminInquiry,
} from "../../lib/api";

/* ─── Decorative SVG motifs (shared with FacultyManagement) ─── */
const MandalaRing = ({ size = 120, opacity = 0.08, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    className={`pointer-events-none select-none ${className}`}
    style={{ opacity }}
  >
    <circle
      cx="60"
      cy="60"
      r="55"
      fill="none"
      stroke="#D4AF37"
      strokeWidth="0.8"
      strokeDasharray="4 3"
    />
    <circle
      cx="60"
      cy="60"
      r="44"
      fill="none"
      stroke="#D4AF37"
      strokeWidth="0.5"
    />
    <circle
      cx="60"
      cy="60"
      r="32"
      fill="none"
      stroke="#D4AF37"
      strokeWidth="0.8"
      strokeDasharray="2 4"
    />
    <circle
      cx="60"
      cy="60"
      r="18"
      fill="none"
      stroke="#D4AF37"
      strokeWidth="0.5"
    />
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
      <line
        key={i}
        x1="60"
        y1="5"
        x2="60"
        y2="22"
        stroke="#D4AF37"
        strokeWidth="0.7"
        transform={`rotate(${deg} 60 60)`}
      />
    ))}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
      <polygon
        key={i}
        points="60,26 63,34 57,34"
        fill="#D4AF37"
        transform={`rotate(${deg} 60 60)`}
      />
    ))}
  </svg>
);

const DiamondDivider = () => (
  <div className="flex items-center gap-2 my-1">
    <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#D4AF37]/40" />
    <div className="w-1.5 h-1.5 bg-[#D4AF37] rotate-45 flex-shrink-0" />
    <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#D4AF37]/40" />
  </div>
);

const CornerOrnament = ({ position = "tl", size = 28 }) => {
  const corners = {
    tl: "top-0 left-0",
    tr: "top-0 right-0 rotate-90",
    br: "bottom-0 right-0 rotate-180",
    bl: "bottom-0 left-0 -rotate-90",
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      className={`absolute ${corners[position]} pointer-events-none select-none`}
      style={{ opacity: 0.35 }}
    >
      <path
        d="M2 2 L14 2 L2 14 Z"
        fill="none"
        stroke="#D4AF37"
        strokeWidth="1"
      />
      <path d="M2 2 L8 2 L2 8 Z" fill="#D4AF37" />
      <circle cx="16" cy="16" r="1.5" fill="#D4AF37" />
    </svg>
  );
};

/* ─── Status config ─── */
const statusCfg = {
  NEW: { label: "New", dot: "#16a34a", bg: "#dcfce7", color: "#15803d" },
  CONTACTED: {
    label: "Contacted",
    dot: "#b45309",
    bg: "#fef3c7",
    color: "#b45309",
  },
  CLOSED: { label: "Closed", dot: "#6b7280", bg: "#f3f4f6", color: "#4b5563" },
};

const formatLevel = (l) =>
  l ? l.charAt(0) + l.slice(1).toLowerCase() : "General";
const formatDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

/* ─── Stat Card ─── */
const StatCard = ({
  label,
  value,
  icon: Icon,
  pct,
  sub,
  delay = 0,
  barColor,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ delay, type: "spring", stiffness: 260, damping: 22 }}
    className="relative overflow-hidden rounded-2xl bg-[#FBF4E2] border border-[#D4AF37]/20"
    style={{
      boxShadow:
        "0 4px 24px rgba(107,29,20,0.08), inset 0 1px 0 rgba(212,175,55,0.15)",
    }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-[#6b1d14]/5 pointer-events-none" />
    <CornerOrnament position="tl" size={22} />
    <CornerOrnament position="br" size={22} />
    <div className="px-5 pt-5 pb-4">
      <div className="flex justify-between items-center mb-3">
        <p className="text-[10px] uppercase tracking-widest font-black text-[#856966]">
          {label}
        </p>
        <div
          className="w-9 h-9 rounded-xl bg-[#6b1d14] flex items-center justify-center shadow-md"
          style={{ boxShadow: "0 4px 12px rgba(107,29,20,0.35)" }}
        >
          <Icon size={16} className="text-[#D4AF37]" />
        </div>
      </div>
      <motion.p
        key={value}
        initial={{ scale: 1.3, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-3xl font-black text-[#6b1d14] leading-none mb-3"
      >
        {value}
      </motion.p>
      <div className="h-1 w-full rounded-full bg-[#D4AF37]/20 overflow-hidden">
        <div
          className="h-1 rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, background: barColor || "#6b1d14" }}
        />
      </div>
      <p className="text-[10px] text-[#856966] mt-1.5 font-medium">{sub}</p>
    </div>
    <div className="h-0.5 w-full bg-gradient-to-r from-[#6b1d14]/60 via-[#D4AF37] to-[#6b1d14]/60" />
  </motion.div>
);

/* ─── Inquiry Card ─── */
function InquiryCard({ inq, idx, updatingId, deletingId, onUpdate, onDelete }) {
  const sc = statusCfg[inq.status] || statusCfg.NEW;
  const isClosed = inq.status === "CLOSED";
  const initials = inq.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, y: -10 }}
      whileHover={{ y: -4, boxShadow: "0 16px 48px rgba(107,29,20,0.18)" }}
      transition={{
        delay: idx * 0.04,
        type: "spring",
        stiffness: 280,
        damping: 26,
      }}
      className="relative overflow-hidden rounded-3xl bg-[#FBF4E2] border border-[#D4AF37]/25 flex flex-col"
      style={{
        boxShadow:
          "0 4px 20px rgba(107,29,20,0.09), inset 0 1px 0 rgba(212,175,55,0.12)",
      }}
    >
      {/* Gold top stripe */}
      <div className="h-1 w-full bg-gradient-to-r from-[#6b1d14] via-[#D4AF37] to-[#6b1d14] flex-shrink-0" />

      {/* Warm gradient wash */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/6 via-transparent to-[#6b1d14]/4 pointer-events-none" />

      {/* Corner ornaments */}
      <CornerOrnament position="tl" size={22} />
      <CornerOrnament position="br" size={22} />

      {/* Mandala bg */}
      <MandalaRing
        size={130}
        opacity={0.045}
        className="absolute -right-8 -bottom-8"
      />

      <div className="relative p-5 flex-1 flex flex-col">
        {/* Header row */}
        <div className="flex items-start gap-3 mb-3">
          {/* Avatar */}
          <div
            className="w-[52px] h-[52px] rounded-2xl flex items-center justify-center flex-shrink-0 font-black text-base tracking-wide text-[#D4AF37]"
            style={{
              background: "linear-gradient(135deg,#6b1d14 0%,#9a2a1f 100%)",
              boxShadow: "0 4px 14px rgba(107,29,20,0.4)",
              letterSpacing: "0.05em",
            }}
          >
            {initials}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-black text-[#6b1d14] text-base truncate leading-tight">
              {inq.name}
            </h3>
            <p className="text-xs text-[#856966] font-medium mt-0.5">
              {formatDate(inq.createdAt) || "—"}
            </p>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span
                className="inline-flex items-center gap-1 text-[9px] px-2 py-0.5 rounded-full font-black uppercase tracking-wider"
                style={{ background: sc.bg, color: sc.color }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: sc.dot }}
                />
                {sc.label}
              </span>
            </div>
          </div>

          {/* Delete button */}
          <motion.button
            onClick={() => onDelete(inq.id)}
            disabled={!!deletingId}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-500 hover:bg-red-100 transition disabled:opacity-50 flex-shrink-0"
          >
            <MdDelete size={15} />
          </motion.button>
        </div>

        <DiamondDivider />

        {/* Contact info grid */}
        <div className="grid grid-cols-1 gap-1.5 mt-3">
          {[
            { icon: MdSchool, val: inq.level },
            { icon: MdEmail, val: inq.email || "—" },
            { icon: MdPhone, val: inq.phone || "—" },
          ].map(({ icon: Icon, val }, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-[#D4AF37]/15 flex items-center justify-center flex-shrink-0">
                <Icon size={12} className="text-[#6b1d14]" />
              </div>
              <span className="text-xs text-[#4A2B07] truncate font-medium">
                {val}
              </span>
            </div>
          ))}
        </div>

        {/* Message bubble */}
        {inq.message && (
          <div className="mt-3 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 px-3 py-2.5">
            <p className="text-[11px] text-[#6b1d14] leading-relaxed line-clamp-3">
              {inq.message}
            </p>
          </div>
        )}

        {/* Action button */}
        <div className="mt-4 mt-auto pt-2">
          <motion.button
            onClick={() =>
              !isClosed &&
              onUpdate(inq.id, inq.status === "NEW" ? "CONTACTED" : "CLOSED")
            }
            disabled={isClosed || updatingId === inq.id}
            whileHover={
              !isClosed
                ? { scale: 1.02, boxShadow: "0 8px 24px rgba(107,29,20,0.25)" }
                : {}
            }
            whileTap={!isClosed ? { scale: 0.97 } : {}}
            className="w-full py-2.5 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition disabled:opacity-60"
            style={
              isClosed
                ? {
                    background: "#EFE3D5",
                    color: "#856966",
                    cursor: "not-allowed",
                  }
                : inq.status === "CONTACTED"
                  ? {
                      background:
                        "linear-gradient(135deg,#4a0f0a 0%,#6b1d14 50%,#7e2419 100%)",
                      color: "#D4AF37",
                      boxShadow: "0 4px 14px rgba(107,29,20,0.28)",
                    }
                  : {
                      background: "#dcfce7",
                      color: "#15803d",
                      border: "1px solid #bbf7d0",
                    }
            }
          >
            {updatingId === inq.id
              ? "Updating…"
              : isClosed
                ? "✓ Closed"
                : inq.status === "CONTACTED"
                  ? "Mark as Closed"
                  : "✓ Mark Contacted"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════ */
const InquiryManagement = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [inquiries, setInquiries] = useState([]);
  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setError("");
        const all = [];
        let page = 1;
        const limit = 50;
        let total = null;
        while (true) {
          const res = await getAdminInquiries({ page, limit });
          const pay = res?.data ?? res;
          const list = pay?.data ?? pay ?? [];
          const pag = pay?.pagination ?? res?.pagination;
          if (Array.isArray(list)) all.push(...list);
          total = pag?.total ?? total;
          if (!pag || list.length < limit) break;
          if (typeof total === "number" && all.length >= total) break;
          page++;
        }
        if (mounted) setInquiries(Array.isArray(all) ? all : []);
      } catch (e) {
        if (mounted)
          setError(e?.response?.data?.message || "Failed to load inquiries.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const normalized = useMemo(
    () =>
      (inquiries || []).map((item) => ({
        id: item?._id || item?.id,
        name: item?.fullName || "Unnamed",
        email: item?.email || "",
        phone: item?.whatsappNumber || item?.phoneNumber || "",
        level: formatLevel(item?.preferredLevel),
        message: item?.message || "",
        status: item?.status || "NEW",
        createdAt: item?.createdAt || "",
      })),
    [inquiries],
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return normalized.filter((i) => {
      const matchSearch =
        !term ||
        [i.name, i.email, i.phone, i.level, i.message].some((v) =>
          (v || "").toLowerCase().includes(term),
        );
      const matchFilter = filter === "All" || i.status === filter;
      return matchSearch && matchFilter;
    });
  }, [search, filter, normalized]);

  const total = normalized.length;
  const newCount = normalized.filter((i) => i.status === "NEW").length;
  const contacted = normalized.filter((i) => i.status === "CONTACTED").length;
  const closed = normalized.filter((i) => i.status === "CLOSED").length;
  const pct = (n) => (total ? Math.round((n / total) * 100) : 0);

  const updateStatus = async (id, status) => {
    if (status === "CLOSED" && !window.confirm("Close this inquiry?")) return;
    try {
      setUpdatingId(id);
      const res = await updateAdminInquiryStatus(id, status);
      const pay = res?.data ?? res;
      const upd = pay?.data ?? pay;
      setInquiries((prev) =>
        prev.map((i) =>
          (i?._id || i?.id) === id
            ? upd && (upd?._id || upd?.id)
              ? upd
              : { ...i, status }
            : i,
        ),
      );
    } catch (e) {
      alert(e?.response?.data?.message || "Failed to update.");
    } finally {
      setUpdatingId(null);
    }
  };

  const deleteInquiry = async (id) => {
    if (!window.confirm("Delete this inquiry?")) return;
    try {
      setDeletingId(id);
      await deleteAdminInquiry(id);
      setInquiries((prev) => prev.filter((i) => (i?._id || i?.id) !== id));
    } catch (e) {
      alert(e?.response?.data?.message || "Failed to delete.");
    } finally {
      setDeletingId(null);
    }
  };

  /* ─── Loading ─── */
  if (loading)
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center gap-4"
        style={{
          background:
            "radial-gradient(ellipse at 20% 10%,#f0d9a8 0%,#F3E6C9 40%,#ecdbb8 100%)",
        }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-9 h-9 rounded-full border-[3px] border-[#E8D5A3] border-t-[#6b1d14]"
        />
        <p className="text-[#856966] text-sm font-bold tracking-widest uppercase">
          Loading inquiries…
        </p>
      </div>
    );

  /* ─── Render ─── */
  return (
    <main
      className="min-h-screen p-4 md:p-6 space-y-8"
      style={{
        background:
          "radial-gradient(ellipse at 20% 10%,#f0d9a8 0%,#F3E6C9 40%,#ecdbb8 100%)",
      }}
    >
      {/* ─── HEADER ─── */}
      <div
        className="relative overflow-hidden rounded-3xl px-8 py-10 text-white shadow-2xl"
        style={{
          background:
            "linear-gradient(135deg,#4a0f0a 0%,#6b1d14 45%,#7e2419 100%)",
        }}
      >
        {/* Glow blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-12 -left-12 w-56 h-56 rounded-full bg-[#D4AF37]/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-72 h-40 rounded-full bg-[#D4AF37]/10 blur-2xl" />
        </div>
        <MandalaRing
          size={280}
          opacity={0.07}
          className="absolute -right-10 -top-10"
        />
        <MandalaRing
          size={160}
          opacity={0.06}
          className="absolute left-4 bottom-0 translate-y-1/2"
        />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

        <div className="relative flex justify-between items-center flex-wrap gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-px w-8 bg-[#D4AF37]" />
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                Admin Dashboard
              </span>
            </div>
            <h1
              className="text-3xl md:text-4xl font-black tracking-tight"
              style={{ textShadow: "0 2px 12px rgba(0,0,0,0.3)" }}
            >
              Inquiry Management
            </h1>
            <p className="text-sm text-white/70 font-medium">
              Track, respond and resolve student course inquiries
            </p>
          </div>
          {/* Total count badge */}
          <div className="text-right">
            <p className="text-4xl font-black leading-none">{total}</p>
            <p className="text-[10px] uppercase tracking-widest text-white/50 font-bold mt-1">
              Total Inquiries
            </p>
          </div>
        </div>
      </div>

      {/* ─── STATS ─── */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4 -mt-10 relative z-10">
        <StatCard
          label="Total"
          value={total}
          icon={MdInbox}
          pct={100}
          sub={`${newCount} new`}
          delay={0.05}
          barColor="#6b1d14"
        />
        <StatCard
          label="New"
          value={newCount}
          icon={MdTrendingUp}
          pct={pct(newCount)}
          sub={`${pct(newCount)}% of total`}
          delay={0.1}
          barColor="#16a34a"
        />
        <StatCard
          label="Contacted"
          value={contacted}
          icon={MdContactPhone}
          pct={pct(contacted)}
          sub={`${pct(contacted)}% of total`}
          delay={0.15}
          barColor="#b45309"
        />
        <StatCard
          label="Closed"
          value={closed}
          icon={MdDoneAll}
          pct={pct(closed)}
          sub={`${pct(closed)}% of total`}
          delay={0.2}
          barColor="#6b7280"
        />
      </div>

      {/* ─── ERROR ─── */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-between bg-red-50 border border-red-200 rounded-2xl px-5 py-3 text-red-600 font-semibold text-sm shadow"
          >
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
              {error}
            </span>
            <button
              onClick={() => setError("")}
              className="text-xs underline ml-4"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── TOOLBAR ─── */}
      <div className="flex items-center flex-wrap gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <MdSearch
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#856966] pointer-events-none"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, level…"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#FBF4E2] border-2 border-[#D4AF37]/30 focus:border-[#D4AF37] focus:outline-none text-[#6b1d14] placeholder-[#856966]/50 text-sm font-medium shadow-sm transition"
          />
        </div>

        {/* Filter tabs */}
        <div className="flex gap-1.5 bg-[#FBF4E2] border border-[#D4AF37]/25 rounded-xl p-1 shadow-sm">
          {["All", "NEW", "CONTACTED", "CLOSED"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className="px-4 py-2 rounded-lg text-xs font-black uppercase tracking-wider transition-all"
              style={
                filter === tab
                  ? {
                      background: "linear-gradient(135deg,#4a0f0a,#6b1d14)",
                      color: "#D4AF37",
                      boxShadow: "0 2px 8px rgba(107,29,20,0.3)",
                    }
                  : { background: "transparent", color: "#856966" }
              }
            >
              {tab === "All" ? "All" : (statusCfg[tab]?.label ?? tab)}
            </button>
          ))}
        </div>
      </div>

      {/* ─── EMPTY STATE ─── */}
      {filtered.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#FBF4E2] border border-[#D4AF37]/25 flex items-center justify-center mx-auto mb-4 shadow">
            <MdInbox size={30} className="text-[#D4AF37]/50" />
          </div>
          <p className="text-lg font-black text-[#6b1d14]/60">
            No inquiries found
          </p>
          <p className="text-sm text-[#856966] mt-1">
            {search || filter !== "All"
              ? "Try adjusting your search or filters"
              : "No inquiries submitted yet"}
          </p>
        </motion.div>
      )}

      {/* ─── CARDS GRID ─── */}
      {filtered.length > 0 && (
        <motion.div layout className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          <AnimatePresence>
            {filtered.map((inq, idx) => (
              <InquiryCard
                key={inq.id}
                inq={inq}
                idx={idx}
                updatingId={updatingId}
                deletingId={deletingId}
                onUpdate={updateStatus}
                onDelete={deleteInquiry}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </main>
  );
};

export default InquiryManagement;
