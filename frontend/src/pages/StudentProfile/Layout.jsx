import React, { useState, useRef, useEffect, useMemo } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import { Info, X, Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../../context/useAuthHook";
import SEO from "../../components/SEO";
import { api } from "../../lib/api";

const Layout = () => {
  const [selectedNotification, setSelectedNotification] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    api
      .get("/student/notifications")
      .then((res) => {
        const raw = res.data?.data || [];
        const normalized = raw.map((n) => ({
          id: n._id,
          title: n.title,
          subtitle: n.message,
          time: (() => {
            const diff = Math.floor(
              (Date.now() - new Date(n.createdAt)) / 1000,
            );
            if (diff < 60) return "Just now";
            if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
            if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
            return `${Math.floor(diff / 86400)}d ago`;
          })(),
          isRead: n.isRead,
          details: {
            type: n.type,
            message: n.message,
            date: new Date(n.createdAt).toLocaleDateString(),
          },
        }));
        setNotifications(normalized);
      })
      .catch((err) => console.error("Failed to fetch notifications:", err));
  }, []);

  const pageTitle = location.pathname.split("/").pop() || "Overview";

  return (
    <div className="flex h-screen bg-[#f7f1e3] font-sans text-gray-800 overflow-hidden w-full">      <SEO
        title={`Student • ${pageTitle} | Vaidehi Sanskrit Academy`}
        description="Student dashboard area. Personalized overview, courses, certificates, and settings."
        canonicalPath={location.pathname}
        robots="noindex, nofollow"
        og={{ type: "website" }}
      />
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 relative overflow-hidden">

        <main className="flex-1 overflow-y-auto px-4 md:px-10 pb-10 pt-6">
          <Outlet />
        </main>

        <AnimatePresence>
          {selectedNotification && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-[2rem] w-full max-w-md shadow-2xl overflow-hidden"
              >
                <div className="bg-[#74271E] p-4 flex justify-between items-center text-white">
                  <div className="flex items-center gap-2">
                    <Info size={18} className="text-[#c9a050]" />
                    <span className="text-sm font-medium">Notification</span>
                  </div>
                  <button onClick={() => setSelectedNotification(null)}>
                    <X size={20} />
                  </button>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-[#74271E]">
                    {selectedNotification.title}
                  </h3>
                  <div className="mt-6 bg-[#f7f1e3]/30 border border-[#e6d5b8]/30 rounded-2xl p-6">
                    <div className="space-y-3 text-sm">
                      {Object.entries(selectedNotification.details).map(
                        ([key, value]) =>
                          key === "message" ? (
                            <div className="flex flex-col items-start" key={key}>
                              <span className="capitalize text-gray-400 mb-1">{key}:</span>
                              <span className="font-bold text-gray-700 block w-full text-left wrap-break-word whitespace-pre-line leading-relaxed p-2 bg-gray-50 rounded-md border border-gray-100">
                                {value}
                              </span>
                            </div>
                          ) : (
                            <div className="flex justify-between" key={key}>
                              <span className="capitalize text-gray-400">{key}:</span>
                              <span className="font-bold text-gray-700">{value}</span>
                            </div>
                          ),
                      )}
                    </div>
                  </div>
                  <div className="mt-8 flex gap-3">
                    <button
                      onClick={() => setSelectedNotification(null)}
                      className="flex-1 py-3 font-bold text-gray-500 hover:bg-gray-100 rounded-xl transition-all"
                    >
                      Close
                    </button>
                    <button
                      onClick={() => {
                        navigate("/student/notifications");
                        setSelectedNotification(null);
                      }}
                      className="flex-1 py-3 font-bold bg-[#c9a050] text-[#74271E] rounded-xl shadow-lg shadow-[#c9a050]/30 active:scale-95 transition-all"
                    >
                      See History
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Layout;