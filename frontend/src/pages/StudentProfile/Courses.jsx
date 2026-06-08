import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Clock, Monitor, PlayCircle, Users } from "lucide-react";
import {
  getMyEnrollments,
  getProfileEnrollments,
  getCourseProgress,
} from "../../lib/api";
import { useNavigate } from "react-router-dom";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Cinzel:wght@400;600;700&display=swap');

  :root {
    --bg: #F6F0E6;
    --surface: #FBF8F2;
    --surface-2: #F2E8DA;
    --accent: #74271E;
    --accent-2: #9B3A28;
    --gold: #C9A050;
    --gold-light: #E5C887;
    --text: #2A211D;
    --muted: #75675F;
    --shadow-dark: rgba(210,190,170,0.45);
    --shadow-light: rgba(255,255,255,0.98);
  }

.neo-page {
    min-height: 100vh;
    background: transparent;
    font-family: 'Crimson Pro', Georgia, serif;
    color: var(--text);
  }

  .neomorphic-card {
    background: var(--surface);
    border-radius: 36px;
    box-shadow:
      14px 14px 30px var(--shadow-dark),
      -14px -14px 30px var(--shadow-light),
      inset 1px 1px 1px rgba(255,255,255,0.9);
    transition: box-shadow 0.35s ease, transform 0.35s ease;
  }

  .neomorphic-card:hover {
    box-shadow:
      20px 20px 45px var(--shadow-dark),
      -20px -20px 45px var(--shadow-light),
      inset 1px 1px 1px rgba(255,255,255,0.9);
  }

  .neomorphic-pill {
    background: var(--surface);
    border-radius: 50px;
    box-shadow:
      6px 6px 14px var(--shadow-dark),
      -6px -6px 14px var(--shadow-light),
      inset 1px 1px 1px rgba(255,255,255,0.9);
  }

  .neomorphic-pill-active {
    background: var(--accent);
    border-radius: 50px;
    box-shadow:
      4px 4px 12px rgba(116,39,30,0.45),
      -4px -4px 12px rgba(255,255,255,0.9),
      inset 2px 2px 4px rgba(0,0,0,0.15),
      inset -1px -1px 2px rgba(255,255,255,0.1),
      0 0 18px rgba(201,160,80,0.25);
  }

  .neomorphic-button {
    background: var(--surface);
    border-radius: 22px;
    box-shadow:
      8px 8px 20px var(--shadow-dark),
      -8px -8px 20px var(--shadow-light),
      inset 1px 1px 1px rgba(255,255,255,0.9);
    transition: all 0.25s ease;
  }

  .neomorphic-button:hover {
    box-shadow:
      12px 12px 28px var(--shadow-dark),
      -12px -12px 28px var(--shadow-light),
      inset 1px 1px 1px rgba(255,255,255,0.9),
      0 0 20px rgba(201,160,80,0.15);
    transform: translateY(-2px) scale(1.01);
  }

  .neomorphic-button:active {
    box-shadow:
      inset 6px 6px 14px var(--shadow-dark),
      inset -6px -6px 14px var(--shadow-light);
    transform: scale(0.99);
  }

  .neomorphic-inset {
    background: var(--surface-2);
    border-radius: 18px;
    box-shadow:
      inset 5px 5px 12px var(--shadow-dark),
      inset -5px -5px 12px var(--shadow-light);
  }

  .neomorphic-progress {
    border-radius: 50px;
    box-shadow:
      inset 4px 4px 8px rgba(200,180,160,0.5),
      inset -3px -3px 6px rgba(255,255,255,0.9);
    background: var(--surface-2);
  }

  .neomorphic-search {
    background: var(--surface);
    border-radius: 24px;
    height: 60px;
    box-shadow:
      inset 6px 6px 14px rgba(200,180,160,0.45),
      inset -6px -6px 14px rgba(255,255,255,0.98),
      inset 1px 1px 1px rgba(255,255,255,0.5);
    transition: box-shadow 0.3s ease;
  }

  .neomorphic-search:focus-within {
    box-shadow:
      inset 6px 6px 14px rgba(200,180,160,0.45),
      inset -6px -6px 14px rgba(255,255,255,0.98),
      0 0 0 2px rgba(201,160,80,0.35),
      0 0 24px rgba(201,160,80,0.15);
  }

  .neo-search-input {
    background: transparent;
    border: none;
    outline: none;
    font-family: 'Crimson Pro', serif;
    font-size: 17px;
    color: var(--text);
    width: 100%;
    height: 100%;
    padding: 0 20px 0 0;
  }

  .neo-search-input::placeholder {
    color: var(--muted);
    font-style: italic;
  }

  .gold-badge {
    background: linear-gradient(135deg, #E5C887, #C9A050);
    border-radius: 50px;
    box-shadow:
      3px 3px 8px rgba(180,140,60,0.4),
      -2px -2px 6px rgba(255,240,200,0.9),
      inset 1px 1px 2px rgba(255,255,255,0.6);
    color: #3D2800;
    font-family: 'Cinzel', serif;
    font-size: 9px;
    letter-spacing: 0.12em;
    font-weight: 600;
    padding: 5px 12px;
    text-transform: uppercase;
  }

  .progress-fill {
    background: linear-gradient(90deg, #74271E, #C9A050);
    border-radius: 50px;
    box-shadow: 0 0 10px rgba(201,160,80,0.4), 0 0 4px rgba(116,39,30,0.3);
    height: 100%;
    position: relative;
  }

  .progress-fill::after {
    content: '';
    position: absolute;
    top: 2px;
    left: 6px;
    right: 6px;
    height: 3px;
    background: rgba(255,255,255,0.25);
    border-radius: 50px;
  }

  .neo-continue-btn {
    background: linear-gradient(135deg, #74271E, #9B3A28);
    border-radius: 22px;
    box-shadow:
      6px 6px 16px rgba(116,39,30,0.4),
      -4px -4px 12px rgba(255,255,255,0.8),
      inset 1px 1px 2px rgba(255,180,150,0.2);
    color: #FBF8F2;
    font-family: 'Cinzel', serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.08em;
    border: none;
    cursor: pointer;
    width: 100%;
    height: 54px;
    transition: all 0.25s ease;
    position: relative;
    overflow: hidden;
  }

  .neo-continue-btn::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 40%;
    background: rgba(255,255,255,0.07);
    border-radius: 22px 22px 0 0;
  }

  .neo-continue-btn:hover {
    box-shadow:
      10px 10px 24px rgba(116,39,30,0.5),
      -6px -6px 18px rgba(255,255,255,0.9),
      0 0 24px rgba(201,160,80,0.2),
      inset 1px 1px 2px rgba(255,180,150,0.2);
    transform: translateY(-2px) scale(1.015);
  }

  .neo-continue-btn:active {
    transform: scale(0.99);
    box-shadow:
      inset 4px 4px 10px rgba(0,0,0,0.2),
      inset -2px -2px 6px rgba(255,255,255,0.05);
  }

  .play-btn {
    width: 52px;
    height: 52px;
    border-radius: 50%;
    background: rgba(251,248,242,0.15);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.3);
    box-shadow:
      4px 4px 14px rgba(0,0,0,0.25),
      -2px -2px 8px rgba(255,255,255,0.15),
      inset 1px 1px 2px rgba(255,255,255,0.25);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #E5C887;
    cursor: pointer;
    transition: all 0.3s ease;
  }

  .play-btn:hover {
    background: rgba(201,160,80,0.25);
    box-shadow:
      6px 6px 18px rgba(0,0,0,0.3),
      -3px -3px 10px rgba(255,255,255,0.2),
      0 0 20px rgba(201,160,80,0.3);
    transform: scale(1.08) rotate(5deg);
  }

  .image-inset {
    border-radius: 28px;
    overflow: hidden;
    box-shadow:
      inset 6px 6px 16px rgba(0,0,0,0.35),
      inset -4px -4px 10px rgba(255,255,255,0.05);
    position: relative;
  }

  .image-vignette {
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.5) 100%);
    pointer-events: none;
  }

  .mandala-bg {
    background: 
      radial-gradient(ellipse at 50% 50%, #3D2800 0%, #2A1B0A 70%),
      repeating-conic-gradient(rgba(201,160,80,0.12) 0deg 10deg, transparent 10deg 20deg);
    background-blend-mode: overlay;
  }

  .sanskrit-placeholder {
    background: 
      radial-gradient(circle at 30% 40%, rgba(201,160,80,0.25) 0%, transparent 50%),
      radial-gradient(circle at 70% 60%, rgba(116,39,30,0.3) 0%, transparent 50%),
      linear-gradient(135deg, #2A1B0A 0%, #3D2800 50%, #1A0F05 100%);
    position: relative;
    overflow: hidden;
  }

  .toast-luxury {
    background: var(--surface);
    border-radius: 20px;
    box-shadow:
      12px 12px 28px rgba(180,160,140,0.5),
      -8px -8px 20px rgba(255,255,255,0.95),
      inset 1px 1px 1px rgba(255,255,255,0.9),
      0 0 0 1px rgba(201,160,80,0.2);
    color: var(--text);
    padding: 14px 22px;
    display: flex;
    align-items: center;
    gap: 12px;
    font-family: 'Crimson Pro', serif;
    font-size: 15px;
  }

  .toast-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .section-title {
    font-family: 'Cinzel', serif;
    font-size: 13px;
    letter-spacing: 0.2em;
    color: var(--gold);
    text-transform: uppercase;
    font-weight: 600;
  }

  .empty-state-symbol {
    font-size: 80px;
    opacity: 0.15;
    color: var(--gold);
    font-family: serif;
    line-height: 1;
  }

  .divider-gold {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(201,160,80,0.4), transparent);
    margin: 12px 0;
  }

  .loading-shimmer {
    background: linear-gradient(
      90deg,
      var(--surface-2) 0%,
      var(--surface) 50%,
      var(--surface-2) 100%
    );
    background-size: 200% 100%;
    animation: shimmer 1.8s infinite;
    border-radius: 36px;
  }

  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }

  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

const SanskritPlaceholder = ({ title }) => (
  <div className="sanskrit-placeholder w-full h-full flex items-center justify-center">
    <svg
      className="absolute inset-0 w-full h-full opacity-20"
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id="ringGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#C9A050" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#C9A050" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="110" r="90" fill="none" stroke="#C9A050" strokeWidth="0.5" />
      <circle cx="200" cy="110" r="70" fill="none" stroke="#C9A050" strokeWidth="0.5" />
      <circle cx="200" cy="110" r="50" fill="none" stroke="#E5C887" strokeWidth="0.8" />
      <circle cx="200" cy="110" r="30" fill="none" stroke="#C9A050" strokeWidth="0.5" />
      {[0,45,90,135,180,225,270,315].map((deg, i) => (
        <line
          key={i}
          x1="200" y1="110"
          x2={200 + 90 * Math.cos(deg * Math.PI / 180)}
          y2={110 + 90 * Math.sin(deg * Math.PI / 180)}
          stroke="#C9A050" strokeWidth="0.4" opacity="0.6"
        />
      ))}
      {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => (
        <circle
          key={i}
          cx={200 + 70 * Math.cos(deg * Math.PI / 180)}
          cy={110 + 70 * Math.sin(deg * Math.PI / 180)}
          r="3" fill="#C9A050" opacity="0.5"
        />
      ))}
      <text x="200" y="118" textAnchor="middle" fill="#C9A050" fontSize="22" opacity="0.6" fontFamily="serif">ॐ</text>
    </svg>
    {/* Title overlay */}
    <div className="relative z-10 text-center px-6">
      <p className="text-[#E5C887] font-serif text-sm leading-relaxed opacity-90">{title}</p>
    </div>
  </div>
);

const LoadingSkeleton = () => (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
    {[1, 2, 3, 4, 5, 6].map((i) => (
      <div key={i} className="loading-shimmer" style={{ height: 480 }} />
    ))}
  </div>
);

const EmptyState = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center py-24 px-8"
  >
    <div className="neomorphic-card p-16 text-center max-w-md">
      <div className="empty-state-symbol mb-6">ॐ</div>
      <svg className="mx-auto mb-8 opacity-30" width="120" height="120" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="55" fill="none" stroke="#C9A050" strokeWidth="0.8" />
        <circle cx="60" cy="60" r="40" fill="none" stroke="#C9A050" strokeWidth="0.8" />
        <circle cx="60" cy="60" r="25" fill="none" stroke="#E5C887" strokeWidth="1" />
        {[0,45,90,135,180,225,270,315].map((deg, i) => (
          <line key={i} x1="60" y1="60"
            x2={60 + 55 * Math.cos(deg * Math.PI / 180)}
            y2={60 + 55 * Math.sin(deg * Math.PI / 180)}
            stroke="#C9A050" strokeWidth="0.4" />
        ))}
      </svg>
      <p className="section-title mb-4">Vidyā Prakaṣa</p>
      <h3 className="font-serif text-2xl text-[#2A211D] mb-3" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
        No Courses Found
      </h3>
      <p className="text-[#75675F] text-base leading-relaxed" style={{ fontFamily: 'Crimson Pro, serif' }}>
        The sacred path of learning awaits.<br />
        Refine your search to discover wisdom.
      </p>
    </div>
  </motion.div>
);

const Courses = () => {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const filters = ["ALL", "ACTIVE", "COMPLETED", "DROPPED"];

  const filteredCourses = useMemo(() => {
    const term = search.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesFilter =
        activeFilter === "ALL" || course.status === activeFilter;
      const matchesSearch =
        !term ||
        course.title.toLowerCase().includes(term) ||
        course.instructor.toLowerCase().includes(term);
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, courses, search]);

  const formatDate = (value) => {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        setLoading(true);

        const response = await getMyEnrollments();
        const payload = response?.data ?? response;
        const list = Array.isArray(payload) ? payload : payload?.data || [];

        const mapped = await Promise.all(
          list.map(async (en) => {
            const c = en.course || en;

            let progress = 0;

            try {
              const res = await getCourseProgress(c._id);
              progress = res?.data?.progress || 0;
            } catch (err) {
              console.log("progress fetch failed");
            }

            return {
              id: c._id,
              title: c.title,
              category: c.category || "General",
              instructor: c.instructor?.name || "Faculty",
              duration: c.duration || "",
              mode: c.mode || "",
              progress,
              imageUrl: c.image?.url || "",
              raw: en,
            };
          }),
        );

        setCourses(mapped);
      } catch (err) {
        console.error("Failed to load enrollments:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchEnrollments();
  }, []);

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      const matchesCat = activeFilter === "All" || c.category === activeFilter;
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        c.title.toLowerCase().includes(q) ||
        (c.instructor || "").toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [courses, activeFilter, search]);

  const goToCourse = (course) => {
    console.log(course);
    const id =
      course.id ||
      course.raw?.course?._id ||
      course.raw?.courseId ||
      "panini-01";
    setNotification({ type: "info", message: "Opening course…" });
    setTimeout(() => setNotification(null), 1500);
    navigate(`/coursedetail/${id}`, { state: { course } });
  };

  const filterLabel = (f) =>
    f === "ALL" ? "All" : f.charAt(0) + f.slice(1).toLowerCase();

  return (
    <>
      <style>{STYLES}</style>
      <div className="neo-page">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">

          <AnimatePresence>
            {notification && (
              <motion.div
                initial={{ opacity: 0, y: -16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
                className="fixed top-5 right-5 z-50"
              >
                <div className="toast-luxury">
                  <div
                    className="toast-dot"
                    style={{
                      background:
                        notification.type === "success"
                          ? "#C9A050"
                          : notification.type === "warning"
                          ? "#E5A020"
                          : "#74271E",
                      boxShadow: `0 0 8px currentColor`,
                    }}
                  />
                  <span style={{ color: "var(--text)" }}>{notification.message}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center pb-2"
          >
            <h1
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "clamp(28px, 4vw, 42px)",
                fontWeight: 700,
                color: "var(--text)",
                letterSpacing: "0.02em",
                lineHeight: 1.2,
              }}
            >
              Your Course Library
            </h1>
            <div className="divider-gold mt-4 max-w-xs mx-auto" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6"
          >
            <div className="relative w-full md:w-[420px] min-w-0">
              <div className="neomorphic-search flex items-center px-5 gap-3">
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 12,
                    background: "var(--surface-2)",
                    boxShadow:
                      "inset 3px 3px 7px rgba(200,180,160,0.5), inset -2px -2px 5px rgba(255,255,255,0.9)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Search size={15} color="var(--gold)" />
                </div>
                <input
                  type="text"
                  placeholder="Search courses, instructors…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="neo-search-input"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 overflow-x-auto pb-1 no-scrollbar">
              {filters.map((status) => (
                <motion.button
                  key={status}
                  onClick={() => setActiveFilter(status)}
                  whileHover={{ scale: 1.03, y: -1 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  style={{
                    padding: "10px 22px",
                    border: "none",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                    fontFamily: "Cinzel, serif",
                    fontSize: "11px",
                    letterSpacing: "0.1em",
                    fontWeight: 600,
                    color: activeFilter === status ? "#FBF8F2" : "var(--muted)",
                    transition: "color 0.2s",
                  }}
                  className={
                    activeFilter === status
                      ? "neomorphic-pill-active"
                      : "neomorphic-pill"
                  }
                >
                  {filterLabel(status)}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {loading ? (
            <LoadingSkeleton />
          ) : filteredCourses.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredCourses.map((course, index) => (
                <motion.div
                  key={course.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: index * 0.06, ease: "easeOut" }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="neomorphic-card flex flex-col group cursor-pointer"
                  style={{ overflow: "hidden" }}
                >
                  <div
                    className="image-inset mx-4 mt-4"
                    style={{ height: 186, flexShrink: 0 }}
                  >
                    {course.imageUrl ? (
                      <>
                        <img
                          src={course.imageUrl}
                          alt={course.title}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            display: "block",
                          }}
                        />
                        <div className="image-vignette" />
                      </>
                    ) : (
                      <SanskritPlaceholder title={course.title} />
                    )}

                    <motion.button
                      onClick={() => goToCourse(course)}
                      initial={{ opacity: 0 }}
                      whileHover={{ scale: 1.08, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className="play-btn"
                      style={{
                        position: "absolute",
                        bottom: 14,
                        right: 14,
                      }}
                    >
                      <PlayCircle size={22} />
                    </motion.button>

                    <style>{`
                      .group:hover .play-btn { opacity: 1 !important; }
                      .play-btn { opacity: 0; }
                    `}</style>
                  </div>

                  <div className="p-5 flex-1 flex flex-col">

                    <div className="flex items-center justify-between mb-3">
                      <span className="gold-badge">{course.category}</span>
                      {course.status && (
                        <span
                          style={{
                            fontFamily: "Cinzel, serif",
                            fontSize: "9px",
                            letterSpacing: "0.12em",
                            color: "var(--muted)",
                            textTransform: "uppercase",
                          }}
                        >
                          {course.status.charAt(0) + course.status.slice(1).toLowerCase()}
                        </span>
                      )}
                    </div>

                    <h3
                      style={{
                        fontFamily: "Cormorant Garamond, serif",
                        fontSize: "21px",
                        fontWeight: 700,
                        color: "var(--text)",
                        lineHeight: 1.3,
                        marginBottom: 4,
                      }}
                    >
                      {course.title}
                    </h3>

                    <div className="divider-gold" />
                    <p
                      style={{
                        fontFamily: "Crimson Pro, serif",
                        fontSize: "13px",
                        color: "var(--muted)",
                        fontStyle: "italic",
                        marginBottom: 14,
                      }}
                    >
                      By {course.instructor}
                    </p>

                    <div className="neomorphic-inset p-4 mb-5">
                      <div className="flex flex-col gap-2.5">
                        <div className="flex items-center gap-2.5">
                          <Clock size={13} color="var(--gold)" />
                          <span
                            style={{
                              fontFamily: "Crimson Pro, serif",
                              fontSize: "13px",
                              color: "var(--muted)",
                            }}
                          >
                            {course.duration || "Duration TBA"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          <Monitor size={13} color="var(--gold)" />
                          <span
                            style={{
                              fontFamily: "Crimson Pro, serif",
                              fontSize: "13px",
                              color: "var(--muted)",
                            }}
                          >
                            {course.mode || "Mode TBA"}
                          </span>
                        </div>
                        <div
                          style={{
                            fontFamily: "Cinzel, serif",
                            fontSize: "10px",
                            color: "var(--gold)",
                            letterSpacing: "0.08em",
                            opacity: 0.8,
                          }}
                        >
                          {formatDate(course.startDate)} — {formatDate(course.endDate)}
                        </div>
                      </div>
                    </div>

                    <div className="mt-auto">
                      <div className="flex justify-between items-center mb-2">
                        <span
                          style={{
                            fontFamily: "Cinzel, serif",
                            fontSize: "10px",
                            letterSpacing: "0.1em",
                            color: "var(--muted)",
                            textTransform: "uppercase",
                          }}
                        >
                          Progress
                        </span>
                        <span
                          style={{
                            fontFamily: "Cormorant Garamond, serif",
                            fontSize: "15px",
                            fontWeight: 700,
                            color: "var(--gold)",
                          }}
                        >
                          {course.progress}%
                        </span>
                      </div>
                      <div
                        className="neomorphic-progress w-full overflow-hidden"
                        style={{ height: 10 }}
                      >
                        <motion.div
                          className="progress-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${course.progress}%` }}
                          transition={{ duration: 1.1, ease: "easeOut", delay: index * 0.05 }}
                        />
                      </div>

                      <motion.button
                        onClick={() => goToCourse(course)}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 350, damping: 22 }}
                        className="neo-continue-btn mt-4"
                      >
                        {course.progress > 0 ? "Continue Learning" : "Begin Journey"}
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Courses;