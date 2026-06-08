import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import {
  User, Lock, Edit3, Save, Shield, MapPin, Clock, Mail,
  Smartphone, X, CheckCircle, AlertCircle, Eye, EyeOff,
} from "lucide-react";
import {
  getProfileMe, updateProfileMe, getProfileSettings,
  updateProfileSettings, changePassword,
} from "../../lib/api";
import Sanscript from "sanscript";
import { useAuth } from "../../context/useAuthHook";

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,600&family=IM+Fell+English:ital@0;1&family=Space+Mono:wght@400;700&display=swap');

    /* All variables remain global – they don’t cause glow leaks */
    :root {
      --bg:        #F6F0E6;
      --surface:   #FBF8F2;
      --surface2:  #F2E8DA;
      --primary:   #74271E;
      --primary2:  #9B3A28;
      --gold:      #C9A050;
      --gold-lt:   #E5C887;
      --text:      #2A211D;
      --muted:     #75675F;
      --success:   #16A34A;
      --error:     #DC2626;

      --shadow-raise:
        12px 12px 28px rgba(210,190,160,0.45),
        -12px -12px 28px rgba(255,255,255,0.92),
        inset 0 0 0 1px rgba(255,255,255,0.6);

      --shadow-card:
        8px 8px 20px rgba(200,180,150,0.35),
        -8px -8px 20px rgba(255,255,255,0.88),
        inset 0 1px 0 rgba(255,255,255,0.8);

      --shadow-inset:
        inset 4px 4px 10px rgba(200,180,150,0.4),
        inset -4px -4px 10px rgba(255,255,255,0.85);

      --shadow-btn:
        6px 6px 14px rgba(200,175,145,0.5),
        -4px -4px 12px rgba(255,255,255,0.85);

      --shadow-pressed:
        inset 3px 3px 8px rgba(180,155,125,0.45),
        inset -3px -3px 8px rgba(255,255,255,0.75);
    }

    /* ─── ALL STYLES ARE NOW SCOPED UNDER .vaidehi-settings ─── */
    .vaidehi-settings .neo-card {
      background: var(--surface);
      border-radius: 36px;
      box-shadow: var(--shadow-raise);
    }
    .vaidehi-settings .neo-panel {
      background: var(--surface);
      border-radius: 28px;
      box-shadow: var(--shadow-card);
    }
    .vaidehi-settings .neo-inset {
      background: var(--surface2);
      border-radius: 20px;
      box-shadow: var(--shadow-inset);
    }
    .vaidehi-settings .neo-btn {
      box-shadow: var(--shadow-btn);
      transition: all 0.2s ease;
    }
    .vaidehi-settings .neo-btn:hover {
      box-shadow:
        8px 8px 18px rgba(200,175,145,0.55),
        -6px -6px 16px rgba(255,255,255,0.9);
      transform: translateY(-2px) scale(1.02);
    }
    .vaidehi-settings .neo-btn:active {
      box-shadow: var(--shadow-pressed);
      transform: translateY(0) scale(0.98);
    }
    .vaidehi-settings .neo-input {
      background: var(--surface2);
      box-shadow: var(--shadow-inset);
      border-radius: 18px;
      border: none;
      outline: none;
      transition: box-shadow 0.25s ease;
    }
    .vaidehi-settings .neo-input:focus {
      box-shadow:
        inset 4px 4px 10px rgba(200,180,150,0.35),
        inset -4px -4px 10px rgba(255,255,255,0.8),
        0 0 0 2px rgba(201,160,80,0.4),
        0 0 16px rgba(201,160,80,0.15);
    }
    .vaidehi-settings .neo-avatar {
      border-radius: 50%;
      box-shadow:
        10px 10px 24px rgba(200,175,145,0.5),
        -8px -8px 20px rgba(255,255,255,0.92),
        inset 0 0 0 2px rgba(201,160,80,0.3);
    }
    .vaidehi-settings .neo-tab-active {
      background: linear-gradient(135deg, var(--primary), var(--primary2));
      box-shadow:
        4px 4px 12px rgba(116,39,30,0.4),
        -2px -2px 8px rgba(255,255,255,0.6),
        inset 0 1px 0 rgba(255,255,255,0.15);
      border-radius: 50px;
    }
    .vaidehi-settings .neo-tab-inactive {
      background: var(--surface);
      box-shadow: var(--shadow-btn);
      border-radius: 50px;
      transition: all 0.2s ease;
    }
    .vaidehi-settings .neo-tab-inactive:hover {
      box-shadow:
        8px 8px 18px rgba(200,175,145,0.45),
        -6px -6px 16px rgba(255,255,255,0.88);
      transform: scale(1.03);
    }
    .vaidehi-settings .neo-pill {
      background: var(--surface);
      border-radius: 50px;
      box-shadow: var(--shadow-btn);
    }
    .vaidehi-settings .mandala-bg {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Ccircle cx='100' cy='100' r='90' fill='none' stroke='%23C9A050' stroke-width='0.5' opacity='0.15'/%3E%3Ccircle cx='100' cy='100' r='70' fill='none' stroke='%23C9A050' stroke-width='0.5' opacity='0.12'/%3E%3Ccircle cx='100' cy='100' r='50' fill='none' stroke='%23C9A050' stroke-width='0.5' opacity='0.1'/%3E%3Cpath d='M100 10 L110 90 L190 100 L110 110 L100 190 L90 110 L10 100 L90 90 Z' fill='none' stroke='%23C9A050' stroke-width='0.4' opacity='0.12'/%3E%3Cpath d='M100 30 L107 93 L170 100 L107 107 L100 170 L93 107 L30 100 L93 93 Z' fill='none' stroke='%23C9A050' stroke-width='0.4' opacity='0.1'/%3E%3C/svg%3E");
    }

    .vaidehi-settings .float-anim {
      animation: float 5s ease-in-out infinite;
    }
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-6px); }
    }
    .vaidehi-settings .glow-pulse {
      animation: glowPulse 3s ease-in-out infinite;
    }
    @keyframes glowPulse {
      0%, 100% { box-shadow: 0 0 20px rgba(201,160,80,0.2), 0 0 40px rgba(201,160,80,0.05); }
      50% { box-shadow: 0 0 30px rgba(201,160,80,0.35), 0 0 60px rgba(201,160,80,0.12); }
    }
    .vaidehi-settings .breathe-glow {
      animation: breatheGlow 4s ease-in-out infinite;
    }
    @keyframes breatheGlow {
      0%, 100% { box-shadow: 0 0 15px rgba(116,39,30,0.1); }
      50% { box-shadow: 0 0 30px rgba(116,39,30,0.2), 0 0 50px rgba(116,39,30,0.08); }
    }
    .vaidehi-settings .page-bg {
      background: linear-gradient(135deg, #F8F3EA 0%, #F1E8DA 50%, #EDE3D5 100%);
      min-height: 100vh;
      position: relative;
    }
    .vaidehi-settings .page-bg::before {
      content: '';
      position: fixed;
      top: -20%;
      left: -10%;
      width: 60%;
      height: 60%;
      background: radial-gradient(ellipse, rgba(201,160,80,0.06) 0%, transparent 70%);
      pointer-events: none;
      z-index: 0;
    }
    .vaidehi-settings .page-bg::after {
      content: '';
      position: fixed;
      bottom: -20%;
      right: -10%;
      width: 50%;
      height: 60%;
      background: radial-gradient(ellipse, rgba(116,39,30,0.05) 0%, transparent 70%);
      pointer-events: none;
      z-index: 0;
    }
    .vaidehi-settings .ornament {
      font-family: 'IM Fell English', serif;
      color: var(--gold);
      opacity: 0.4;
    }
    .vaidehi-settings .playfair { font-family: 'Playfair Display', serif; }
    .vaidehi-settings .cormorant { font-family: 'Cormorant Garamond', serif; }
    .vaidehi-settings .space-mono { font-family: 'Space Mono', monospace; }
    .vaidehi-settings .im-fell { font-family: 'IM Fell English', serif; }

    .vaidehi-settings ::-webkit-scrollbar { width: 6px; height: 6px; }
    .vaidehi-settings ::-webkit-scrollbar-track { background: var(--surface2); border-radius: 10px; }
    .vaidehi-settings ::-webkit-scrollbar-thumb { background: rgba(201,160,80,0.3); border-radius: 10px; }
  `}</style>
);

/* ─────────────────────────── MAIN COMPONENT ─────────────────────────── */
const Settings = () => {
  const { updateUser } = useAuth();
  const [activeTab, setActiveTab] = useState("student details");
  const [isEditing, setIsEditing] = useState(false);
  const [notifications, setNotifications] = useState({ email: true, sms: false, system: true });
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hindi, setHindi] = useState("");
  const [sanskrit, setSanskrit] = useState("");

  const handleInputChange = (field, value) => {
    setProfile((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profileRes = await getProfileMe();
        const settingsRes = await getProfileSettings();
        setProfile(profileRes.data);
        if (settingsRes.data?.notifications) {
          setNotifications({
            email: settingsRes.data.notifications.email ?? true,
            sms: settingsRes.data.notifications.sms ?? false,
            system: settingsRes.data.notifications.courseUpdates ?? true,
          });
        }
      } catch (err) {
        console.error("Failed to load profile:", err);
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, []);

  const romanName = `${profile?.firstName || ""} ${profile?.lastName || ""}`.trim();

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
    if (!romanName) { setHindi(""); setSanskrit(""); return; }
    transliterate(romanName).then((res) => {
      setHindi(res);
      setSanskrit(res);
      if (res) {
        localStorage.setItem("Vaidehi_user_name_hindi", res);
        localStorage.setItem("Vaidehi_user_name_sanskrit", res);
      }
    });
  }, [romanName]);

  const tabs = ["student details", "change password"];

  if (loading || !profile) {
    return (
      <>
        <GlobalStyles />
        <div className="vaidehi-settings page-bg flex items-center justify-center min-h-screen">
          <motion.div
            className="neo-card p-16 text-center"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="ornament text-6xl mb-4">ॐ</div>
            <p className="playfair text-xl text-[var(--muted)] italic">Loading your profile…</p>
          </motion.div>
        </div>
      </>
    );
  }

  return (
    <>
      <GlobalStyles />
      <motion.div
        className="vaidehi-settings page-bg relative z-10"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1]
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">

          <motion.div
            className="neo-card relative overflow-hidden"
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1]
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="mandala-bg absolute inset-0 pointer-events-none"
              style={{ backgroundSize: "320px 320px", backgroundPosition: "right -40px top -40px", backgroundRepeat: "no-repeat" }}
            />

            <div className="h-1 w-full" style={{ background: "linear-gradient(90deg, transparent, var(--gold), var(--gold-lt), var(--gold), transparent)" }} />

            <div className="p-8 sm:p-12 relative z-10">
              <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10">

                <motion.div
                  className="relative float-anim shrink-0"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="glow-pulse absolute inset-0 rounded-full" style={{ margin: "-8px" }} />
                  <div
                    className="absolute inset-0 rounded-full pointer-events-none"
                    style={{
                      margin: "-6px",
                      background: "transparent",
                      border: "1.5px solid",
                      borderColor: "var(--gold)",
                      opacity: 0.5,
                    }}
                  />
                  <div
                    className="neo-avatar w-36 h-36 flex items-center justify-center relative"
                    style={{ background: "linear-gradient(145deg, #FDF9F3, #F5EDD8)" }}
                  >
                    <div
                      className="absolute inset-3 rounded-full pointer-events-none"
                      style={{
                        border: "1px solid rgba(201,160,80,0.3)",
                        boxShadow: "inset 1px 1px 3px rgba(255,255,255,0.8)"
                      }}
                    />
                    <span
                      className="playfair font-bold relative z-10 select-none"
                      style={{ fontSize: "42px", color: "var(--primary)", lineHeight: 1 }}
                    >
                      {profile.firstName?.[0]?.toUpperCase()}
                      {profile.lastName?.[0]?.toUpperCase()}
                    </span>
                  </div>
                </motion.div>

                <div className="flex-1 text-center lg:text-left space-y-4">
                  <p className="ornament text-2xl leading-none">✦ ✦ ✦</p>
                  <div>
                    <h1
                      className="playfair font-bold leading-tight"
                      style={{ fontSize: "clamp(28px,5vw,44px)", color: "var(--text)" }}
                    >
                      {profile.firstName} {profile.lastName}
                    </h1>
                    {hindi && (
                      <p
                        className="cormorant italic mt-1"
                        style={{ fontSize: "clamp(20px,3.5vw,32px)", color: "var(--gold)", fontWeight: 300 }}
                      >
                        {hindi}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-2">
                    <motion.div
                      className="neo-pill flex items-center gap-2 px-5 py-2"
                      whileHover={{ scale: 1.04 }}
                    >
                      <div
                        className="w-5 h-5 rounded-full flex items-center justify-center"
                        style={{ background: "var(--gold)", boxShadow: "0 0 8px rgba(201,160,80,0.4)" }}
                      >
                        <CheckCircle size={11} color="#fff" />
                      </div>
                      <span
                        className="uppercase tracking-widest font-black"
                        style={{ fontSize: "9px", color: "var(--gold)" }}
                      >
                        Verified Student
                      </span>
                    </motion.div>

                    {sanskrit && (
                      <motion.div
                        className="neo-pill flex items-center gap-2 px-5 py-2"
                        whileHover={{ scale: 1.04 }}
                      >
                        <span className="ornament text-sm leading-none">ॐ</span>
                        <span
                          className="cormorant italic font-semibold"
                          style={{ fontSize: "14px", color: "var(--muted)" }}
                        >
                          {sanskrit}
                        </span>
                      </motion.div>
                    )}
                  </div>
                </div>

                <motion.div
                  className="breathe-glow neo-panel relative overflow-hidden p-8 min-w-[220px] w-full lg:w-auto"
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: "linear-gradient(145deg, rgba(116,39,30,0.04), transparent)" }}
                  />
                  <Shield
                    className="absolute -right-4 -bottom-4 pointer-events-none"
                    size={90}
                    color="var(--primary)"
                    opacity={0.06}
                  />
                  <div className="relative z-10">
                    <p
                      className="uppercase tracking-[0.2em] font-black mb-1"
                      style={{ fontSize: "8px", color: "var(--muted)" }}
                    >
                      Academic Status
                    </p>
                    <p
                      className="playfair font-bold mb-6 leading-snug"
                      style={{ fontSize: "16px", color: "var(--primary)" }}
                    >
                      {profile.level}
                    </p>

                    <div className="neo-inset p-4">
                      <p
                        className="uppercase tracking-[0.18em] font-black mb-1.5"
                        style={{ fontSize: "7px", color: "var(--muted)" }}
                      >
                        Enrollment ID
                      </p>
                      <p
                        className="space-mono font-bold tracking-widest"
                        style={{ fontSize: "12px", color: "var(--primary)", letterSpacing: "0.1em" }}
                      >
                        {profile.enrollmentId || profile.id || profile._id}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="h-px w-full" style={{ background: "linear-gradient(90deg, transparent, rgba(201,160,80,0.3), transparent)" }} />
          </motion.div>

          <motion.div
            className="neo-card overflow-hidden"
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.2,
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1]
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              className="px-6 sm:px-10 pt-6 pb-5 flex gap-3 overflow-x-auto"
              style={{ background: "linear-gradient(to bottom, rgba(242,232,218,0.6), transparent)" }}
            >
              {tabs.map((tab) => (
                <button
                  key={tab}
                  disabled={isEditing && tab !== "student details"}
                  onClick={() => setActiveTab(tab)}
                  className={`
                    relative px-6 sm:px-8 py-3 text-[10px] font-black uppercase tracking-[0.18em]
                    transition-all duration-300 whitespace-nowrap
                    ${activeTab === tab ? "neo-tab-active text-white" : "neo-tab-inactive"}
                    ${isEditing && tab !== "student details" ? "opacity-40 cursor-not-allowed" : ""}
                  `}
                  style={activeTab !== tab ? { color: "var(--muted)" } : {}}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mx-6 sm:mx-10 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(201,160,80,0.2), transparent)" }} />

            <div className="p-6 sm:p-10">
              <AnimatePresence mode="wait">
                {activeTab === "student details" && (
                  <StudentDetailsTab
                    key="details"
                    profile={profile}
                    isEditing={isEditing}
                    setIsEditing={setIsEditing}
                    handleInputChange={handleInputChange}
                    updateUser={updateUser}
                  />
                )}
                {activeTab === "change password" && (
                  <ChangePasswordView key="password" />
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div
            className="text-center py-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <p className="ornament text-2xl tracking-widest">✦ ✦ ✦</p>
          </motion.div>

        </div>
      </motion.div>
    </>
  );
};

const StudentDetailsTab = ({ profile, isEditing, setIsEditing, handleInputChange, updateUser }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 20 }}
    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    className="space-y-10"
  >
    <div className="flex flex-col sm:flex-row justify-between items-start gap-5">
      <div>
        <h3 className="playfair font-bold" style={{ fontSize: "22px", color: "var(--text)" }}>
          Personal Identity
        </h3>
        <p className="cormorant italic mt-1" style={{ fontSize: "14px", color: "var(--muted)" }}>
          Manage your verified academic and contact information
        </p>
      </div>

      <div className="flex gap-3 w-full sm:w-auto">
        {isEditing ? (
          <>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => setIsEditing(false)}
              className="neo-btn flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-xs"
              style={{ background: "var(--surface)", color: "var(--muted)" }}
            >
              <X size={13} /> Cancel
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.96 }}
              whileHover={{ scale: 1.02 }}
              onClick={async () => {
                try {
                  const res = await updateProfileMe(profile);
                  const updatedData = res.data || profile;
                  updateUser({ firstName: updatedData.firstName, lastName: updatedData.lastName, email: updatedData.email });
                  setIsEditing(false);
                  alert("Profile Updated Successfully!");
                } catch (err) {
                  console.error("Update failed:", err);
                  alert("Failed to update profile");
                }
              }}
              className="flex-1 sm:flex-none neo-btn flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs text-white"
              style={{
                background: "linear-gradient(135deg, #16A34A, #15803d)",
                boxShadow: "6px 6px 14px rgba(22,163,74,0.3), -4px -4px 10px rgba(255,255,255,0.8)"
              }}
            >
              <Save size={13} /> Save Changes
            </motion.button>
          </>
        ) : (
          <motion.button
            whileTap={{ scale: 0.96 }}
            whileHover={{ scale: 1.02, y: -2 }}
            onClick={() => setIsEditing(true)}
            className="w-full sm:w-auto neo-btn flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-xs text-white"
            style={{
              background: "linear-gradient(135deg, var(--primary), var(--primary2))",
              boxShadow: "6px 6px 14px rgba(116,39,30,0.35), -4px -4px 10px rgba(255,255,255,0.85)"
            }}
          >
            <Edit3 size={13} /> Edit Profile
          </motion.button>
        )}
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-8">
      <div className="space-y-8">
        <LuxuryDetailItem icon={<User size={15} />} label="First Name" val={profile.firstName} isEditing={isEditing} onChange={(v) => handleInputChange("firstName", v)} />
        <LuxuryDetailItem icon={<User size={15} />} label="Last Name" val={profile.lastName} isEditing={isEditing} onChange={(v) => handleInputChange("lastName", v)} />
        <LuxuryDetailItem icon={<Clock size={15} />} label="Date of Birth" val={profile.dob} isEditing={isEditing} onChange={(v) => handleInputChange("dob", v)} inputType="date" />
      </div>
      <div className="space-y-8">
        <LuxuryDetailItem icon={<Mail size={15} />} label="Email Address" val={profile.email} isEditing={isEditing} onChange={(v) => handleInputChange("email", v)} inputType="email" />
        <LuxuryDetailItem icon={<Smartphone size={15} />} label="Phone Number" val={profile.phone} isEditing={isEditing} onChange={(v) => handleInputChange("phone", v)} inputType="tel" />
        <LuxuryDetailItem icon={<MapPin size={15} />} label="Address" val={profile.address} isEditing={isEditing} onChange={(v) => handleInputChange("address", v)} />
      </div>
    </div>
  </motion.div>
);

const LuxuryDetailItem = ({ icon, label, val, isEditing, onChange, inputType }) => (
  <motion.div
    className="group flex items-start gap-4"
    whileHover={isEditing ? {} : { x: 3 }}
    transition={{ type: "spring", stiffness: 300 }}
  >
    <motion.div
      className="shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center transition-all duration-300"
      style={{
        background: "var(--surface2)",
        boxShadow: "4px 4px 10px rgba(200,180,150,0.35), -4px -4px 10px rgba(255,255,255,0.85)",
        color: "var(--muted)",
      }}
      whileHover={{ scale: 1.08 }}
    >
      <div className="icon-glow">{icon}</div>
    </motion.div>

    <div className="flex-1 min-w-0 space-y-1.5">
      <p
        className="uppercase tracking-[0.2em] font-black transition-colors duration-300"
        style={{ fontSize: "8px", color: "var(--muted)" }}
      >
        {label}
      </p>

      {isEditing ? (
        inputType === "date" ? (
          <input
            type="date"
            value={val ? (() => { try { const d = new Date(val); return isNaN(d) ? "" : format(d, "yyyy-MM-dd"); } catch { return ""; } })() : ""}
            onChange={(e) => onChange(e.target.value)}
            min="1900-01-01"
            max={format(new Date(), "yyyy-MM-dd")}
            className="neo-input w-full px-4 py-2.5 font-bold text-sm"
            style={{ color: "var(--text)", fontSize: "14px" }}
          />
        ) : inputType === "email" ? (
          <input type="email" value={val || ""} onChange={(e) => onChange(e.target.value)} placeholder="name@example.com"
            className="neo-input w-full px-4 py-2.5 font-bold text-sm" style={{ color: "var(--text)", fontSize: "14px" }} />
        ) : inputType === "tel" ? (
          <input type="tel" value={val || ""} onChange={(e) => onChange(e.target.value)} placeholder="+91 9876543210"
            className="neo-input w-full px-4 py-2.5 font-bold text-sm" style={{ color: "var(--text)", fontSize: "14px" }} />
        ) : (
          <input type="text" value={val || ""} onChange={(e) => onChange(e.target.value)}
            className="neo-input w-full px-4 py-2.5 font-bold text-sm" style={{ color: "var(--text)", fontSize: "14px" }} />
        )
      ) : (
        <p className="playfair font-semibold break-words" style={{ fontSize: "15px", color: "var(--text)" }}>
          {inputType === "date" && val
            ? (() => { try { const d = new Date(val); return isNaN(d) ? val : format(d, "dd MMM yyyy"); } catch { return val; } })()
            : val || <span style={{ color: "var(--muted)", fontStyle: "italic", fontSize: "13px" }} className="cormorant">Not provided</span>}
        </p>
      )}
    </div>
  </motion.div>
);

const ChangePasswordView = () => {
  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showFields, setShowFields] = useState({ currentPassword: false, newPassword: false, confirmPassword: false });

  const handleChange = (e) => {
    setPasswords({ ...passwords, [e.target.name]: e.target.value });
    setError(""); setSuccess("");
  };

  const toggleShow = (field) => setShowFields((prev) => ({ ...prev, [field]: !prev[field] }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    if (!passwords.currentPassword || !passwords.newPassword || !passwords.confirmPassword) { setError("All password fields are required"); return; }
    if (passwords.newPassword !== passwords.confirmPassword) { setError("New password and confirm password do not match"); return; }
    if (passwords.newPassword.length < 6) { setError("New password must be at least 6 characters"); return; }
    setLoading(true);
    try {
      await changePassword({ currentPassword: passwords.currentPassword, newPassword: passwords.newPassword, confirmPassword: passwords.confirmPassword });
      setSuccess("Password changed successfully!");
      setPasswords({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-2xl mx-auto"
    >
      <div className="neo-panel relative overflow-hidden p-8 sm:p-12">
        <div className="absolute -right-8 -bottom-8 pointer-events-none" style={{ opacity: 0.035 }}>
          <Lock size={200} color="var(--primary)" />
        </div>
        <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "linear-gradient(90deg, transparent, var(--gold), transparent)" }} />

        <div className="relative z-10 space-y-8">
          <div className="text-center space-y-2 pb-2">
            <motion.div
              className="neo-inset w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6"
              whileHover={{ scale: 1.05, rotate: 5 }}
            >
              <Lock size={24} color="var(--primary)" />
            </motion.div>
            <h3 className="playfair font-bold" style={{ fontSize: "24px", color: "var(--text)" }}>
              Security Credentials
            </h3>
            <p className="cormorant italic" style={{ fontSize: "14px", color: "var(--muted)" }}>
              Ensure your account remains protected
            </p>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                className="flex items-start gap-3 p-4 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, #FEF2F2, #FDE8E8)",
                  boxShadow: "inset 3px 3px 8px rgba(220,38,38,0.08), inset -3px -3px 8px rgba(255,255,255,0.7), 0 0 0 1px rgba(220,38,38,0.1)"
                }}
              >
                <AlertCircle size={16} color="var(--error)" className="shrink-0 mt-0.5" />
                <p className="font-bold text-sm" style={{ color: "var(--error)" }}>{error}</p>
              </motion.div>
            )}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                className="flex items-start gap-3 p-4 rounded-2xl"
                style={{
                  background: "linear-gradient(135deg, #F0FDF4, #DCFCE7)",
                  boxShadow: "inset 3px 3px 8px rgba(22,163,74,0.08), inset -3px -3px 8px rgba(255,255,255,0.7), 0 0 0 1px rgba(22,163,74,0.1)"
                }}
              >
                <CheckCircle size={16} color="var(--success)" className="shrink-0 mt-0.5" />
                <p className="font-bold text-sm" style={{ color: "var(--success)" }}>{success}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <form className="space-y-6" onSubmit={handleSubmit}>
            {[
              { name: "currentPassword", label: "Current Password", placeholder: "Enter current password" },
              { name: "newPassword", label: "New Password", placeholder: "At least 6 characters" },
              { name: "confirmPassword", label: "Confirm New Password", placeholder: "Re-enter new password" },
            ].map((field) => (
              <div key={field.name} className="space-y-2">
                <label
                  className="block ml-1 uppercase tracking-[0.2em] font-black"
                  style={{ fontSize: "8px", color: "var(--muted)" }}
                >
                  {field.label}
                </label>
                <div className="relative">
                  <input
                    type={showFields[field.name] ? "text" : "password"}
                    name={field.name}
                    value={passwords[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className="neo-input w-full px-5 py-4 pr-12 font-bold text-sm"
                    style={{ color: "var(--text)", fontSize: "14px" }}
                  />
                  <button
                    type="button"
                    onClick={() => toggleShow(field.name)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
                    style={{ color: showFields[field.name] ? "var(--gold)" : "var(--muted)" }}
                  >
                    {showFields[field.name] ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
            ))}

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={!loading ? { scale: 1.02, y: -2 } : {}}
              whileTap={!loading ? { scale: 0.97 } : {}}
              className="w-full mt-4 py-4 rounded-2xl font-bold text-sm text-white flex items-center justify-center gap-2.5 transition-all"
              style={{
                background: loading
                  ? "rgba(116,39,30,0.5)"
                  : "linear-gradient(135deg, var(--primary), var(--primary2))",
                boxShadow: loading
                  ? "none"
                  : "8px 8px 18px rgba(116,39,30,0.35), -4px -4px 12px rgba(255,255,255,0.8), inset 0 1px 0 rgba(255,255,255,0.15)",
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Updating Credentials…
                </>
              ) : (
                <>
                  <Save size={16} />
                  Save New Credentials
                </>
              )}
            </motion.button>
          </form>

          <div className="neo-inset p-4 text-center">
            <p className="cormorant italic" style={{ fontSize: "12px", color: "var(--muted)" }}>
              "We protect your identity with the highest standards of academic security."
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Settings;