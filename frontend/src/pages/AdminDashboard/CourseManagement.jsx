import React, { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MdSearch,
  MdAdd,
  MdEdit,
  MdDelete,
  MdAutoStories,
  MdTranslate,
  MdAccessTime,
  MdPerson,
  MdLanguage,
  MdSignalCellularAlt,
  MdMenuBook,
} from "react-icons/md";
import { getAllStaff } from "../../lib/api";
import AddCourse from "./AddCourse";
import {
  getAllCoursesForAdmin,
  createCourse,
  updateCourse,
  deleteCourse,
  toggleCourseStatus,
} from "../../lib/api";

/* ─── Decorative SVG motifs (identical to FacultyManagement) ─── */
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

/* ══════════════════════════════════════════════ */
const CourseManagement = () => {
  const initialForm = {
    title: "",
    description: "",
    syllabus: "",
    curriculum: [],
    curriculumText: "",
    batchSchedule: [],
    duration: "",
    faculty: "",
    level: "Prathama (Beginner)",
    mode: "ONLINE",
    price: "",
    status: "Draft",
    language: "Sanskrit",
    startDate: "",
    endDate: "",
    image: "",
    imageFile: null,
    imagePreview: "",
    video1: "",
    video2: "",
    instructor: "",
  };

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [savingCourse, setSavingCourse] = useState(false);
  const [error, setError] = useState("");
  const [staffList, setStaffList] = useState([]);
  const [courses, setCourses] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [hasPendingCurriculum, setHasPendingCurriculum] = useState(false);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const response = await getAllCoursesForAdmin();
      const payload = response?.data ?? response;
      const data = Array.isArray(payload) ? payload : payload?.data || [];
      const formatted = data.map((course, index) => ({
        id: course._id || index,
        title: course.title,
        description: course.description,
        faculty: course.instructor?.name || "",
        instructor: course.instructor?._id || "",
        level: course.level || "Beginner",
        dur: course.duration,
        mode: course.mode,
        price: course.price,
        status: course.status === "ACTIVE" ? "Published" : "Draft",
        image: course.image?.url || course.image || "",
        imagePublicId: course.image?.public_id || "",
        language: course.language,
        syllabus: course.syllabus,
        curriculum: course.curriculum,
        batchSchedule: course.batchSchedule || [],
        startDate: course.startDate ? course.startDate.split("T")[0] : "",
        endDate: course.endDate ? course.endDate.split("T")[0] : "",
        icon: <MdAutoStories />,
      }));
      setCourses(formatted);
    } catch (err) {
      setError("Failed to load courses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchStaff = async () => {
    try {
      const res = await getAllStaff();
      const data = res?.data || res;
      setStaffList(data || []);
    } catch (err) {
      console.error("Failed to fetch staff", err);
    }
  };

  useEffect(() => {
    fetchCourses();
    fetchStaff();
  }, []);

  const filteredCourses = useMemo(
    () =>
      courses.filter(
        (c) =>
          c.title.toLowerCase().includes(search.toLowerCase()) &&
          (filter === "All" || c.status === filter),
      ),
    [search, filter, courses],
  );

  const total = courses.length;
  const published = courses.filter((c) => c.status === "Published").length;
  const draft = courses.filter((c) => c.status === "Draft").length;
  const pct = (n) => (total ? Math.round((n / total) * 100) : 0);

  const openAdd = () => {
    setEditId(null);
    setForm(initialForm);
    setDrawerOpen(true);
  };

  const openEdit = (course) => {
    setEditId(course.id);
    let curriculumText = "";
    if (course.curriculum) {
      if (typeof course.curriculum === "string") {
        try {
          curriculumText = JSON.stringify(
            JSON.parse(course.curriculum),
            null,
            2,
          );
        } catch {
          curriculumText = course.curriculum;
        }
      } else if (Array.isArray(course.curriculum)) {
        curriculumText = JSON.stringify(course.curriculum, null, 2);
      }
    }
    setForm({
      ...initialForm,
      ...course,
      duration: course.dur || course.duration || "",
      curriculumText,
      batchSchedule: course.batchSchedule || [],
    });
    setTimeout(() => setDrawerOpen(true), 100);
  };

  const saveCourse = async (e) => {
    e.preventDefault();
    if (hasPendingCurriculum) {
      setError(
        "Please click 'Add Module' to save your curriculum module before submitting.",
      );
      return;
    }
    setSavingCourse(true);
    setError("");
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (form.startDate && new Date(form.startDate) < today) {
        setError("Start date must be today or later.");
        setSavingCourse(false);
        return;
      }
      if (form.endDate && new Date(form.endDate) < today) {
        setError("End date must be today or later.");
        setSavingCourse(false);
        return;
      }
      if (
        form.startDate &&
        form.endDate &&
        new Date(form.endDate) < new Date(form.startDate)
      ) {
        setError("End date cannot be before start date.");
        setSavingCourse(false);
        return;
      }

      const payload = new FormData();
      payload.append("title", form.title);
      payload.append("description", form.description);
      payload.append("syllabus", form.syllabus || "");
      let curriculumData = [];
      if (form.curriculumText) {
        try {
          curriculumData = JSON.parse(form.curriculumText);
        } catch {
          /* invalid */
        }
      }
      payload.append("curriculum", JSON.stringify(curriculumData));
      payload.append("duration", form.duration);
      payload.append("instructor", form.instructor);
      payload.append("mode", form.mode);
      payload.append("price", Number(form.price));
      payload.append("level", form.level);
      const langs =
        typeof form.language === "string"
          ? form.language
              .split(",")
              .map((l) => l.trim())
              .filter(Boolean)
          : Array.isArray(form.language)
            ? form.language
            : ["Sanskrit"];
      payload.append("language", JSON.stringify(langs));
      if (form.startDate)
        payload.append("startDate", new Date(form.startDate).toISOString());
      if (form.endDate)
        payload.append("endDate", new Date(form.endDate).toISOString());
      payload.append("batchSchedule", JSON.stringify(form.batchSchedule || []));
      if (form.imageFile) payload.append("image", form.imageFile);
      if (form.video1File) payload.append("video1", form.video1File);
      if (form.video2File) payload.append("video2", form.video2File);

      if (editId) {
        const response = await updateCourse(editId, payload);
        const updated = response?.data?.data || response?.data;
        setCourses((prev) =>
          prev.map((c) =>
            c.id === editId
              ? {
                  ...c,
                  title: updated.title,
                  description: updated.description,
                  faculty: updated.instructor?.name || updated.faculty || "",
                  instructor:
                    updated.instructor?._id || updated.instructor || "",
                  level: updated.level || c.level,
                  dur: updated.duration,
                  mode: updated.mode,
                  price: updated.price,
                  status: updated.status === "ACTIVE" ? "Published" : "Draft",
                  image: updated.image?.url || updated.image || c.image,
                  language: updated.language,
                  syllabus: updated.syllabus,
                  startDate: updated.startDate?.split("T")[0] || c.startDate,
                  endDate: updated.endDate?.split("T")[0] || c.endDate,
                }
              : c,
          ),
        );
      } else {
        if (!form.imageFile) {
          setError("Course thumbnail image is required.");
          setSavingCourse(false);
          return;
        }
        const response = await createCourse(payload);
        const created = response?.data?.data || response?.data;
        setCourses((prev) => [
          {
            id: created._id,
            title: created.title,
            description: created.description,
            faculty: created.instructor?.name || created.faculty || "",
            instructor: created.instructor?._id || created.instructor || "",
            level: created.level || "Beginner",
            dur: created.duration,
            mode: created.mode,
            price: created.price,
            status: created.status === "ACTIVE" ? "Published" : "Draft",
            image: created.image?.url || "",
            language: created.language,
            syllabus: created.syllabus,
            startDate: created.startDate?.split("T")[0] || "",
            endDate: created.endDate?.split("T")[0] || "",
            icon: <MdTranslate />,
          },
          ...prev,
        ]);
      }
      setDrawerOpen(false);
      setEditId(null);
      setForm(initialForm);
    } catch (err) {
      const validationErrors = err?.response?.data?.errors;
      const msg =
        validationErrors &&
        Array.isArray(validationErrors) &&
        validationErrors.length > 0
          ? validationErrors.join(", ")
          : err?.response?.data?.message ||
            "Failed to save course. Please try again.";
      setError(msg);
    } finally {
      setSavingCourse(false);
    }
  };

  const toggleStatus = async (id) => {
    try {
      const response = await toggleCourseStatus(id);
      const newStatus = response?.data?.status;
      setCourses((prev) =>
        prev.map((c) =>
          c.id === id
            ? {
                ...c,
                status: newStatus
                  ? newStatus === "ACTIVE"
                    ? "Published"
                    : "Draft"
                  : c.status === "Published"
                    ? "Draft"
                    : "Published",
              }
            : c,
        ),
      );
    } catch (err) {
      setError("Failed to update course status.");
    }
  };

  const deleteCourseItem = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    try {
      await deleteCourse(id);
      setCourses((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setError("Failed to delete course.");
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
        <p className="text-[#856966] text-sm font-black tracking-widest uppercase">
          Loading courses…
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
                Academy Portal
              </span>
            </div>
            <h1
              className="text-3xl md:text-4xl font-black tracking-tight"
              style={{ textShadow: "0 2px 12px rgba(0,0,0,0.3)" }}
            >
              Course Management
            </h1>
            <p className="text-sm text-white/70 font-medium">
              Create, edit and publish academy courses with ease
            </p>
          </div>

          <motion.button
            onClick={openAdd}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 8px 28px rgba(212,175,55,0.45)",
            }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-sm shadow-lg"
            style={{
              background:
                "linear-gradient(135deg,#D4AF37 0%,#e6c85a 50%,#D4AF37 100%)",
              color: "#4a0f0a",
              boxShadow:
                "0 4px 16px rgba(212,175,55,0.35), inset 0 1px 0 rgba(255,255,255,0.25)",
            }}
          >
            <MdAdd size={18} />
            Add Course
          </motion.button>
        </div>
      </div>

      {/* ─── STATS ─── */}
      <div className="grid sm:grid-cols-3 gap-4 -mt-10 relative z-10">
        <StatCard
          label="Total Courses"
          value={total}
          icon={MdMenuBook}
          pct={100}
          sub={`${published} published`}
          delay={0.05}
          barColor="#6b1d14"
        />
        <StatCard
          label="Published"
          value={published}
          icon={MdAutoStories}
          pct={pct(published)}
          sub={`${pct(published)}% of total`}
          delay={0.1}
          barColor="#15803d"
        />
        <StatCard
          label="Drafts"
          value={draft}
          icon={MdTranslate}
          pct={pct(draft)}
          sub={`${pct(draft)}% of total`}
          delay={0.15}
          barColor="#b45309"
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
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <MdSearch
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#856966] pointer-events-none"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by title…"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#FBF4E2] border-2 border-[#D4AF37]/30 focus:border-[#D4AF37] focus:outline-none text-[#6b1d14] placeholder-[#856966]/50 text-sm font-medium shadow-sm transition"
          />
        </div>
        <div className="flex gap-1.5 bg-[#FBF4E2] border border-[#D4AF37]/25 rounded-xl p-1 shadow-sm">
          {["All", "Published", "Draft"].map((tab) => (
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
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* ─── EMPTY STATE ─── */}
      {filteredCourses.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#FBF4E2] border border-[#D4AF37]/25 flex items-center justify-center mx-auto mb-4 shadow text-3xl">
            📚
          </div>
          <p className="text-lg font-black text-[#6b1d14]/60">
            No courses found
          </p>
          <p className="text-sm text-[#856966] mt-1">
            {search || filter !== "All"
              ? "Try adjusting your search or filters"
              : "Get started by creating your first course"}
          </p>
          {!search && filter === "All" && (
            <motion.button
              onClick={openAdd}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-4 px-6 py-2.5 rounded-xl font-black text-sm text-[#D4AF37]"
              style={{
                background: "linear-gradient(135deg,#4a0f0a,#6b1d14)",
                boxShadow: "0 4px 16px rgba(107,29,20,0.3)",
              }}
            >
              Create New Course
            </motion.button>
          )}
        </motion.div>
      )}

      {/* ─── COURSE GRID ─── */}
      {filteredCourses.length > 0 && (
        <motion.div layout className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          <AnimatePresence>
            {filteredCourses.map((course) => (
              <CourseCard
                key={course.id || course._id}
                course={course}
                onEdit={() => openEdit(course)}
                onDelete={() => deleteCourseItem(course.id || course._id)}
                onToggle={() => toggleStatus(course.id || course._id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* ─── DRAWER ─── */}
      <AddCourse
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        form={form}
        setForm={setForm}
        saveCourse={saveCourse}
        editId={editId}
        savingCourse={savingCourse}
        staffList={staffList}
        onHasPendingCurriculum={setHasPendingCurriculum}
        curriculumError={error}
      />
    </main>
  );
};

/* ══════════════════════════════════════════════════
   COURSE CARD
══════════════════════════════════════════════════ */
function CourseCard({ course, onEdit, onDelete, onToggle }) {
  const isPublished = course.status === "Published";
  const initials = course.title
    ? course.title
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "CR";

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 28, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, y: -10 }}
      whileHover={{ y: -4, boxShadow: "0 16px 48px rgba(107,29,20,0.18)" }}
      transition={{ type: "spring", stiffness: 280, damping: 26 }}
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

      {/* ─── IMAGE / HERO ─── */}
      <div className="relative h-44 overflow-hidden flex-shrink-0 bg-[#EFE3D5]">
        {course.imagePreview || course.image ? (
          <img
            src={course.imagePreview || course.image}
            alt={course.title || "Course thumbnail"}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.onerror = null;
              e.target.style.display = "none";
            }}
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg,#EFE3D5 0%,#e0d0bb 100%)",
            }}
          >
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-lg font-black text-[#D4AF37]"
              style={{
                background: "linear-gradient(135deg,#6b1d14,#9a2a1f)",
                boxShadow: "0 4px 16px rgba(107,29,20,0.35)",
              }}
            >
              {initials}
            </div>
          </div>
        )}
        {/* gradient overlay */}
        {(course.imagePreview || course.image) && (
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top,rgba(107,29,20,0.45) 0%,transparent 55%)",
            }}
          />
        )}

        {/* Status badge */}
        <div className="absolute top-3 left-3 z-10">
          <span
            className="text-[9px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full inline-flex items-center gap-1"
            style={
              isPublished
                ? {
                    background: "rgba(107,29,20,0.88)",
                    color: "#D4AF37",
                    border: "1px solid rgba(212,175,55,0.35)",
                    backdropFilter: "blur(6px)",
                  }
                : {
                    background: "rgba(251,244,226,0.92)",
                    color: "#856966",
                    border: "1px solid rgba(209,176,98,0.3)",
                    backdropFilter: "blur(6px)",
                  }
            }
          >
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: isPublished ? "#D4AF37" : "#856966" }}
            />
            {course.status || "Draft"}
          </span>
        </div>

        {/* Mode badge */}
        {course.mode && (
          <div className="absolute top-3 right-3 z-10">
            <span
              className="text-[9px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full"
              style={{
                background: "rgba(251,244,226,0.92)",
                color: "#6b1d14",
                border: "1px solid rgba(209,176,98,0.3)",
                backdropFilter: "blur(6px)",
              }}
            >
              {course.mode}
            </span>
          </div>
        )}

        {/* Edit / Delete */}
        <div className="absolute bottom-3 right-3 z-10 flex gap-2">
          <motion.button
            onClick={onEdit}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            className="w-8 h-8 rounded-xl flex items-center justify-center shadow-lg transition"
            style={{ background: "rgba(251,244,226,0.92)", color: "#1d4ed8" }}
            title="Edit course"
          >
            <MdEdit size={15} />
          </motion.button>
          <motion.button
            onClick={onDelete}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            className="w-8 h-8 rounded-xl flex items-center justify-center shadow-lg transition"
            style={{ background: "rgba(251,244,226,0.92)", color: "#dc2626" }}
            title="Delete course"
          >
            <MdDelete size={15} />
          </motion.button>
        </div>
      </div>

      {/* ─── CONTENT ─── */}
      <div className="relative p-5 flex flex-col gap-3 flex-1">
        {/* Title + description */}
        <div>
          <h3 className="font-black text-[#6b1d14] text-base leading-tight line-clamp-2">
            {course.title || "Untitled Course"}
          </h3>
          <p className="text-xs text-[#856966] mt-1 line-clamp-2 leading-relaxed">
            {course.description || "No description available"}
          </p>
        </div>

        <DiamondDivider />

        {/* Meta chips */}
        <div className="flex flex-wrap gap-1.5">
          {[
            { icon: MdSignalCellularAlt, val: course.level },
            { icon: MdAccessTime, val: course.dur || course.duration },
            {
              icon: MdLanguage,
              val: Array.isArray(course.language)
                ? course.language.join(", ")
                : course.language,
            },
          ]
            .filter((m) => m.val)
            .map(({ icon: Icon, val }, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold"
                style={{
                  background: "#D4AF37]/10",
                  backgroundColor: "rgba(212,175,55,0.1)",
                  color: "#6b1d14",
                  border: "1px solid rgba(212,175,55,0.2)",
                }}
              >
                <Icon size={10} />
                {val}
              </span>
            ))}
        </div>

        {/* Faculty + price row */}
        <div className="flex items-center justify-between pt-3 mt-auto border-t border-[#D4AF37]/20">
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="w-7 h-7 rounded-lg bg-[#6b1d14] flex items-center justify-center flex-shrink-0"
              style={{ boxShadow: "0 2px 8px rgba(107,29,20,0.3)" }}
            >
              <MdPerson size={13} className="text-[#D4AF37]" />
            </div>
            <div className="min-w-0">
              <p className="text-[9px] text-[#856966] leading-none uppercase tracking-wider font-bold">
                Faculty
              </p>
              <p className="text-xs font-black text-[#6b1d14] truncate">
                {course.faculty || "Not Assigned"}
              </p>
            </div>
          </div>
          <div className="text-right flex-shrink-0">
            <p className="text-[9px] text-[#856966] leading-none uppercase tracking-wider font-bold">
              Price
            </p>
            <p className="text-lg font-black text-[#6b1d14]">
              {course.price
                ? `₹${Number(course.price).toLocaleString("en-IN")}`
                : "Free"}
            </p>
          </div>
        </div>

        {/* Publish toggle */}
        <motion.button
          onClick={onToggle}
          whileHover={
            isPublished
              ? { scale: 1.02, boxShadow: "0 8px 24px rgba(107,29,20,0.25)" }
              : { scale: 1.02 }
          }
          whileTap={{ scale: 0.97 }}
          className="w-full py-2.5 rounded-xl font-black text-xs uppercase tracking-widest transition-all"
          style={
            isPublished
              ? {
                  background:
                    "linear-gradient(135deg,#4a0f0a 0%,#6b1d14 50%,#7e2419 100%)",
                  color: "#D4AF37",
                  boxShadow: "0 4px 14px rgba(107,29,20,0.28)",
                }
              : {
                  background: "#EFE3D5",
                  color: "#6b1d14",
                  border: "1px solid rgba(209,176,98,0.3)",
                }
          }
        >
          {isPublished ? "✓ Published" : "Publish Course"}
        </motion.button>
      </div>
    </motion.div>
  );
}

export default CourseManagement;
