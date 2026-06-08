import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MdPerson,
  MdSchool,
  MdAdd,
  MdClose,
  MdEdit,
  MdDelete,
  MdToggleOn,
  MdToggleOff,
  MdBookmark,
} from "react-icons/md";
import { IndianRupee } from "lucide-react";
import {
  getAllStaff,
  createStaff,
  updateStaff,
  deleteStaff,
  toggleStaffStatus,
  toggleStaffPayment,
} from "../../lib/api";

/* ─── Decorative SVG motifs ─────────────────────────────────────── */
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

/* ─── Stat Card ─────────────────────────────────────────────────── */
const StatCard = ({ label, value, icon: Icon, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 24, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ delay, type: "spring", stiffness: 260, damping: 22 }}
    className="relative overflow-hidden rounded-2xl bg-[#FBF4E2] shadow-lg border border-[#D4AF37]/20 group"
    style={{
      boxShadow:
        "0 4px 24px rgba(107,29,20,0.08), inset 0 1px 0 rgba(212,175,55,0.15)",
    }}
  >
    {/* Sheen */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-[#6b1d14]/5 pointer-events-none" />
    <CornerOrnament position="tl" />
    <CornerOrnament position="br" />
    <div className="px-6 py-5 flex items-center gap-4">
      <div
        className="w-12 h-12 rounded-xl bg-[#6b1d14] flex items-center justify-center shadow-md flex-shrink-0"
        style={{ boxShadow: "0 4px 12px rgba(107,29,20,0.35)" }}
      >
        <Icon size={22} className="text-[#D4AF37]" />
      </div>
      <div>
        <p className="text-[11px] uppercase tracking-widest font-bold text-[#856966]">
          {label}
        </p>
        <motion.h3
          key={value}
          initial={{ scale: 1.3, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-3xl font-black text-[#6b1d14] leading-none mt-0.5"
        >
          {value}
        </motion.h3>
      </div>
    </div>
    {/* Bottom accent bar */}
    <div className="h-0.5 w-full bg-gradient-to-r from-[#6b1d14]/60 via-[#D4AF37] to-[#6b1d14]/60" />
  </motion.div>
);

/* ─── Faculty Card ──────────────────────────────────────────────── */
const FacultyCard = ({
  f,
  onEdit,
  onDelete,
  onToggleStatus,
  deletingId,
  statusUpdatingId,
  formatMoney,
}) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 28, scale: 0.97 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, scale: 0.94, y: -10 }}
    whileHover={{ y: -4, boxShadow: "0 16px 48px rgba(107,29,20,0.18)" }}
    transition={{ type: "spring", stiffness: 280, damping: 26 }}
    className="relative overflow-hidden rounded-3xl bg-[#FBF4E2] border border-[#D4AF37]/25 group"
    style={{
      boxShadow:
        "0 4px 20px rgba(107,29,20,0.09), inset 0 1px 0 rgba(212,175,55,0.12)",
    }}
  >
    {/* Warm gradient wash */}
    <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/6 via-transparent to-[#6b1d14]/4 pointer-events-none" />

    {/* Gold top stripe */}
    <div className="h-1 w-full bg-gradient-to-r from-[#6b1d14] via-[#D4AF37] to-[#6b1d14]" />

    {/* Corner ornaments */}
    <CornerOrnament position="tl" size={24} />
    <CornerOrnament position="br" size={24} />

    {/* Subtle mandala in bg */}
    <MandalaRing
      size={140}
      opacity={0.045}
      className="absolute -right-8 -bottom-8"
    />

    <div className="relative p-5">
      {/* Header row */}
      <div className="flex items-start gap-3 mb-3">
        <div
          className="w-13 h-13 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md"
          style={{
            background: "linear-gradient(135deg, #6b1d14 0%, #9a2a1f 100%)",
            boxShadow: "0 4px 14px rgba(107,29,20,0.4)",
            width: 52,
            height: 52,
          }}
        >
          <MdPerson size={26} className="text-[#D4AF37]" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-black text-[#6b1d14] text-base truncate leading-tight">
            {f.name}
          </h3>
          <p className="text-xs text-[#856966] font-medium mt-0.5 truncate">
            {f.course}
          </p>
          <div className="flex items-center gap-1.5 mt-1.5">
            <span
              className={`text-[9px] px-2 py-0.5 rounded-full font-black uppercase tracking-wider ${
                f.status === "ACTIVE"
                  ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                  : "bg-zinc-100 text-zinc-500 border border-zinc-200"
              }`}
            >
              {f.status}
            </span>
          </div>
        </div>
        {/* Action cluster */}
        <div className="flex flex-col gap-1.5 items-center">
          <motion.button
            onClick={() => onEdit(f)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.85 }}
            className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#6b1d14] hover:bg-[#D4AF37]/30 transition"
          >
            <MdEdit size={15} />
          </motion.button>
          <motion.button
            onClick={() => onDelete(f.id)}
            disabled={deletingId === f.id}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.85 }}
            className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-500 hover:bg-red-100 transition disabled:opacity-50"
          >
            <MdDelete size={15} />
          </motion.button>
          <motion.button
            onClick={() => onToggleStatus(f)}
            disabled={statusUpdatingId === f.id}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.85 }}
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition disabled:opacity-50 ${
              f.status === "ACTIVE"
                ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
            }`}
          >
            {f.status === "ACTIVE" ? (
              <MdToggleOn size={18} />
            ) : (
              <MdToggleOff size={18} />
            )}
          </motion.button>
        </div>
      </div>

      <DiamondDivider />

      {/* Salary grid */}
      <div className="grid grid-cols-2 gap-2 mt-3">
        {[
          { label: "Base Salary", value: formatMoney(f.salary) },
          {
            label: "Net Salary",
            value: formatMoney(f.netSalary),
            highlight: true,
          },
        ].map(({ label, value, highlight }) => (
          <div
            key={label}
            className={`rounded-xl p-3 ${
              highlight
                ? "bg-[#6b1d14] text-white"
                : "bg-[#D4AF37]/10 text-[#4A2B07]"
            }`}
          >
            <p
              className={`text-[9px] uppercase tracking-widest font-bold mb-0.5 ${highlight ? "text-[#D4AF37]/80" : "text-[#856966]"}`}
            >
              {label}
            </p>
            <p
              className={`text-sm font-black flex items-center gap-0.5 ${highlight ? "text-[#D4AF37]" : ""}`}
            >
              <span className="text-[10px]">₹</span>
              {value}
            </p>
          </div>
        ))}
      </div>

      {(Number(f.bonus) > 0 || Number(f.deduction) > 0) && (
        <div className="flex gap-2 mt-2">
          {Number(f.bonus) > 0 && (
            <div className="flex-1 rounded-lg bg-emerald-50 border border-emerald-100 px-3 py-1.5 text-center">
              <p className="text-[9px] text-emerald-600 font-bold uppercase tracking-wider">
                Bonus
              </p>
              <p className="text-xs font-black text-emerald-700">
                ₹{formatMoney(f.bonus)}
              </p>
            </div>
          )}
          {Number(f.deduction) > 0 && (
            <div className="flex-1 rounded-lg bg-red-50 border border-red-100 px-3 py-1.5 text-center">
              <p className="text-[9px] text-red-500 font-bold uppercase tracking-wider">
                Deduction
              </p>
              <p className="text-xs font-black text-red-600">
                ₹{formatMoney(f.deduction)}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  </motion.div>
);

/* ─── Input Field ───────────────────────────────────────────────── */
const FormField = ({ label, icon: Icon, error, children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, x: 18 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay, type: "spring", stiffness: 260, damping: 24 }}
    className="space-y-1.5"
  >
    <label className="text-[10px] font-black text-[#6b1d14] uppercase tracking-widest flex items-center gap-1.5">
      {Icon && <Icon size={12} />}
      {label}
    </label>
    {children}
    {error && (
      <p className="text-[10px] text-red-500 font-semibold flex items-center gap-1">
        <span className="w-1 h-1 rounded-full bg-red-500 inline-block" />{" "}
        {error}
      </p>
    )}
  </motion.div>
);

const inputCls = (err) =>
  `w-full px-4 py-3 rounded-xl bg-white/80 border-2 ${
    err ? "border-red-400" : "border-[#D4AF37]/30 focus:border-[#D4AF37]"
  } focus:outline-none transition-all text-[#6b1d14] placeholder-[#856966]/50 text-sm shadow-sm focus:shadow-md focus:bg-white`;

/* ─── Main Component ────────────────────────────────────────────── */
const FacultyManagement = () => {
  const [loading, setLoading] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [statusUpdatingId, setStatusUpdatingId] = useState(null);
  const [paymentUpdatingId, setPaymentUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [faculty, setFaculty] = useState([]);

  const [form, setForm] = useState({
    name: "",
    role: "",
    salary: "",
    description: "",
    bonus: "",
    deduction: "",
    status: "ACTIVE",
  });
  const [validationErrors, setValidationErrors] = useState({});

  useEffect(() => {
    let mounted = true;
    const fetchFaculty = async () => {
      try {
        setLoading(true);
        setError("");
        const response = await getAllStaff();
        const payload = response?.data ?? response;
        const list = payload?.data ?? payload ?? [];
        if (mounted) {
          const mapped = Array.isArray(list)
            ? list.map((item) => ({
                id: item?._id || item?.id,
                name: item?.name || "Unnamed",
                course: item?.role || "Faculty",
                description: item?.description || "",
                salary: item?.salary ?? 0,
                bonus: item?.bonus ?? 0,
                deduction: item?.deduction ?? 0,
                netSalary: item?.netSalary ?? item?.salary ?? 0,
                status: item?.status || "ACTIVE",
                paid: !!item?.paid,
              }))
            : [];
          setFaculty(mapped);
        }
      } catch (err) {
        if (mounted)
          setError(
            err?.response?.data?.message || "Failed to load faculty list.",
          );
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchFaculty();
    return () => {
      mounted = false;
    };
  }, []);

  const stats = useMemo(() => {
    const total = faculty.length;
    const active = faculty.filter((f) => f.status === "ACTIVE").length;
    const inactive = faculty.filter((f) => f.status === "INACTIVE").length;
    return { total, active, inactive };
  }, [faculty]);

  const resetForm = () => {
    setForm({
      name: "",
      role: "",
      salary: "",
      bonus: "",
      description: "",
      deduction: "",
      status: "ACTIVE",
    });
    setValidationErrors({});
    setEditingId(null);
  };

  const openCreate = () => {
    resetForm();
    setDrawerOpen(true);
  };

  const openEdit = (item) => {
    setForm({
      name: item.name || "",
      role: item.course || "",
      salary: item.salary ?? "",
      description: item.description || "",
      bonus: item.bonus ?? "",
      deduction: item.deduction ?? "",
      status: item.status || "ACTIVE",
    });
    setEditingId(item.id);
    setDrawerOpen(true);
  };

  const addFaculty = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setValidationErrors({});
    const errors = {};
    const salaryNum = Number(form.salary);
    if (!form.salary || String(form.salary).trim() === "")
      errors.salary = "Salary is required";
    else if (isNaN(salaryNum) || salaryNum < 0)
      errors.salary = "Must be a valid positive number";
    if (form.bonus && isNaN(Number(form.bonus)))
      errors.bonus = "Must be a valid number";
    if (form.deduction && isNaN(Number(form.deduction)))
      errors.deduction = "Must be a valid number";
    if (!form.name?.trim()) errors.name = "Faculty name is required";
    if (!form.role?.trim()) errors.role = "Faculty role is required";
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      setSubmitting(false);
      return;
    }
    try {
      const requestPayload = {
        name: form.name,
        role: form.role,
        salary: form.salary,
        bonus: form.bonus || 0,
        description: form?.description,
        deduction: form.deduction || 0,
        status: form.status || "ACTIVE",
      };
      const response = editingId
        ? await updateStaff(editingId, requestPayload)
        : await createStaff(requestPayload);
      const responsePayload = response?.data ?? response;
      const created = responsePayload?.data ?? responsePayload;
      const next = created
        ? {
            id: created?._id || created?.id,
            name: created?.name || form.name,
            course: created?.role || form.role,
            description: created?.description ?? form.description ?? "",
            salary: created?.salary ?? form.salary,
            bonus: created?.bonus ?? form.bonus ?? 0,
            deduction: created?.deduction ?? form.deduction ?? 0,
            netSalary: created?.netSalary ?? created?.salary ?? form.salary,
            status: created?.status || form.status || "ACTIVE",
            paid: !!created?.paid,
          }
        : {
            id: Date.now(),
            name: form.name,
            course: form.role,
            description: form.description,
            salary: form.salary,
            bonus: form.bonus || 0,
            deduction: form.deduction || 0,
            netSalary:
              Number(form.salary || 0) +
              Number(form.bonus || 0) -
              Number(form.deduction || 0),
            status: form.status || "ACTIVE",
            paid: false,
          };
      setFaculty((prev) =>
        editingId
          ? prev.map((f) => (f.id === editingId ? next : f))
          : [next, ...prev],
      );
      resetForm();
      setDrawerOpen(false);
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to save faculty.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this faculty member?")) return;
    try {
      setDeletingId(id);
      await deleteStaff(id);
      setFaculty((prev) => prev.filter((f) => f.id !== id));
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to delete.");
    } finally {
      setDeletingId(null);
    }
  };

  const handleToggleStatus = async (item) => {
    try {
      setStatusUpdatingId(item.id);
      const response = await toggleStaffStatus(item.id);
      const payload = response?.data ?? response;
      const nextStatus =
        payload?.status || (item.status === "ACTIVE" ? "INACTIVE" : "ACTIVE");
      setFaculty((prev) =>
        prev.map((f) => (f.id === item.id ? { ...f, status: nextStatus } : f)),
      );
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to update status.");
    } finally {
      setStatusUpdatingId(null);
    }
  };

  const handleTogglePayment = async (item) => {
    try {
      setPaymentUpdatingId(item.id);
      const response = await toggleStaffPayment(item.id);
      const payload = response?.data ?? response;
      const paid =
        typeof payload?.paid === "boolean" ? payload.paid : !item.paid;
      setFaculty((prev) =>
        prev.map((f) => (f.id === item.id ? { ...f, paid } : f)),
      );
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to update payment.");
    } finally {
      setPaymentUpdatingId(null);
    }
  };

  const formatMoney = (value) => Number(value || 0).toLocaleString("en-IN");

  const f = form;
  const ve = validationErrors;

  return (
    <>
      <main
        className="min-h-screen p-4 md:p-6 space-y-8"
        style={{
          background:
            "radial-gradient(ellipse at 20% 10%, #f0d9a8 0%, #F3E6C9 40%, #ecdbb8 100%)",
        }}
      >
        {/* ─── HEADER ─────────────────────────────────────────────── */}
        <div
          className="relative overflow-hidden rounded-3xl px-8 py-10 text-white shadow-2xl"
          style={{
            background:
              "linear-gradient(135deg, #4a0f0a 0%, #6b1d14 45%, #7e2419 100%)",
          }}
        >
          {/* Layered glow blobs */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute -top-12 -left-12 w-56 h-56 rounded-full bg-[#D4AF37]/20 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-72 h-40 rounded-full bg-[#D4AF37]/10 blur-2xl" />
            <div className="absolute top-8 right-32 w-24 h-24 rounded-full bg-white/5 blur-2xl" />
          </div>
          {/* Large bg mandala */}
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

          {/* Decorative gold line */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />

          <div className="relative flex justify-between items-center flex-wrap gap-4">
            <div className="space-y-1">
              {/* Eyebrow */}
              <div className="flex items-center gap-2 mb-2">
                <div className="h-px w-8 bg-[#D4AF37]" />
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                  Administration Panel
                </span>
              </div>
              <h1
                className="text-3xl md:text-4xl font-black tracking-tight"
                style={{ textShadow: "0 2px 12px rgba(0,0,0,0.3)" }}
              >
                Faculty Management
              </h1>
              <p className="text-sm text-white/70 font-medium">
                Oversee assignments, compensation & records
              </p>
            </div>

            <motion.button
              onClick={openCreate}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 8px 28px rgba(212,175,55,0.45)",
              }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-sm shadow-lg"
              style={{
                background:
                  "linear-gradient(135deg, #D4AF37 0%, #e6c85a 50%, #D4AF37 100%)",
                color: "#4a0f0a",
                boxShadow:
                  "0 4px 16px rgba(212,175,55,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
              }}
            >
              <MdAdd size={18} />
              Add Faculty
            </motion.button>
          </div>
        </div>

        {/* ─── STATS ──────────────────────────────────────────────── */}
        <div className="grid sm:grid-cols-3 gap-4 -mt-10 relative z-10">
          <StatCard
            label="Total Faculty"
            value={stats.total}
            icon={MdPerson}
            delay={0.05}
          />
          <StatCard
            label="Active Members"
            value={stats.active}
            icon={MdToggleOn}
            delay={0.1}
          />
          <StatCard
            label="Inactive Members"
            value={stats.inactive}
            icon={MdToggleOff}
            delay={0.15}
          />
        </div>

        {/* ─── ERROR ──────────────────────────────────────────────── */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 bg-red-50 border border-red-200 rounded-2xl px-5 py-3 text-red-600 font-semibold text-sm shadow"
            >
              <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0" />
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ─── LOADING ────────────────────────────────────────────── */}
        {loading && (
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="rounded-3xl bg-[#FBF4E2]/70 h-52 animate-pulse border border-[#D4AF37]/15"
              />
            ))}
          </div>
        )}

        {/* ─── CARDS ──────────────────────────────────────────────── */}
        {!loading && faculty.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-[#856966]"
          >
            <MdPerson size={56} className="mx-auto mb-4 text-[#D4AF37]/40" />
            <p className="text-lg font-bold text-[#6b1d14]/60">
              No faculty members yet
            </p>
            <p className="text-sm mt-1">
              Click <strong>Add Faculty</strong> to get started.
            </p>
          </motion.div>
        )}

        {!loading && faculty.length > 0 && (
          <motion.div
            layout
            className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5"
          >
            <AnimatePresence>
              {faculty.map((item) => (
                <FacultyCard
                  key={item.id}
                  f={item}
                  onEdit={openEdit}
                  onDelete={handleDelete}
                  onToggleStatus={handleToggleStatus}
                  deletingId={deletingId}
                  statusUpdatingId={statusUpdatingId}
                  formatMoney={formatMoney}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      {/* ─── DRAWER — rendered outside <main> so page scroll never affects it ── */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              onClick={() => setDrawerOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: "fixed",
                inset: 0,
                zIndex: 100,
                background: "rgba(30,8,6,0.55)",
                backdropFilter: "blur(4px)",
              }}
            />

            {/* Panel */}
            <motion.div
              initial={{ x: 440, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 440, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              style={{
                position: "fixed",
                top: 0,
                right: 0,
                bottom: 0,
                width: "100%",
                maxWidth: 430,
                zIndex: 200,
                display: "flex",
                flexDirection: "column",
                background:
                  "linear-gradient(180deg,#fef8ec 0%,#f7eed8 40%,#f2e5cc 100%)",
                boxShadow:
                  "-8px 0 48px rgba(107,29,20,0.2),-1px 0 0 rgba(212,175,55,0.2)",
              }}
            >
              {/* ── FIXED HEADER ── */}
              <div
                style={{
                  flexShrink: 0,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Gold top bar */}
                <div
                  style={{
                    height: 6,
                    background:
                      "linear-gradient(90deg,#6b1d14,#D4AF37,#6b1d14)",
                  }}
                />

                {/* Mandala */}
                <MandalaRing
                  size={200}
                  opacity={0.06}
                  className="absolute -right-12 top-6"
                />

                {/* Close button */}
                <motion.button
                  onClick={() => setDrawerOpen(false)}
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "rgba(212,175,55,0.2)",
                  }}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    position: "absolute",
                    top: 20,
                    right: 20,
                    zIndex: 10,
                    padding: 8,
                    borderRadius: 12,
                    border: "none",
                    background: "transparent",
                    color: "#6b1d14",
                    cursor: "pointer",
                  }}
                >
                  <MdClose size={22} />
                </motion.button>

                <div style={{ padding: "32px 28px 20px" }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginBottom: 12,
                    }}
                  >
                    <div
                      style={{ height: 1, width: 24, background: "#D4AF37" }}
                    />
                    <span
                      style={{
                        fontSize: 9,
                        fontWeight: 900,
                        letterSpacing: "0.22em",
                        textTransform: "uppercase",
                        color: "#D4AF37",
                      }}
                    >
                      {editingId ? "Edit Record" : "New Record"}
                    </span>
                  </div>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 12 }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 16,
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "linear-gradient(135deg,#6b1d14,#9a2a1f)",
                        boxShadow: "0 4px 14px rgba(107,29,20,0.35)",
                      }}
                    >
                      <MdPerson size={24} color="#D4AF37" />
                    </div>
                    <div>
                      <h2
                        style={{
                          margin: 0,
                          fontSize: 22,
                          fontWeight: 900,
                          color: "#6b1d14",
                          lineHeight: 1.2,
                        }}
                      >
                        {editingId ? "Edit Faculty" : "Add Faculty"}
                      </h2>
                      <p
                        style={{
                          margin: "3px 0 0",
                          fontSize: 12,
                          color: "#856966",
                          fontWeight: 500,
                        }}
                      >
                        {editingId
                          ? "Update member details"
                          : "Register a new faculty member"}
                      </p>
                    </div>
                  </div>
                  <div
                    style={{
                      marginTop: 16,
                      height: 1,
                      background:
                        "linear-gradient(90deg,rgba(212,175,55,0.5),rgba(212,175,55,0.2),transparent)",
                    }}
                  />
                </div>
              </div>

              {/* ── SCROLLABLE FORM BODY ── */}
              <div
                style={{ flex: 1, overflowY: "auto", padding: "0 28px 40px" }}
              >
                <form onSubmit={addFaculty} className="space-y-4">
                  <FormField
                    label="Faculty Name"
                    icon={MdPerson}
                    error={ve.name}
                    delay={0.08}
                  >
                    <input
                      required
                      placeholder="e.g., Acharya Rahul"
                      value={f.name}
                      onChange={(e) => setForm({ ...f, name: e.target.value })}
                      className={inputCls(ve.name)}
                    />
                  </FormField>

                  <FormField
                    label="Faculty Role"
                    icon={MdSchool}
                    error={ve.role}
                    delay={0.11}
                  >
                    <input
                      required
                      placeholder="e.g., Paninian Grammar"
                      value={f.role}
                      onChange={(e) => setForm({ ...f, role: e.target.value })}
                      className={inputCls(ve.role)}
                    />
                  </FormField>

                  <FormField
                    label="Description"
                    error={ve.description}
                    delay={0.13}
                  >
                    <textarea
                      rows={3}
                      placeholder="Write faculty description..."
                      value={f.description}
                      onChange={(e) =>
                        setForm({ ...f, description: e.target.value })
                      }
                      className={`${inputCls()} resize-none`}
                    />
                  </FormField>

                  <FormField
                    label="Monthly Salary"
                    icon={IndianRupee}
                    error={ve.salary}
                    delay={0.15}
                  >
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#856966] font-black text-sm">
                        ₹
                      </span>
                      <input
                        required
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="25000"
                        value={f.salary}
                        onChange={(e) =>
                          setForm({ ...f, salary: e.target.value })
                        }
                        className={`${inputCls(ve.salary)} pl-8`}
                      />
                    </div>
                  </FormField>

                  <div className="grid grid-cols-2 gap-3">
                    <FormField
                      label="Bonus"
                      icon={IndianRupee}
                      error={ve.bonus}
                      delay={0.17}
                    >
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0"
                        value={f.bonus}
                        onChange={(e) =>
                          setForm({ ...f, bonus: e.target.value })
                        }
                        className={inputCls(ve.bonus)}
                      />
                    </FormField>
                    <FormField
                      label="Deduction"
                      icon={IndianRupee}
                      error={ve.deduction}
                      delay={0.19}
                    >
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0"
                        value={f.deduction}
                        onChange={(e) =>
                          setForm({ ...f, deduction: e.target.value })
                        }
                        className={inputCls(ve.deduction)}
                      />
                    </FormField>
                  </div>

                  <FormField label="Status" icon={MdBookmark} delay={0.21}>
                    <select
                      value={f.status}
                      onChange={(e) =>
                        setForm({ ...f, status: e.target.value })
                      }
                      className={inputCls()}
                    >
                      <option value="ACTIVE">Active</option>
                      <option value="INACTIVE">Inactive</option>
                    </select>
                  </FormField>

                  <div className="pt-3 space-y-2.5">
                    <motion.button
                      type="submit"
                      disabled={submitting}
                      whileHover={{
                        scale: 1.02,
                        boxShadow: "0 8px 28px rgba(107,29,20,0.3)",
                      }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full py-3.5 rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 transition disabled:opacity-60"
                      style={{
                        background:
                          "linear-gradient(135deg,#4a0f0a 0%,#6b1d14 50%,#7e2419 100%)",
                        color: "#D4AF37",
                        boxShadow:
                          "0 4px 18px rgba(107,29,20,0.28),inset 0 1px 0 rgba(212,175,55,0.15)",
                      }}
                    >
                      <MdAdd size={18} />
                      {submitting
                        ? "Saving…"
                        : editingId
                          ? "Update Member"
                          : "Save Member"}
                    </motion.button>

                    <motion.button
                      type="button"
                      onClick={() => {
                        resetForm();
                        setDrawerOpen(false);
                      }}
                      whileHover={{ backgroundColor: "#e6d7b8" }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full py-3 rounded-2xl font-bold text-sm text-[#6b1d14] transition"
                      style={{ background: "#ede0c4" }}
                    >
                      Cancel
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default FacultyManagement;
