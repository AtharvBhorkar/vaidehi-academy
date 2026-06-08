import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Plus, Power, Edit2, Trash2, X, Tag, CheckCircle, AlertCircle, Timer, MinusCircle } from "lucide-react";
import {
  createCoupon,
  toggleCouponStatus,
  getAllCouponsForAdmin,
  updateCoupon,
  deleteCoupon,
} from "../../lib/api";

const getStatus = (coupon) => {
  const now = new Date();
  const start = new Date(coupon.startTime);
  const end = new Date(coupon.endTime);
  if (!coupon.isActive) return "disabled";
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return "disabled";
  if (now < start) return "upcoming";
  if (now > end) return "expired";
  return "active";
};

const formatInputDate = (value) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
};

const statusConfig = {
  active:   { label: "Active",   icon: CheckCircle,  bg: "#e6f4ea", color: "#2d7a3a" },
  expired:  { label: "Expired",  icon: AlertCircle,  bg: "#fdecea", color: "#b71c1c" },
  upcoming: { label: "Upcoming", icon: Timer,         bg: "#fff8e1", color: "#b8602a" },
  disabled: { label: "Disabled", icon: MinusCircle,   bg: "#f0ece8", color: "#7a6055" },
};

const shineCSS = `
@keyframes shineSweep {
  0%   { left: -80%; }
  100% { left: 130%; }
}
.shine-btn {
  position: relative;
  overflow: hidden;
}
.shine-btn::after {
  content: '';
  position: absolute;
  top: 0; left: -80%;
  width: 60%; height: 100%;
  background: linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.38) 50%, transparent 100%);
  transform: skewX(-20deg);
  pointer-events: none;
}
.shine-btn:active::after {
  animation: shineSweep 0.35s ease forwards;
}
input[type="datetime-local"]::-webkit-calendar-picker-indicator {
  opacity: 0.5;
  cursor: pointer;
  flex-shrink: 0;
}
input[type="datetime-local"] {
  min-width: 0;
  width: 100%;
}
@media (max-width: 600px) {
  .coupon-header {
    flex-direction: column !important;
    align-items: stretch !important;
  }
  .coupon-header-text {
    align-items: flex-start !important;
    text-align: left !important;
  }
  .coupon-header-btn {
    width: 100% !important;
    justify-content: center !important;
    padding: 11px 20px !important;
    font-size: 14px !important;
  }
  .time-grid {
    grid-template-columns: 1fr !important;
  }
  .modal-inner {
    width: 94vw !important;
    max-width: 94vw !important;
  }
}
`;

function CouponPage() {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [togglingId, setTogglingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [toast, setToast] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    code: "", type: "percentage", discount: "", startTime: "", endTime: "",
  });

  useEffect(() => {
    const id = "coupon-shine-css";
    if (!document.getElementById(id)) {
      const s = document.createElement("style");
      s.id = id;
      s.textContent = shineCSS;
      document.head.appendChild(s);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    const fetchCoupons = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await getAllCouponsForAdmin();
        const payload = response?.data ?? response;
        const list = payload?.data ?? payload ?? [];
        if (mounted) {
          const mapped = Array.isArray(list)
            ? list.map((c) => ({
                id: c?._id || c?.id,
                code: c?.code || "",
                type: c?.discountType || "percentage",
                discount: c?.discountValue ?? c?.discountPercentage ?? 0,
                startTime: c?.startTime,
                endTime: c?.endTime,
                isActive: !!c?.isActive,
              }))
            : [];
          setCoupons(mapped);
        }
      } catch (err) {
        if (mounted) setError(err?.response?.data?.message || "Failed to load coupons.");
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchCoupons();
    return () => { mounted = false; };
  }, []);

  const sortedCoupons = useMemo(() =>
    [...coupons].sort((a, b) => new Date(b.startTime || 0) - new Date(a.startTime || 0)),
    [coupons]
  );

  const discountWarning = formData.type === "percentage" && Number(formData.discount || 0) > 100;

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2500);
  };

  const resetForm = () => {
    setEditId(null);
    setFormData({ code: "", type: "percentage", discount: "", startTime: "", endTime: "" });
    setShowForm(false);
  };

  const handleSaveCoupon = async () => {
    if (!formData.code || !formData.discount || !formData.startTime || !formData.endTime) return;
    if (discountWarning) { setError("Percentage discount cannot exceed 100%"); return; }
    setSaving(true);
    setError("");
    try {
      const payload = {
        code: formData.code.trim().toUpperCase(),
        discountType: formData.type,
        discountValue: Number(formData.discount),
        startTime: formData.startTime,
        endTime: formData.endTime,
      };
      const response = editId ? await updateCoupon(editId, payload) : await createCoupon(payload);
      const apiPayload = response?.data ?? response;
      const created = apiPayload?.data ?? apiPayload;
      const nextCoupon = created
        ? {
            id: created?._id || created?.id,
            code: created?.code || payload.code,
            type: created?.discountType || payload.discountType,
            discount: created?.discountValue ?? created?.discountPercentage ?? payload.discountValue,
            startTime: created?.startTime || payload.startTime,
            endTime: created?.endTime || payload.endTime,
            isActive: !!created?.isActive,
          }
        : {
            id: editId || Date.now(),
            code: payload.code,
            type: payload.discountType,
            discount: payload.discountValue,
            startTime: payload.startTime,
            endTime: payload.endTime,
            isActive: true,
          };
      setCoupons((prev) =>
        editId ? prev.map((c) => c.id === editId ? nextCoupon : c) : [nextCoupon, ...prev]
      );
      showToast(editId ? "Coupon updated ✓" : "Coupon created ✓");
      resetForm();
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to save coupon.");
    } finally {
      setSaving(false);
    }
  };

  const openEdit = (coupon) => {
    setEditId(coupon.id);
    setFormData({
      code: coupon.code,
      type: coupon.type || "percentage",
      discount: coupon.discount,
      startTime: formatInputDate(coupon.startTime),
      endTime: formatInputDate(coupon.endTime),
    });
    setShowForm(true);
  };

  const handleDeleteCoupon = async (coupon) => {
    if (!window.confirm("Delete this coupon?")) return;
    try {
      setDeletingId(coupon.id);
      await deleteCoupon(coupon.id);
      setCoupons((prev) => prev.filter((c) => c.id !== coupon.id));
      showToast("Coupon deleted");
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to delete coupon.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleCoupon = async (coupon) => {
    try {
      setTogglingId(coupon.id);
      const response = await toggleCouponStatus(coupon.id);
      const payload = response?.data ?? response;
      const nextActive = typeof payload?.isActive === "boolean" ? payload.isActive : !coupon.isActive;
      setCoupons((prev) =>
        prev.map((c) => c.id === coupon.id ? { ...c, isActive: nextActive } : c)
      );
      showToast(nextActive ? "Coupon enabled" : "Coupon disabled");
    } catch (e) {
      setError(e?.response?.data?.message || "Failed to toggle coupon.");
    } finally {
      setTogglingId(null);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "10px 14px",
    borderRadius: "10px",
    border: "1.5px solid #d4a96a",
    background: "#F3E6C9",
    color: "#74271E",
    fontSize: "14px",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
    minWidth: 0,
  };

  const labelStyle = {
    display: "block",
    fontSize: "11px",
    fontWeight: "700",
    color: "#a0603a",
    marginBottom: "5px",
    textTransform: "uppercase",
    letterSpacing: "0.06em",
  };

  return (
    <div style={{ minHeight: "100vh", background: "#F1E4C8", padding: "20px", fontFamily: "inherit", boxSizing: "border-box" }}>

      {/* TOAST */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            style={{
              position: "fixed", top: "20px", right: "20px", zIndex: 400,
              background: "#74271E", color: "#fff",
              padding: "10px 20px", borderRadius: "50px",
              fontSize: "13px", fontWeight: "600",
              boxShadow: "0 4px 24px rgba(116,39,30,0.35)",
              display: "flex", alignItems: "center", gap: "8px",
            }}
          >
            <CheckCircle size={14} />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="coupon-header"
        style={{
          background: "linear-gradient(135deg, #74271E, #8a2a1f, #5a1b14)",
          borderRadius: "20px",
          padding: "22px 28px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "24px",
          gap: "16px",
          flexWrap: "wrap",
        }}
      >
        {/* icon + title */}
        <div
          className="coupon-header-text"
          style={{ display: "flex", alignItems: "center", gap: "14px" }}
        >
          <div style={{
            width: "44px", height: "44px", borderRadius: "12px",
            background: "rgba(212,175,55,0.25)",
            display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
          }}>
            <Tag size={22} color="#D4AF37" />
          </div>
          <div>
            <h2 style={{ margin: 0, color: "#fff", fontSize: "clamp(15px, 3.5vw, 18px)", fontWeight: "800", whiteSpace: "nowrap" }}>
              Coupon Control Center
            </h2>
            <p style={{ margin: 0, color: "rgba(255,255,255,0.5)", fontSize: "12px", marginTop: "2px" }}>
              Manage discount codes &amp; offers
            </p>
          </div>
        </div>

        {/* create button */}
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => { resetForm(); setShowForm(true); }}
          className="shine-btn coupon-header-btn"
          style={{
            display: "flex", alignItems: "center", justifyContent: "center", gap: "7px",
            background: "#D4AF37", color: "#74271E",
            border: "none", borderRadius: "50px",
            padding: "10px 22px", fontWeight: "700", fontSize: "14px",
            cursor: "pointer", flexShrink: 0,
          }}
        >
          <Plus size={15} />
          Create Coupon
        </motion.button>
      </motion.div>

      {/* ERROR */}
      {error && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            color: "#b71c1c", background: "#fdecea",
            borderRadius: "10px", padding: "10px 16px",
            marginBottom: "20px", fontSize: "13px", fontWeight: "600",
          }}
        >
          {error}
        </motion.div>
      )}

      {/* LOADING */}
      {loading && (
        <div style={{ color: "#74271E", fontSize: "14px", padding: "10px 0" }}>
          Loading coupons...
        </div>
      )}

      {/* EMPTY STATE */}
      {!loading && sortedCoupons.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ textAlign: "center", padding: "60px 20px", color: "#74271E99" }}
        >
          <Tag size={40} color="#D4AF3799" style={{ marginBottom: "12px" }} />
          <p style={{ margin: 0, fontSize: "14px" }}>No coupons yet. Create your first one!</p>
        </motion.div>
      )}

      {/* GRID */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(270px, 1fr))",
        gap: "18px",
      }}>
        {sortedCoupons.map((coupon, i) => {
          const status = getStatus(coupon);
          const sc = statusConfig[status];
          const StatusIcon = sc.icon;

          return (
            <motion.div
              key={coupon.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06, type: "spring", stiffness: 300, damping: 28 }}
              whileHover={{ y: -5, boxShadow: "0 14px 40px rgba(116,39,30,0.18)" }}
              style={{
                background: "#FBF4E2",
                borderRadius: "18px",
                overflow: "hidden",
                border: "1.5px solid rgba(116,39,30,0.12)",
                transition: "box-shadow 0.2s ease",
              }}
            >
              {/* top stripe */}
              <div style={{ height: "5px", background: "linear-gradient(90deg, #74271E, #D4AF37)" }} />

              <div style={{ padding: "18px" }}>
                {/* status + type */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: "5px",
                    background: sc.bg, color: sc.color,
                    padding: "4px 10px", borderRadius: "50px", fontSize: "11px", fontWeight: "700",
                  }}>
                    <StatusIcon size={11} />
                    {sc.label}
                  </div>
                  <span style={{ fontSize: "11px", color: "#74271E99", fontWeight: "600" }}>
                    {coupon.type === "flat" ? "FLAT" : "PERCENT"}
                  </span>
                </div>

                {/* code pill */}
                <div style={{
                  fontFamily: "monospace", fontSize: "15px", fontWeight: "800",
                  color: "#74271E", letterSpacing: "0.1em",
                  background: "#F1E4C8", borderRadius: "8px",
                  padding: "8px 12px", marginBottom: "10px",
                  border: "1.5px dashed #D4AF37",
                  display: "flex", alignItems: "center", gap: "7px",
                }}>
                  <Tag size={13} color="#D4AF37" />
                  {coupon.code}
                </div>

                {/* discount */}
                <p style={{ margin: "0 0 4px", fontSize: "26px", fontWeight: "900", color: "#74271E", lineHeight: 1 }}>
                  {coupon.type === "flat" ? `₹${coupon.discount}` : `${coupon.discount}%`}
                  <span style={{ fontSize: "13px", fontWeight: "600", color: "#D4AF37", marginLeft: "6px" }}>OFF</span>
                </p>

                {/* ticket punch divider */}
                <div style={{ margin: "14px -18px", borderTop: "1.5px dashed rgba(116,39,30,0.2)", position: "relative" }}>
                  <div style={{ position: "absolute", left: "-8px", top: "-8px", width: "16px", height: "16px", borderRadius: "50%", background: "#F1E4C8", border: "1.5px solid rgba(116,39,30,0.15)" }} />
                  <div style={{ position: "absolute", right: "-8px", top: "-8px", width: "16px", height: "16px", borderRadius: "50%", background: "#F1E4C8", border: "1.5px solid rgba(116,39,30,0.15)" }} />
                </div>

                {/* expiry */}
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#74271E99", fontSize: "12px", marginBottom: "14px" }}>
                  <Clock size={13} />
                  Expires: {coupon.endTime
                    ? new Date(coupon.endTime).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
                    : "--"}
                </div>

                {/* action buttons */}
                <div style={{ display: "flex", gap: "8px" }}>
                  <motion.button
                    whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.93 }}
                    onClick={() => openEdit(coupon)} title="Edit"
                    style={{ flex: 1, padding: "8px", borderRadius: "10px", border: "1.5px solid rgba(116,39,30,0.15)", background: "#F1E4C8", color: "#74271E", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
                  >
                    <Edit2 size={15} />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.93 }}
                    onClick={() => handleDeleteCoupon(coupon)}
                    disabled={deletingId === coupon.id} title="Delete"
                    style={{ flex: 1, padding: "8px", borderRadius: "10px", border: "1.5px solid #ffd4d4", background: "#fdecea", color: "#b71c1c", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", opacity: deletingId === coupon.id ? 0.5 : 1 }}
                  >
                    <Trash2 size={15} />
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.93 }}
                    onClick={() => handleToggleCoupon(coupon)}
                    disabled={togglingId === coupon.id}
                    title={coupon.isActive ? "Disable" : "Enable"}
                    style={{
                      flex: 1, padding: "8px", borderRadius: "10px",
                      border: `1.5px solid ${coupon.isActive ? "#D4AF3766" : "#d4e8d4"}`,
                      background: coupon.isActive ? "#D4AF3722" : "#e6f4ea",
                      color: coupon.isActive ? "#74271E" : "#2d7a3a",
                      cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                      opacity: togglingId === coupon.id ? 0.5 : 1,
                    }}
                  >
                    <Power size={15} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* MODAL */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetForm}
            style={{
              position: "fixed", inset: 0,
              background: "rgba(116,39,30,0.4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              zIndex: 300, backdropFilter: "blur(4px)",
              padding: "16px", boxSizing: "border-box",
            }}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="modal-inner"
              style={{
                background: "#FBF4E2",
                borderRadius: "22px",
                width: "440px",
                maxWidth: "100%",
                overflow: "hidden",
                boxShadow: "0 24px 80px rgba(116,39,30,0.3)",
                boxSizing: "border-box",
              }}
            >
              {/* modal header */}
              <div style={{
                background: "linear-gradient(135deg, #74271E, #8a2a1f)",
                padding: "18px 22px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <Tag size={17} color="#D4AF37" />
                  <h3 style={{ margin: 0, color: "#fff", fontSize: "15px", fontWeight: "700" }}>
                    {editId ? "Edit Coupon" : "Create Coupon"}
                  </h3>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={resetForm}
                  style={{
                    background: "rgba(255,255,255,0.12)", border: "none",
                    borderRadius: "8px", padding: "6px", cursor: "pointer",
                    color: "#fff", display: "flex",
                  }}
                >
                  <X size={16} />
                </motion.button>
              </div>

              {/* modal body */}
              <div style={{
                padding: "22px", display: "flex", flexDirection: "column",
                gap: "14px", background: "#FBF4E2", boxSizing: "border-box",
              }}>
                <div>
                  <label style={labelStyle}>Coupon Code</label>
                  <input
                    placeholder="e.g. SAVE20"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    style={{ ...inputStyle, textTransform: "uppercase", fontWeight: "700", letterSpacing: "0.1em" }}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Discount Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    style={inputStyle}
                  >
                    <option value="percentage">Percentage (%)</option>
                    <option value="flat">Flat Amount (₹)</option>
                  </select>
                </div>

                <div>
                  <label style={labelStyle}>Discount Value</label>
                  <input
                    placeholder={formData.type === "percentage" ? "e.g. 20" : "e.g. 500"}
                    type="number" min="1"
                    max={formData.type === "percentage" ? "100" : undefined}
                    value={formData.discount}
                    onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                    style={inputStyle}
                  />
                  {discountWarning && (
                    <p style={{ margin: "5px 0 0", fontSize: "11px", color: "#b71c1c", fontWeight: "600" }}>
                      ⚠ Percentage cannot exceed 100%
                    </p>
                  )}
                </div>

                <div className="time-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div style={{ minWidth: 0 }}>
                    <label style={labelStyle}>Start Time</label>
                    <input
                      type="datetime-local"
                      value={formData.startTime}
                      onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <label style={labelStyle}>End Time</label>
                    <input
                      type="datetime-local"
                      value={formData.endTime}
                      onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                      style={inputStyle}
                    />
                  </div>
                </div>

                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleSaveCoupon}
                  disabled={saving}
                  className="shine-btn"
                  style={{
                    width: "100%", padding: "13px",
                    background: saving ? "#a06050" : "#74271E",
                    color: "#fff", border: "none",
                    borderRadius: "12px", fontWeight: "700",
                    fontSize: "15px", cursor: saving ? "not-allowed" : "pointer",
                    marginTop: "4px", transition: "background 0.2s",
                    boxSizing: "border-box",
                  }}
                >
                  {saving ? "Saving..." : editId ? "Update Coupon" : "Create Coupon"}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default CouponPage;