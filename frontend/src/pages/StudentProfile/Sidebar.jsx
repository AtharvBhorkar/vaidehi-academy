import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { api } from "../../lib/api";
import {
  LayoutDashboard,
  BookOpen,
  Award,
  Settings,
  LogOut,
  Trash2,
  AlertTriangle,
  X,
  Menu,
  IndianRupee,
} from "lucide-react";
import logo from "../../assets/logo-bgremove.webp";
import { motion, AnimatePresence, useAnimation } from "framer-motion";
import wheel from "../../assets/wheel.webp";
import { useAuth } from "../../context/useAuthHook";

const Particle = ({ style }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{
      width: Math.random() * 3 + 1,
      height: Math.random() * 3 + 1,
      background: "rgba(201,160,80,0.55)",
      ...style,
    }}
    animate={{
      y: [0, -60, 0],
      opacity: [0, 0.7, 0],
      scale: [0.8, 1.4, 0.8],
    }}
    transition={{
      duration: Math.random() * 6 + 5,
      repeat: Infinity,
      delay: Math.random() * 5,
      ease: "easeInOut",
    }}
  />
);

const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
}));

const ShimmerStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Cormorant+Garamond:wght@400;600&display=swap');

    :root {
      --sidebar-bg: #3d0005;
      --surface: #5E0006;
      --surface-2: #7a0a08;
      --accent: #D53E0F;
      --gold: #C9A050;
      --gold-light: #E5C887;
      --cream: #EED9B9;
      --shadow-dark: rgba(0,0,0,0.65);
      --highlight: rgba(255,255,255,0.055);
    }

    .sidebar-root {
  font-family: 'Cormorant Garamond', serif;
  box-shadow:
    -8px -8px 30px rgba(255,255,255,0.035),
    inset 3px 3px 10px rgba(255,255,255,0.025),
    inset -5px -5px 14px rgba(0,0,0,0.55);
}

    .neo-btn {
      box-shadow:
        6px 6px 14px rgba(0,0,0,0.50),
        -3px -3px 10px rgba(255,255,255,0.038);
      border: 1px solid rgba(255,255,255,0.05);
      transition: all 0.35s cubic-bezier(0.34,1.56,0.64,1);
    }
    .neo-btn:hover {
      box-shadow:
        10px 10px 24px rgba(0,0,0,0.60),
        -4px -4px 12px rgba(255,255,255,0.05);
    }

    .neo-active {
      background: linear-gradient(135deg, #E5C887 0%, #C9A050 55%, #a67c2e 100%);
      box-shadow:
        0 0 28px rgba(201,160,80,0.55),
        inset 0 1px 3px rgba(255,255,255,0.45),
        inset 0 -2px 5px rgba(0,0,0,0.20);
      border: 1px solid rgba(255,255,255,0.15);
    }

    .logo-frame {
      box-shadow:
        0 0 22px rgba(201,160,80,0.45),
        6px 6px 14px rgba(0,0,0,0.55),
        -4px -4px 10px rgba(255,255,255,0.04),
        inset 2px 2px 6px rgba(255,255,255,0.06),
        inset -3px -3px 8px rgba(0,0,0,0.5);
    }

    .gold-separator {
      background: linear-gradient(90deg, transparent, #C9A050, transparent);
      height: 1px;
    }

    .noise-overlay {
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
      opacity: 0.04;
    }

    .vignette-overlay {
      background: radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.70) 100%);
    }

    @keyframes goldShimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    .shimmer-text {
      background: linear-gradient(90deg, #E5C887 20%, #fff6e8 45%, #C9A050 55%, #E5C887 80%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: goldShimmer 8s linear infinite;
    }

    @keyframes breathe {
      0%, 100% { box-shadow: 0 0 18px rgba(201,160,80,0.35); }
      50%       { box-shadow: 0 0 32px rgba(201,160,80,0.65); }
    }
    .orb-pulse {
      animation: breathe 2.4s ease-in-out infinite;
    }

    @keyframes floatLogo {
      0%, 100% { transform: translateY(0px); }
      50%       { transform: translateY(-5px); }
    }
    .float-logo { animation: floatLogo 4s ease-in-out infinite; }

    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  `}</style>
);

const MenuItem = ({ item, isActive, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <NavLink
      to={item.path}
      onClick={onClick}
      className="block"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        className={`relative flex items-center gap-4 px-5 cursor-pointer select-none overflow-hidden ${isActive ? "neo-active" : "neo-btn bg-white/[0.03]"
          }`}
        style={{
          height: 60,
          borderRadius: 18,
          marginBottom: 6,
          color: isActive ? "#5E0006" : "rgba(255,255,255,0.80)",
        }}
        animate={{
          x: hovered && !isActive ? 8 : 0,
          scale: hovered ? 1.018 : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      >
        <AnimatePresence initial={false}>
          {hovered && !isActive && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ x: "-100%", opacity: 0 }}
              animate={{ x: "100%", opacity: 0.07 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55 }}
              style={{
                background: "linear-gradient(90deg, transparent, rgba(201,160,80,0.8), transparent)",
                borderRadius: 18,
              }}
            />
          )}
        </AnimatePresence>

        <motion.span
          animate={hovered && !isActive ? { scale: 1.2 } : { scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          style={{
            color: isActive
              ? "#5E0006"
              : hovered
                ? "#E5C887"
                : "rgba(255,255,255,0.75)",
            filter:
              hovered && !isActive
                ? "drop-shadow(0 0 8px rgba(201,160,80,0.7))"
                : "none",
            flexShrink: 0,
            transition: "color 0.3s, filter 0.3s",
          }}
        >
          {React.cloneElement(item.icon, { size: 22 })}
        </motion.span>

        <span
          style={{
            fontFamily: "'Cinzel', serif",
            fontSize: 13,
            fontWeight: isActive ? 700 : 500,
            letterSpacing: "0.06em",
            flex: 1,
          }}
        >
          {item.label}
        </span>
        {isActive && (
          <motion.div
            className="orb-pulse"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: "radial-gradient(circle, #fff 0%, #C9A050 70%)",
              flexShrink: 0,
              boxShadow: "0 0 14px rgba(201,160,80,0.9)",
            }}
          />
        )}
      </motion.div>
    </NavLink>
  );
};

const Sidebar = () => {
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { logout } = useAuth();

  const menuItems = [
    { path: "overview", label: "Overview", icon: <LayoutDashboard /> },
    { path: "courses", label: "Courses", icon: <BookOpen /> },
    { path: "certificates", label: "Certificates", icon: <Award /> },
    { path: "payments", label: "Payments", icon: <IndianRupee /> },
    { path: "settings", label: "Settings", icon: <Settings /> },
  ];

  const handleLogout = () => setShowLogoutModal(true);

  const confirmLogout = () => {
    logout("/");
  };

  const handleDeleteAccount = async () => {
    try {
      await api.delete("/user/delete");
      localStorage.removeItem("token");
      navigate("/", { replace: true });
      window.location.reload();
    } catch (error) {
      console.error(error);
    }
  };

  const sidebarVariants = {
    hidden: { x: -300, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 120, damping: 18, duration: 0.5 },
    },
    exit: {
      x: -300,
      opacity: 0,
      transition: { duration: 0.25 },
    },
  };

  const SidebarContent = () => (
    <aside
      className="sidebar-root relative flex flex-col"
      style={{
        width: "100%",
        height: "100%",
        background: "var(--sidebar-bg)",
        borderRadius: 32,
        overflow: "hidden",
      }}
    >
      <motion.div
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `url(${wheel})`,
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "cover",
          opacity: 0.12,
        }}
      />

      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: "rgba(62,0,3,0.82)" }}
      />

      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background:
            "linear-gradient(160deg, rgba(120,30,10,0.55) 0%, rgba(94,0,6,0.55) 50%, rgba(30,5,5,0.70) 100%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.4 }}
        className="absolute inset-0 z-[3] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(201,160,80,0.22), transparent 65%)",
        }}
      />

      <div className="noise-overlay absolute inset-0 z-[4] pointer-events-none" />

      <div className="vignette-overlay absolute inset-0 z-[5] pointer-events-none" />

      <div className="absolute inset-0 z-[6] pointer-events-none overflow-hidden">
        {PARTICLES.map((p) => (
          <Particle key={p.id} style={{ left: p.left, top: p.top }} />
        ))}
      </div>

      <div className="px-7 pt-8 pb-5 relative z-10">
        <div className="flex items-center justify-between">
          <div
            className="flex items-center gap-4 cursor-pointer"
            onClick={() => navigate("/")}
          >
            <motion.div
              className="logo-frame float-logo cursor-pointer"
              onClick={() => navigate("/")}
              style={{
                width: 64,
                height: 64,
                borderRadius: 18,
                background:
                  "linear-gradient(135deg, rgba(120,30,10,0.9), rgba(62,0,3,0.95))",
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
              }}
              whileHover={{ scale: 1.08, rotate: 3 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
            >
              <img
                src={logo}
                alt="logo"
                style={{ width: 44, height: 44, objectFit: "contain", filter: "brightness(1.15) contrast(1.05)" }}
              />
            </motion.div>
            <div>
              <div
                className="shimmer-text"
                style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: 17,
                  fontWeight: 900,
                  letterSpacing: "0.15em",
                  lineHeight: 1.1,
                }}
              >
                VAIDEHI
              </div>
              <div
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: 10,
                  letterSpacing: "0.20em",
                  color: "rgba(255,255,255,0.60)",
                  marginTop: 3,
                }}
              >
                SANSKRIT ACADEMY
              </div>
              <div className="gold-separator mt-2 w-full" />
            </div>
          </div>

          <motion.button
            className="lg:hidden p-2 text-white/70 hover:text-white"
            onClick={() => setIsMobileOpen(false)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <X size={20} />
          </motion.button>
        </div>
      </div>

      <div
        className="px-7 mb-2 relative z-10"
        style={{
          fontFamily: "'Cinzel', serif",
          fontSize: 9,
          letterSpacing: "0.22em",
          color: "rgba(201,160,80,0.55)",
          textTransform: "uppercase",
        }}
      >
        Navigation
      </div>

      <nav className="flex-1 px-4 relative z-10 overflow-y-auto no-scrollbar">
        {menuItems.map((item, i) => {
          const isActive = location.pathname.includes(item.path);
          return (
            <motion.div
              key={item.path}
              initial={false}
            >
              <MenuItem
                item={item}
                isActive={isActive}
                onClick={() => setIsMobileOpen(false)}
              />
            </motion.div>
          );
        })}
      </nav>

      <div
        className="relative z-10 px-4 pb-6 pt-4 mt-auto"
        style={{ borderTop: "1px solid rgba(201,160,80,0.12)" }}
      >
        {/* Logout */}
        <motion.button
          onClick={handleLogout}
          className="neo-btn w-full flex items-center gap-4 px-5 rounded-[16px]"
          style={{
            height: 54,
            background: "rgba(255,255,255,0.025)",
            color: "rgba(255,255,255,0.65)",
            fontFamily: "'Cinzel', serif",
            fontSize: 13,
            letterSpacing: "0.06em",
            cursor: "pointer",
          }}
          whileHover={{
            x: 4,
            color: "#E5C887",
            boxShadow: "0 0 20px rgba(201,160,80,0.15)",
          }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <motion.span
            whileHover={{ x: 3 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
          >
            <LogOut size={20} />
          </motion.span>
          <span>Logout</span>
        </motion.button>
      </div>
    </aside>
  );

  return (
    <>
      <ShimmerStyle />

      <motion.div
        className="fixed top-4 left-4 z-[60] lg:hidden"
        style={{ display: isMobileOpen ? "none" : undefined }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <button
          onClick={() => setIsMobileOpen(true)}
          style={{
            padding: "12px",
            background: "linear-gradient(135deg, #7a0a08, #5E0006)",
            color: "#E5C887",
            borderRadius: 14,
            border: "1px solid rgba(201,160,80,0.25)",
            boxShadow: "0 8px 24px rgba(0,0,0,0.5), 0 0 14px rgba(201,160,80,0.18)",
          }}
        >
          <Menu size={20} />
        </button>
      </motion.div>

      <AnimatePresence initial={false}>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 z-[55] lg:hidden"
            style={{ background: "rgba(0,0,0,0.78)", backdropFilter: "blur(12px)" }}
          />
        )}
      </AnimatePresence>

      <div
        className="hidden lg:flex shrink-0"
        style={{ width: 280, height: "100vh", padding: "16px 0 16px 16px" }}
      >
        <SidebarContent />
      </div>
      <AnimatePresence initial={false}>
        {isMobileOpen && (
          <motion.div
            className="fixed inset-y-0 left-0 z-[60] lg:hidden"
            style={{ width: 280, padding: "16px", boxShadow: "0 40px 80px rgba(0,0,0,0.65)" }}
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
          >
            <SidebarContent />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {showDeleteModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(12px)" }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl"
            >
              <div className="p-8 text-center space-y-4">
                <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto text-red-500">
                  <AlertTriangle size={40} />
                </div>
                <div className="space-y-2">
                  <h3 style={{ fontFamily: "'Cinzel', serif" }} className="text-2xl font-bold text-gray-800">
                    Are you sure?
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    This action is permanent. All your progress, certifications, and course access will be lost forever.
                  </p>
                </div>
                <div className="flex flex-col gap-3 pt-4">
                  <button onClick={handleDeleteAccount}
                    className="w-full py-4 bg-red-500 text-white rounded-2xl font-bold text-sm hover:bg-red-600 transition-all active:scale-95 shadow-lg shadow-red-500/20">
                    Yes, Delete My Account
                  </button>
                  <button onClick={() => setShowDeleteModal(false)}
                    className="w-full py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold text-sm hover:bg-gray-200 transition-all active:scale-95">
                    Cancel
                  </button>
                </div>
              </div>
              <div className="bg-gray-50 py-4 px-8 border-t border-gray-100 flex justify-center">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                  Action requires irreversible confirmation
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showLogoutModal && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{
              background: "rgba(0,0,0,0.75)",
              backdropFilter: "blur(12px)",
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl"
            >
              <div className="p-8 text-center space-y-4">
                <div className="w-20 h-20 bg-[#5E0006]/10 rounded-full flex items-center justify-center mx-auto text-[#5E0006]">
                  <LogOut size={40} />
                </div>

                <h3
                  style={{ fontFamily: "'Cinzel', serif" }}
                  className="text-2xl font-bold text-gray-800"
                >
                  Logout?
                </h3>

                <p className="text-sm text-gray-500">
                  Are you sure you want to logout?
                </p>

                <div className="flex flex-col gap-3 pt-4">
                  <button
                    onClick={confirmLogout}
                    className="w-full py-4 bg-[#5E0006]/100 text-white rounded-2xl font-bold"
                  >
                    Yes, Logout
                  </button>

                  <button
                    onClick={() => setShowLogoutModal(false)}
                    className="w-full py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </>
  );
};

export default Sidebar;