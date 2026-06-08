import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  LayoutDashboard,
  Users,
  Tags,
  ChevronLeft,
  ChevronRight,
  UserRoundPlus,
  LogOut,
  UserRoundPen,
  Menu,
  X,
  BookUser,
  UserStar,
  Image,
} from "lucide-react";
import logo from "../../assets/logo-bgremove.webp";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/useAuthHook";
import wheel from "../../assets/wheel.webp";

function Sidebar({
  collapsed,
  setCollapsed,
  isMobile,
  mobileOpen,
  setMobileOpen,
}) {
  const location = useLocation();
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // whenever screen resizes to desktop ensure sidebar is closed (this mirrors
  // behaviour in layout and avoids leaving mobileOpen true on wide screens)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [mobileOpen, setMobileOpen]);

  const displayName = (() => {
    if (user?.name) return user.name;
    if (user?.firstName || user?.lastName) {
      return [user?.firstName, user?.lastName].filter(Boolean).join(" ");
    }
    if (user?.email) return user.email;
    return "Admin";
  })();

  const displayRole = (() => {
    if (user?.role === "SUPER_ADMIN") return "Admin";
    if (user?.role === "ADMIN") return "Administrator";
    if (user?.role) return user.role.replace(/_/g, " ");
    return "Administrator";
  })();

  const initials = (() => {
    if (user?.name) {
      const parts = user.name.trim().split(/\s+/).filter(Boolean);
      if (parts.length >= 2)
        return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
      if (parts.length === 1 && parts[0])
        return parts[0].slice(0, 2).toUpperCase();
    }
    if (user?.firstName || user?.lastName) {
      const first = user?.firstName?.[0] || "";
      const last = user?.lastName?.[0] || "";
      const combined = `${first}${last}`.trim();
      if (combined) return combined.toUpperCase();
    }
    if (user?.email) {
      const base = user.email.split("@")[0] || "";
      const letters = base.replace(/[^a-zA-Z0-9]/g, "");
      if (letters.length >= 2) return letters.slice(0, 2).toUpperCase();
      if (letters.length === 1) return letters.toUpperCase();
    }
    return "AD";
  })();

  const profileName = loading ? "Loading..." : displayName;
  const profileRole = loading ? "Checking..." : displayRole;
  const profileInitials = loading ? "--" : initials;

  const confirmLogout = () => {
    setShowLogoutModal(false);
    logout("/admin-login");
  };

  const menuItems = [
    {
      path: "/admin/dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard size={18} />,
    },
    {
      path: "/admin/student-inquiry",
      label: "Student Inquiry",
      icon: <Users size={18} />,
    },
    {
      path: "/admin/faculty-management",
      label: "Faculty Management",
      icon: <UserStar size={18} />,
    },
    { path: "/admin/course", label: "Courses", icon: <BookOpen size={18} /> },
    { path: "/admin/coupon", label: "Coupon", icon: <Tags size={18} /> },
    // { path: "/admin/staff-salary", label: "Staff Management", icon: <UserRoundPlus size={18} /> },
    {
      path: "/admin/student-management",
      label: "Student Management",
      icon: <UserRoundPen size={18} />,
    },
    {
      path: "/admin/enroll-students",
      label: "Student Fees ",
      icon: <BookUser size={18} />,
    },
    // {
    //   path: "/admin/gallery",
    //   label: "Gallery",
    //   icon: <Image size={18} />,
    // },
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* MOBILE OVERLAY */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              setMobileOpen(false);
              setCollapsed(true);
            }}
            className="fixed inset-0 bg-black/40 z-[998] lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR */}
      <motion.div
        initial={false}
        animate={{
          x: isMobile ? (mobileOpen ? 0 : -288) : 0,

          // ⭐ MOBILE PAR COLLAPSE IGNORE
          width: isMobile ? 288 : collapsed ? 80 : 288,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 45, mass: 1 }}
        className="fixed lg:sticky top-0 left-0 h-screen z-[999]
  bg-[#6b1d14] text-[#FBF4E2]
  border-r border-[#D4AF37]/15
  flex flex-col flex-shrink-0 lg:translate-x-0 overflow-hidden"
      >
        {/* BACKGROUND IMAGE */}
        <motion.div
          initial={{ scale: 1.04, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.08 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="absolute inset-0 bg-center bg-cover pointer-events-none z-0"
          style={{
            backgroundImage: `url(${wheel})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />

        {/* GOLD RADIAL GLOW */}
        <div 
          className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(214,177,92,0.12),transparent_70%)] pointer-events-none z-0"
        />

        {/* CLOSE BTN MOBILE */}
        <div className="lg:hidden absolute top-4 right-4 z-30">
          <button
            className="text-[#FBF4E2]/80 hover:text-white transition-colors"
            onClick={() => {
              setMobileOpen(false);
            }}
          >
            <X size={22} />
          </button>
        </div>

        {/* DESKTOP COLLAPSE BUTTON */}
        <div className="hidden lg:block absolute top-4 right-3 z-50">
          <button 
            className="text-[#FBF4E2]/80 hover:text-[#D4AF37] transition-colors"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <ChevronRight size={22} /> : <ChevronLeft size={22} />}
          </button>
        </div>

        {/* LOGO */}
        <Link to="/" className="w-full block">
          <motion.div
            layout // animate padding/justify changes
            className={`relative z-10 border-b border-[#D4AF37]/15 flex items-center hover:opacity-90 transition-opacity cursor-pointer ${collapsed && !isMobile ? "pt-16 pb-6 justify-center" : isMobile ? "p-6 pr-14" : "p-6"}`}
          >
            <motion.div
              layout // animate size/scale
              className="
                  relative
                  bg-white/10
                  border border-[#D4AF37]/35
                  h-12 w-12
                  rounded-xl
                  grid place-items-center
                  text-lg
                  p-1
                  overflow-hidden
                  transition-all duration-500
                  group-hover:scale-110
                  shadow-[0_0_18px_rgba(212,175,55,0.35)]
                  before:absolute before:inset-0
                  before:rounded-xl
                  before:bg-[radial-gradient(circle,rgba(214,177,92,0.55),transparent_70%)]
                  before:opacity-70
                  before:blur-md
                  before:animate-pulse
                "
            >
              <img
                src={logo}
                alt="logo"
                className="relative z-10 brightness-110 contrast-110 object-contain h-full w-full"
              />
            </motion.div>

            <AnimatePresence>
              {(!collapsed || isMobile) && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="ml-3"
                >
                  <h1 className="font-serif font-extrabold text-2xl text-white">Vaidehi</h1>
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[#D4AF37]">
                    Sanskrit Academy
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </Link>

        {/* NAVIGATION */}
        <nav
          className={`relative z-10 flex-1 p-4 space-y-2 ${collapsed && !isMobile ? "overflow-hidden" : "overflow-y-auto"}`}
        >
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => {
                  setMobileOpen(false);
                }}
                className={`relative group flex items-center px-4 py-3 rounded-2xl transition-all duration-300
                ${
                  isActive
                    ? "bg-[#D4AF37] text-[#6b1d14] font-bold shadow-[0_4px_20px_rgba(212,175,55,0.25)]"
                    : "text-[#FBF4E2]/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                <div className={isActive ? "text-[#6b1d14]" : "text-[#FBF4E2]/75 group-hover:text-white"}>
                  {item.icon}
                </div>

                <AnimatePresence>
                  {(!collapsed || isMobile) && (
                    <motion.span
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      className="ml-4 text-sm font-semibold"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>
            );
          })}
        </nav>

        {/* PROFILE + LOGOUT ICON */}
        <AnimatePresence>
          {(!collapsed || isMobile) && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="relative z-10 p-4 border-t border-[#D4AF37]/15 bg-black/20"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37] flex items-center justify-center font-bold text-[#D4AF37]">
                    {profileInitials}
                  </div>

                  <div>
                    <p className="text-sm font-bold text-white">{profileName}</p>
                    <p className="text-[10px] uppercase font-black text-[#D4AF37]/80">
                      {profileRole}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowLogoutModal(true)}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-red-400 hover:bg-white/10 hover:text-red-300 transition-all"
                >
                  <LogOut size={18} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* LOGOUT MODAL SAME (UNCHANGED) */}
      <AnimatePresence>
        {showLogoutModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogoutModal(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-999"
            />

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-90 bg-[#FBF4E2] rounded-3xl shadow-2xl z-[1000] p-6 text-center"
            >
              <h2 className="text-xl font-bold text-[#6b1d14] mb-2">
                Confirm Logout
              </h2>

              <p className="text-sm text-[#856966] mb-6">
                Are you sure you want to logout from admin panel?
              </p>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1 py-3 rounded-xl bg-[#EFE3D5]"
                >
                  Cancel
                </button>

                <button
                  onClick={confirmLogout}
                  className="flex-1 py-3 rounded-xl text-white bg-[#6b1d14]"
                >
                  Logout
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Sidebar;
