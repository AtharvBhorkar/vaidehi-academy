import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getProfileRecentEnrollments, getProfileStats } from "../../lib/api";
import { useAuth } from "../../context/useAuthHook";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap');

  :root {
    --bg-base: #F4EEE4;
    --bg-primary: #F8F3EA;
    --bg-secondary: #F1E8DA;
    --bg-tertiary: #EDE2D0;
    --hero: #74271E;
    --hero-dark: #5A1E17;
    --hero-secondary: #9B3A28;
    --gold: #C9A050;
    --gold-light: #E5C887;
    --gold-dark: #A07830;
    --text-primary: #2A211D;
    --text-secondary: #75675F;
    --text-muted: #A49890;

    --shadow-neu-out:
      14px 14px 30px rgba(180,155,130,0.38),
      -10px -10px 24px rgba(255,250,243,0.92);
    --shadow-neu-card:
      20px 20px 40px rgba(180,155,130,0.32),
      -14px -14px 30px rgba(255,252,245,0.95),
      inset 1px 1px 1px rgba(255,255,255,0.85);
    --shadow-neu-inset:
      inset 6px 6px 14px rgba(180,155,130,0.30),
      inset -4px -4px 10px rgba(255,252,245,0.90);
    --shadow-neu-hero:
      24px 24px 50px rgba(60,20,15,0.38),
      -8px -8px 20px rgba(140,60,40,0.15),
      inset 1px 1px 2px rgba(255,255,255,0.12),
      inset -1px -1px 2px rgba(0,0,0,0.20);
    --shadow-neu-button:
      8px 8px 18px rgba(180,155,130,0.40),
      -5px -5px 12px rgba(255,252,245,0.90),
      inset 1px 1px 1px rgba(255,255,255,0.60);
    --shadow-neu-pill:
      4px 4px 10px rgba(180,155,130,0.30),
      -3px -3px 7px rgba(255,252,245,0.90),
      inset 1px 1px 1px rgba(255,255,255,0.70);
    --shadow-neu-circle:
      6px 6px 14px rgba(180,155,130,0.35),
      -4px -4px 10px rgba(255,252,245,0.92);
    --shadow-neu-gold-btn:
      10px 10px 22px rgba(60,20,15,0.50),
      -4px -4px 10px rgba(180,80,50,0.20),
      inset 1px 1px 1px rgba(255,200,120,0.25);
  }

  .neu-dashboard {
    background: transparent;
    min-height: 100vh;
    padding: 1.5rem;
    font-family: 'Jost', sans-serif;
    position: relative;
  }
  /* ── Reusable classes ── */
  .neu-card {
    background: var(--bg-primary);
    border-radius: 40px;
    box-shadow: var(--shadow-neu-card);
    border: 1px solid rgba(255,252,245,0.8);
    position: relative;
    overflow: hidden;
    transition: box-shadow 0.4s ease, transform 0.4s ease;
  }
  .neu-card:hover {
    box-shadow:
      22px 22px 45px rgba(180,155,130,0.35),
      -16px -16px 35px rgba(255,252,245,0.97),
      inset 1px 1px 1px rgba(255,255,255,0.90);
  }

  .neu-inset {
    background: var(--bg-secondary);
    border-radius: 28px;
    box-shadow: var(--shadow-neu-inset);
    border: 1px solid rgba(200,175,145,0.20);
  }

  .neu-pill {
    background: var(--bg-primary);
    border-radius: 999px;
    box-shadow: var(--shadow-neu-pill);
    border: 1px solid rgba(255,252,245,0.80);
  }

  .neu-circle {
    background: var(--bg-primary);
    border-radius: 50%;
    box-shadow: var(--shadow-neu-circle);
  }

  .neu-gold-pill {
    background: linear-gradient(135deg, #C9A050, #E5C887, #A07830);
    border-radius: 999px;
    box-shadow:
      6px 6px 14px rgba(100,60,10,0.35),
      -3px -3px 8px rgba(255,230,160,0.40),
      inset 1px 1px 1px rgba(255,240,180,0.50);
  }

  .neu-button-primary {
    background: linear-gradient(145deg, #8B2E22, #74271E, #5A1E17);
    border-radius: 24px;
    height: 64px;
    box-shadow: var(--shadow-neu-gold-btn);
    border: 1px solid rgba(180,70,50,0.30);
    color: #F7E8C8;
    font-family: 'Jost', sans-serif;
    font-weight: 600;
    font-size: 14px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    cursor: pointer;
    transition: all 0.3s ease;
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  .neu-button-primary:hover:not(:disabled) {
    box-shadow:
      14px 14px 28px rgba(60,20,15,0.55),
      -4px -4px 10px rgba(180,80,50,0.25),
      inset 1px 1px 2px rgba(255,200,120,0.30);
    transform: translateY(-2px) scale(1.01);
  }
  .neu-button-primary:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .neu-nav-btn {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--bg-primary);
    box-shadow: var(--shadow-neu-circle);
    border: none;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-secondary);
    cursor: pointer;
    transition: all 0.25s ease;
  }
  .neu-nav-btn:hover {
    box-shadow:
      8px 8px 16px rgba(180,155,130,0.40),
      -5px -5px 12px rgba(255,252,245,0.95);
    color: var(--gold);
    transform: scale(1.05);
  }

  .neu-day-selected {
    background: linear-gradient(135deg, #C9A050, #E5C887);
    border-radius: 50%;
    box-shadow:
      5px 5px 12px rgba(100,60,10,0.40),
      -3px -3px 8px rgba(255,220,130,0.35),
      inset 1px 1px 1px rgba(255,240,170,0.50);
    color: #2A1800;
    font-weight: 600;
  }

  .neu-day-today {
    border-radius: 50%;
    box-shadow: var(--shadow-neu-inset);
    background: var(--bg-secondary);
    color: var(--gold-dark);
    font-weight: 600;
  }

  .neu-progress-track {
    background: var(--bg-secondary);
    border-radius: 999px;
    box-shadow: var(--shadow-neu-inset);
    overflow: hidden;
    height: 8px;
  }

  .neu-stat-row {
    border-radius: 20px;
    padding: 14px 16px;
    transition: all 0.3s ease;
    cursor: default;
  }
  .neu-stat-row:hover {
    background: var(--bg-secondary);
    box-shadow: var(--shadow-neu-inset);
  }

  .serif { font-family: 'Cormorant Garamond', serif; }
  .text-primary { color: var(--text-primary); }
  .text-secondary { color: var(--text-secondary); }
  .text-muted { color: var(--text-muted); }
  .text-gold { color: var(--gold); }
  .text-hero { color: var(--hero); }
`;

const Dashboard = () => {
  const { user } = useAuth();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(new Date().getDate());
  const [stats, setStats] = useState({ total: 0, active: 0, completed: 0, avgProgress: 0 });
  const [recentEnrollments, setRecentEnrollments] = useState([]);
  const [loadingStats, setLoadingStats] = useState(true);
  const [hindi, setHindi] = useState("");
  const [sanskrit, setSanskrit] = useState("");

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  const monthName = currentDate.toLocaleString("default", { month: "long" });
  const year = currentDate.getFullYear();

  const handlePrevMonth = () =>
    setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)));
  const handleNextMonth = () =>
    setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)));

  useEffect(() => {
    let active = true;
    const loadDashboard = async () => {
      try {
        const [statsRes, recentRes] = await Promise.all([
          getProfileStats(),
          getProfileRecentEnrollments(),
        ]);
        const statsData = statsRes?.data || statsRes || {};
        const recentData = recentRes?.data || recentRes || [];
        if (!active) return;
        setStats({
          total: statsData.total || 0,
          active: statsData.active || 0,
          completed: statsData.completed || 0,
          avgProgress: statsData.avgProgress || 0,
        });
        setRecentEnrollments(Array.isArray(recentData) ? recentData : []);
      } catch (error) {
        console.error("Failed to load student dashboard:", error);
      } finally {
        if (active) setLoadingStats(false);
      }
    };
    loadDashboard();
    return () => { active = false; };
  }, []);

  const displayName = useMemo(() => {
    if (user?.name) return user.name;
    const first = user?.firstName || "";
    const last = user?.lastName || "";
    const combined = [first, last].filter(Boolean).join(" ").trim();
    return combined || "Student";
  }, [user]);

  const transliterate = async (text) => {
    if (!text) return "";
    try {
      const res = await fetch(
        `https://inputtools.google.com/request?text=${encodeURIComponent(text)}&itc=hi-t-i0-und&num=5`
      );
      const data = await res.json();
      if (data[0] === "SUCCESS") return data[1][0][1][0];
      return text;
    } catch (err) {
      console.error(err);
      return text;
    }
  };

  useEffect(() => {
    if (!displayName) { setHindi(""); setSanskrit(""); return; }
    transliterate(displayName).then((res) => { setHindi(res); setSanskrit(res); });
  }, [displayName]);

  const summaryStats = useMemo(() => {
    const { total = 0, active = 0, completed = 0, avgProgress = 0 } = stats;
    return [
      {
        label: "Active Courses",
        val: String(active).padStart(2, "0"),
        total: String(total || active || 0).padStart(2, "0"),
        percent: total ? Math.round((active / total) * 100) : 0,
        color: "#74271E",
      },
      {
        label: "Completed Courses",
        val: String(completed).padStart(2, "0"),
        total: String(total || completed || 0).padStart(2, "0"),
        percent: total ? Math.round((completed / total) * 100) : 0,
        color: "#C9A050",
      },
      {
        label: "Avg Progress",
        val: `${avgProgress}%`,
        total: "100",
        percent: avgProgress,
        color: "#9B3A28",
      },
    ];
  }, [stats]);

  const featuredEnrollment = recentEnrollments[0];
  const featuredCourse = featuredEnrollment?.course || {};
  const featuredTitle = featuredCourse.title || "No active course yet";
  const featuredProgress = typeof featuredEnrollment?.progress === "number" ? featuredEnrollment.progress : 0;
  const featuredImage = featuredCourse.image?.url || "";

  const formatShortDate = (value) => {
    if (!value) return "—";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: (i) => ({
      opacity: 1, y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: i * 0.07 }
    }),
  };

  const hoverLift = { whileHover: { y: -6, scale: 1.01, transition: { type: "spring", stiffness: 240, damping: 22 } } };

  return (
    <>
      <style>{css}</style>
      <div className="neu-dashboard">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(12, 1fr)",
            gap: "1.5rem",
            position: "relative",
            zIndex: 1,
          }}
        >

          <motion.div
            custom={0} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
            {...hoverLift}
            style={{ gridColumn: "span 8" }}
          >
            <div
              style={{
                background: "linear-gradient(145deg, #8B2E22 0%, #74271E 45%, #5A1E17 100%)",
                borderRadius: "40px",
                padding: "3.5rem",
                position: "relative",
                overflow: "hidden",
                boxShadow: "var(--shadow-neu-hero)",
                border: "1px solid rgba(180,70,50,0.25)",
                minHeight: "300px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "1px",
                background: "linear-gradient(90deg, transparent, rgba(255,220,150,0.35), transparent)",
              }} />

              {/* Radial gold glow */}
              <div style={{
                position: "absolute", top: "-60px", right: "-60px",
                width: "420px", height: "420px",
                background: "radial-gradient(circle, rgba(201,160,80,0.18) 0%, transparent 65%)",
                pointerEvents: "none",
              }} />

              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0, height: "80px",
                background: "linear-gradient(to top, rgba(0,0,0,0.25), transparent)",
                pointerEvents: "none",
              }} />

              <div style={{
                position: "absolute", right: "-40px", top: "-40px",
                width: "420px", height: "420px", opacity: 0.30, pointerEvents: "none",
              }}>
                <svg viewBox="0 0 200 200" style={{ width: "100%", height: "100%", color: "#c9a050", animation: "spin 80s linear infinite" }}>
                  <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
                  <circle cx="100" cy="100" r="95" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="3 3" />
                  <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeWidth="0.2" />
                  <circle cx="100" cy="100" r="55" fill="none" stroke="currentColor" strokeWidth="0.3" strokeDasharray="1 5" />
                  <defs>
                    <path id="petal2" d="M100,18 C112,50 112,82 100,100 C88,82 88,50 100,18" fill="none" stroke="currentColor" strokeWidth="0.55" />
                  </defs>
                  {[...Array(12)].map((_, i) => (
                    <use key={`p1-${i}`} href="#petal2" transform={`rotate(${i * 30} 100 100)`} />
                  ))}
                  {[...Array(24)].map((_, i) => (
                    <use key={`p2-${i}`} href="#petal2" transform={`rotate(${i * 15} 100 100) scale(0.6)`} style={{ transformOrigin: "100px 100px", opacity: 0.5 }} />
                  ))}
                  <circle cx="100" cy="100" r="2.5" fill="currentColor" />
                  <circle cx="100" cy="100" r="5" fill="none" stroke="currentColor" strokeWidth="0.4" />
                </svg>
                <div style={{
                  position: "absolute", inset: 0,
                  background: "radial-gradient(circle at center, transparent 40%, #74271E 75%)",
                  borderRadius: "50%",
                }} />
              </div>

              <div style={{ position: "relative", zIndex: 10 }}>
                <div style={{
                  display: "inline-flex", alignItems: "center", gap: "8px",
                  padding: "6px 16px", borderRadius: "999px", marginBottom: "20px",
                  background: "rgba(255,255,255,0.06)",
                  boxShadow: "inset 2px 2px 5px rgba(0,0,0,0.25), inset -1px -1px 3px rgba(255,200,100,0.12), 0 1px 1px rgba(255,220,150,0.10)",
                  border: "1px solid rgba(201,160,80,0.25)",
                  backdropFilter: "blur(4px)",
                }}>
                  <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#C9A050", animation: "pulse 2s infinite", boxShadow: "0 0 6px rgba(201,160,80,0.6)" }} />
                  <span style={{ fontSize: "10px", fontWeight: 700, color: "#E5C887", letterSpacing: "0.28em", textTransform: "uppercase", fontFamily: "'Jost', sans-serif" }}>
                    Svāgatam | स्वागतम्
                  </span>
                </div>

                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem, 3vw, 2.8rem)", color: "#F7EDD8", lineHeight: 1.25, margin: "0 0 8px", fontWeight: 500 }}>
                  Welcome back,
                </h2>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.5vw, 3.2rem)", lineHeight: 1.2, margin: "0 0 20px", fontWeight: 700, background: "linear-gradient(135deg, #FFFFFF 30%, #E5C887 70%, #C9A050 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  {displayName} {sanskrit ? `/ ${sanskrit}` : ""}
                </h2>

                <p style={{ fontSize: "12px", color: "rgba(245,235,210,0.55)", letterSpacing: "0.05em", fontFamily: "'Jost', sans-serif", fontWeight: 400 }}>
                  Enrolled in{" "}
                  <span style={{ color: "#F7EDD8", fontWeight: 600 }}>{stats.total}</span>{" "}
                  courses · Your journey continues
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            custom={1} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
            {...hoverLift}
            style={{ gridColumn: "span 4" }}
            className="neu-card"
          >
            <div style={{ padding: "2rem" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "4px" }}>
                <div>
                  <h3 className="serif" style={{ fontSize: "20px", fontWeight: 600, color: "var(--text-primary)", margin: 0, letterSpacing: "-0.01em" }}>Calendar</h3>
                  <p style={{ fontSize: "11px", color: "var(--gold)", fontWeight: 500, fontStyle: "italic", margin: "2px 0 0", fontFamily: "'Cormorant Garamond', serif" }}>Kāla Darpaṇa</p>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button className="neu-nav-btn" onClick={handlePrevMonth} aria-label="Previous month">
                    <ChevronLeft size={14} />
                  </button>
                  <button className="neu-nav-btn" onClick={handleNextMonth} aria-label="Next month">
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              <div style={{ marginBottom: "16px" }}>
                <span className="neu-pill" style={{ display: "inline-block", padding: "4px 14px", fontSize: "11px", fontWeight: 600, color: "var(--text-secondary)", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                  {monthName} {year}
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", textAlign: "center", marginBottom: "8px" }}>
                {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                  <div key={d} style={{ fontSize: "9px", fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase", padding: "2px 0" }}>{d}</div>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "2px" }}>
                {[...Array(firstDayOfMonth)].map((_, i) => <div key={`e-${i}`} />)}
                {[...Array(daysInMonth(year, currentDate.getMonth()))].map((_, i) => {
                  const day = i + 1;
                  const isSelected = day === selectedDay && currentDate.getMonth() === new Date().getMonth();
                  const isToday = day === new Date().getDate() && currentDate.getMonth() === new Date().getMonth();

                  return (
                    <motion.div
                      key={day}
                      onClick={() => setSelectedDay(day)}
                      whileHover={{ scale: 1.12 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 350, damping: 20 }}
                      className={isSelected ? "neu-day-selected" : isToday ? "neu-day-today" : ""}
                      style={{
                        height: "32px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "11px",
                        fontWeight: isSelected || isToday ? 600 : 400,
                        color: isSelected ? "#2A1800" : isToday ? "var(--gold-dark)" : "var(--text-secondary)",
                        cursor: "pointer",
                        borderRadius: "50%",
                        transition: "background 0.2s ease",
                      }}
                    >
                      {day}
                    </motion.div>
                  );
                })}
              </div>

              <div style={{ marginTop: "16px" }}>
                <div className="neu-inset" style={{ padding: "10px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                  <div style={{ width: "3px", height: "28px", background: "linear-gradient(180deg, #74271E, #C9A050)", borderRadius: "4px", flexShrink: 0 }} />
                  <span style={{ fontSize: "10px", fontWeight: 600, color: "var(--hero)", flex: 1, letterSpacing: "0.02em" }}>
                    Next Session: Oct 25, 4:00 PM
                  </span>
                  <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#74271E", animation: "pulse 2s infinite", boxShadow: "0 0 6px rgba(116,39,30,0.5)", flexShrink: 0 }} />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            custom={2} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
            {...hoverLift}
            style={{ gridColumn: "span 4" }}
            className="neu-card"
          >
            <div style={{ padding: "2.5rem", height: "100%", display: "flex", flexDirection: "column" }}>
              <div style={{ marginBottom: "2rem" }}>
                <h3 className="serif" style={{ fontSize: "20px", fontWeight: 600, color: "var(--text-primary)", margin: "0 0 4px", letterSpacing: "-0.01em" }}>
                  Progress Summary
                </h3>
                <p style={{ fontSize: "12px", color: "var(--gold)", fontWeight: 400, fontStyle: "italic", margin: 0, fontFamily: "'Cormorant Garamond', serif" }}>
                  Abhyāsa • अभ्यास
                </p>
              </div>

              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px", justifyContent: "center" }}>
                {summaryStats.map((stat, idx) => (
                  <motion.div
                    key={idx}
                    className="neu-stat-row"
                    whileHover={{ scale: 1.015 }}
                    transition={{ type: "spring", stiffness: 280, damping: 24 }}
                    style={{ display: "flex", alignItems: "center", gap: "16px" }}
                  >
                    <div className="neu-circle" style={{ width: "64px", height: "64px", flexShrink: 0, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div style={{
                        position: "absolute", inset: "6px", borderRadius: "50%",
                        boxShadow: "inset 4px 4px 8px rgba(180,155,130,0.30), inset -3px -3px 6px rgba(255,252,245,0.85)",
                        background: "var(--bg-secondary)",
                      }} />
                      <svg style={{ position: "absolute", width: "64px", height: "64px", transform: "rotate(-90deg)" }}>
                        <circle cx="32" cy="32" r="26" fill="none" stroke="var(--bg-tertiary)" strokeWidth="4" />
                        <motion.circle
                          cx="32" cy="32" r="26"
                          fill="none"
                          stroke={stat.color}
                          strokeWidth="4"
                          strokeDasharray={163.4}
                          initial={{ strokeDashoffset: 163.4 }}
                          whileInView={{ strokeDashoffset: 163.4 - (163.4 * stat.percent) / 100 }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: "easeOut", delay: idx * 0.15 }}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span style={{ position: "relative", zIndex: 2, fontSize: "10px", fontWeight: 700, color: stat.color, letterSpacing: "-0.02em" }}>
                        {stat.percent}%
                      </span>
                    </div>

                    {/* Text */}
                    <div style={{ flex: 1 }}>
                      <p style={{ fontSize: "11px", fontWeight: 600, color: "var(--text-muted)", margin: "0 0 4px", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                        {stat.label}
                      </p>
                      <div style={{ display: "flex", alignItems: "baseline", gap: "6px" }}>
                        <span className="serif" style={{ fontSize: "28px", fontWeight: 700, color: "var(--text-primary)", lineHeight: 1, letterSpacing: "-0.02em" }}>
                          {stat.val}
                        </span>
                        <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 400 }}>
                          / {stat.total}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div style={{ marginTop: "1.5rem" }}>
                <p style={{ fontSize: "10px", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "6px", margin: 0 }}>
                  <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "var(--gold)", flexShrink: 0, animation: "pulse 2s infinite", display: "inline-block" }} />
                  {loadingStats ? "Updating progress insights…" : `Active: ${stats.active} · Avg: ${stats.avgProgress}%`}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            custom={3} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
            {...hoverLift}
            style={{ gridColumn: "span 4" }}
            className="neu-card"
          >
            <div style={{ padding: "2.5rem", height: "100%", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "2rem" }}>
                <div>
                  <h3 className="serif" style={{ fontSize: "20px", fontWeight: 600, color: "var(--text-primary)", margin: "0 0 4px", letterSpacing: "-0.01em" }}>
                    Continue Learning
                  </h3>
                  <p style={{ fontSize: "12px", color: "var(--gold)", fontWeight: 400, fontStyle: "italic", margin: 0, fontFamily: "'Cormorant Garamond', serif" }}>
                    Anuvartatām • अनुवर्तताम्
                  </p>
                </div>
                <button
                  onClick={() => (window.location.href = "/student/courses")}
                  className="neu-pill"
                  style={{ padding: "6px 14px", fontSize: "10px", fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.1em", textTransform: "uppercase", border: "none", cursor: "pointer", background: "var(--bg-primary)", transition: "all 0.25s ease" }}
                  onMouseEnter={e => e.currentTarget.style.color = "var(--hero)"}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}
                >
                  View All →
                </button>
              </div>

              <div
                className="neu-inset"
                style={{ position: "relative", height: "168px", marginBottom: "1.5rem", overflow: "hidden", borderRadius: "28px", cursor: "pointer" }}
              >
                <div
                  style={{
                    position: "absolute", inset: 0,
                    background: featuredImage ? `url(${featuredImage}) center/cover` : "linear-gradient(145deg, #2A1B0A, #1A1008)",
                  }}
                />
                <div style={{
                  position: "absolute", inset: 0,
                  background: "linear-gradient(145deg, rgba(0,0,0,0.5), rgba(116,39,30,0.45))",
                }} />
                {!featuredImage && (
                  <div style={{
                    position: "absolute", inset: 0, opacity: 0.08,
                    backgroundImage: "radial-gradient(#C9A050 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }} />
                )}
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
                  <div style={{
                    background: "rgba(248,243,234,0.88)",
                    borderRadius: "18px",
                    padding: "10px 20px",
                    boxShadow: "inset 3px 3px 8px rgba(180,155,130,0.25), inset -2px -2px 5px rgba(255,252,245,0.80), 6px 6px 18px rgba(0,0,0,0.30)",
                    backdropFilter: "blur(4px)",
                    textAlign: "center",
                    maxWidth: "85%",
                  }}>
                    <p className="serif" style={{ fontSize: "15px", fontWeight: 600, color: "var(--hero)", margin: 0, lineHeight: 1.4 }}>
                      {featuredTitle}
                    </p>
                  </div>
                </div>
                <div style={{
                  position: "absolute", inset: 0, borderRadius: "28px",
                  boxShadow: "inset 5px 5px 15px rgba(0,0,0,0.25), inset -3px -3px 8px rgba(255,255,255,0.05)",
                  pointerEvents: "none",
                }} />
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "10px" }}>
                  <p className="serif" style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-primary)", margin: 0, maxWidth: "80%" }}>
                    {featuredTitle}
                  </p>
                  <span style={{ fontSize: "13px", fontWeight: 700, color: "var(--hero)", flexShrink: 0 }}>
                    {featuredProgress}%
                  </span>
                </div>

                <div className="neu-progress-track">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${featuredProgress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    style={{
                      height: "100%",
                      background: "linear-gradient(90deg, #74271E, #C9A050)",
                      borderRadius: "999px",
                      boxShadow: "0 0 8px rgba(201,160,80,0.40)",
                    }}
                  />
                </div>

                <p style={{ fontSize: "10px", color: "var(--text-muted)", marginTop: "10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "4px", height: "4px", borderRadius: "50%", background: "var(--bg-tertiary)", display: "inline-block" }} />
                  Enrolled: {formatShortDate(featuredEnrollment?.createdAt)}
                </p>
              </div>

              <motion.button
                whileHover={featuredEnrollment ? { scale: 1.02, y: -2 } : {}}
                whileTap={featuredEnrollment ? { scale: 0.98 } : {}}
                disabled={!featuredEnrollment}
                className="neu-button-primary"
                style={{ marginTop: "1.5rem" }}
              >
                {featuredEnrollment ? (
                  <>
                    <span>Resume Course</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3l14 9-14 9V3z"/></svg>
                  </>
                ) : "No Active Course"}
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            custom={4} variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
            {...hoverLift}
            style={{ gridColumn: "span 4" }}
            className="neu-card"
          >
            <div style={{
              padding: "2.5rem",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              position: "relative",
            }}>
              {[
                { top: "1.2rem", left: "1.2rem", borderWidth: "1px 0 0 1px", borderRadius: "12px 0 0 0" },
                { top: "1.2rem", right: "1.2rem", borderWidth: "1px 1px 0 0", borderRadius: "0 12px 0 0" },
                { bottom: "1.2rem", left: "1.2rem", borderWidth: "0 0 1px 1px", borderRadius: "0 0 0 12px" },
                { bottom: "1.2rem", right: "1.2rem", borderWidth: "0 1px 1px 0", borderRadius: "0 0 12px 0" },
              ].map((style, i) => (
                <div key={i} style={{
                  position: "absolute",
                  width: "28px",
                  height: "28px",
                  borderStyle: "solid",
                  borderColor: "rgba(201,160,80,0.45)",
                  ...style,
                }} />
              ))}

              <div style={{
                position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
                opacity: 0.03, pointerEvents: "none",
              }}>
                <svg viewBox="0 0 100 100" style={{ width: "200px", height: "200px", fill: "#C9A050" }}>
                  <path d="M50 0C22.4 0 0 22.4 0 50s22.4 50 50 50 50-22.4 50-50S77.6 0 50 0zm0 90C27.9 90 10 72.1 10 50S27.9 10 50 10s40 17.9 40 40-17.9 40-40 40z" />
                </svg>
              </div>

              <div className="neu-gold-pill" style={{ padding: "5px 18px", marginBottom: "1.8rem", display: "inline-block" }}>
                <span style={{ fontSize: "9px", fontWeight: 700, color: "#2A1800", letterSpacing: "0.28em", textTransform: "uppercase", fontFamily: "'Jost', sans-serif" }}>
                  Daily Shloka • दैनिक श्लोक
                </span>
              </div>

              <div className="serif" style={{ fontSize: "22px", fontWeight: 400, color: "var(--text-primary)", lineHeight: "2.2", marginBottom: "1.5rem", textShadow: "1px 1px 2px rgba(180,155,130,0.25)" }}>
                <p style={{ margin: "0" }}>असतो मा सद्गमय ।</p>
                <p style={{ margin: "0" }}>तमसो मा ज्योतिर्गमय ।</p>
                <p style={{ margin: "0" }}>मृत्योर्मा अमृतं गमय ।</p>
              </div>

              <div style={{
                width: "60px", height: "1px",
                background: "linear-gradient(90deg, transparent, rgba(201,160,80,0.50), transparent)",
                marginBottom: "1.2rem",
              }} />

              <p style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 400, lineHeight: "1.8", maxWidth: "260px", margin: "0 0 1.5rem" }}>
                asato mā sadgamaya | tamaso mā jyotirgamaya |<br />
                mṛtyormā amṛtaṃ gamaya |
              </p>

              <div className="neu-inset" style={{ padding: "16px 20px", maxWidth: "100%" }}>
                <p className="serif" style={{ fontSize: "13px", color: "var(--hero)", fontStyle: "italic", lineHeight: "1.7", margin: 0, fontWeight: 500 }}>
                  "Lead me from the unreal to the real, from darkness to light, from death to immortality."
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @media (max-width: 1024px) {
          [style*="span 8"] { grid-column: span 12 !important; }
          [style*="span 4"] { grid-column: span 6 !important; }
        }
        @media (max-width: 640px) {
          [style*="span 8"],
          [style*="span 6"],
          [style*="span 4"] { grid-column: span 12 !important; }
          .neu-dashboard { padding: 1rem; }
        }
      `}</style>
    </>
  );
};

export default Dashboard;