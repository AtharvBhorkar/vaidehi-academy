import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { subscribeToNewsletter } from "../lib/api";
import {
  Instagram,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import wheel from "../assets/wheel.webp";
import logo from "../assets/logo-bgremove.webp";
import { getAllCourses } from "../lib/api";

const NEO = {
  base:     "#2e0d09",
  surface:  "#3a110d",
  deep:     "#220906",
  gold:     "#d6b15c",
  goldDim:  "rgba(214,177,92,0.35)",
  raised:   "-5px -5px 12px rgba(88,20,10,0.75), 6px 6px 14px rgba(4,0,0,0.92)",
  raisedSm: "-3px -3px 7px rgba(88,20,10,0.7), 3px 3px 8px rgba(4,0,0,0.9)",
  raisedXs: "-2px -2px 5px rgba(88,20,10,0.65), 2px 2px 6px rgba(4,0,0,0.85)",
  inset:    "inset -3px -3px 7px rgba(88,20,10,0.65), inset 3px 3px 8px rgba(4,0,0,0.9)",
  insetSm:  "inset -2px -2px 5px rgba(88,20,10,0.6), inset 2px 2px 6px rgba(4,0,0,0.85)",
  goldGlow: "0 0 18px rgba(214,177,92,0.32), 0 0 36px rgba(214,177,92,0.1)",
};

const socials = [
  { Icon: Instagram, href: "https://www.instagram.com/sanskritstation/", label: "Instagram" },
];

const fadeInUp = {
  hidden:   { opacity: 0, y: 20 },
  visible:  { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = {
  hidden:   { opacity: 0 },
  visible:  { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

function useBreakpoint() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200
  );
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);
  return {
    isMobile:  width < 480,
    isTablet:  width >= 480 && width < 768,
    isSmall:   width < 768,
    isMedium:  width >= 768 && width < 1024,
    isDesktop: width >= 1024,
    width,
  };
}

function SectionHeading({ children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
      <h4 style={{
        fontFamily: "'Cinzel', serif",
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: "0.15em",
        color: NEO.gold,
        textShadow: `0 0 12px rgba(214,177,92,0.35)`,
        margin: 0,
        whiteSpace: "nowrap",
        textTransform: "uppercase",
      }}>
        {children}
      </h4>
      <motion.div
        initial={{ scaleX: 0, originX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.25 }}
        style={{
          height: 1,
          width: 28,
          borderRadius: 2,
          background: `linear-gradient(90deg, ${NEO.gold}, transparent)`,
          flexShrink: 0,
        }}
      />
    </div>
  );
}

function FooterLink({ to, state, children }) {
  return (
    <motion.li
      whileHover={{ x: 5 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      style={{ listStyle: "none" }}
    >
      <Link
        to={to}
        state={state}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 7,
          fontSize: 11.5,
          fontWeight: 500,
          color: "rgba(230,210,195,0.75)",
          textDecoration: "none",
          letterSpacing: "0.03em",
          padding: "4px 0",
          transition: "color 0.2s",
        }}
        onMouseEnter={e => { e.currentTarget.style.color = NEO.gold; }}
        onMouseLeave={e => { e.currentTarget.style.color = "rgba(230,210,195,0.75)"; }}
      >
        <span style={{
          width: 4, height: 4, borderRadius: "50%",
          background: NEO.goldDim, flexShrink: 0,
          boxShadow: `0 0 4px rgba(214,177,92,0.35)`,
        }} />
        {children}
      </Link>
    </motion.li>
  );
}

function ContactRow({ icon: Icon, href, children }) {
  const inner = (
    <div style={{
      display: "flex", alignItems: "center", gap: 10,
      padding: "8px 12px", borderRadius: 10,
      background: NEO.surface,
      boxShadow: NEO.raisedXs,
      cursor: href ? "pointer" : "default",
      transition: "box-shadow 0.2s",
    }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = NEO.insetSm; }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = NEO.raisedXs; }}
    >
      <div style={{
        width: 24, height: 24, borderRadius: "50%", flexShrink: 0,
        background: NEO.base, boxShadow: NEO.insetSm,
        display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <Icon size={11} color={NEO.gold} />
      </div>
      <span style={{
        fontSize: 11, fontWeight: 500,
        color: "rgba(230,210,195,0.80)", letterSpacing: "0.03em", lineHeight: 1.4,
      }}>
        {children}
      </span>
    </div>
  );

  if (href) return (
    <motion.a
      whileHover={{ y: -1 }}
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      style={{ textDecoration: "none", display: "block" }}
    >
      {inner}
    </motion.a>
  );
  return <motion.div whileHover={{ y: -1 }}>{inner}</motion.div>;
}

export default function Footer() {
  const year = new Date().getFullYear();
  const [email, setEmail]               = useState("");
  const [sent, setSent]                 = useState(false);
  const [error, setError]               = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [courses, setCourses]           = useState([]);
  const { isMobile, isTablet, isSmall, isMedium, isDesktop, width } = useBreakpoint();

  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Kadi%2C+Mehsana%2C+Gujarat%2C+India";

  useEffect(() => {
    getAllCourses()
      .then(res => setCourses(res?.courses || res?.data || res || []))
      .catch(() => {});
  }, []);

  const submitEmail = async () => {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!email)                          { setError("Email is required"); return; }
    if (!emailRegex.test(email.trim()))  { setError("Please enter a valid email"); return; }
    setError(""); setIsSubmitting(true);
    try {
      await subscribeToNewsletter(email.trim());
      setSent(true); setEmail("");
      setTimeout(() => setSent(false), 5000);
    } catch (err) {
      setError(err?.response?.data?.message || "Subscription failed. Try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const courseLinks = [
    { label: "Shloks",           key: "shlok" },
    { label: "Spoken Sanskrit",  key: "spoken" },
    { label: "Vyakaran Shastra", key: "vyakaran" },
    { label: "UGC NET",          key: "ugc" },
    { label: "B.A.",             key: "b.a." },
  ].map(({ label, key }) => {
    const match = courses.find(c =>
      c.title?.toLowerCase().includes(key) || c.name?.toLowerCase().includes(key)
    );
    return {
      label,
      to: match ? `/coursedetail/${match._id || match.id}` : "/allcourses",
      state: match ? { course: match } : undefined,
    };
  });

  const quickLinks = [
    { label: "Home",    to: "/#hero" },
    { label: "Courses", to: "/allcourses#hero" },
    { label: "About",   to: "/about#hero" },
    { label: "Faculty", to: "/faculty#hero" },
    { label: "Contact", to: "/contact#hero" },
  ];

  const getGridTemplate = () => {
    if (isDesktop) return "1.2fr 0.8fr 0.8fr 1.3fr";
    if (isMedium)  return "1fr 1fr";
    if (isTablet)  return "1fr 1fr";
    return "1fr";
  };

  const getGap = () => {
    if (isDesktop) return "0 36px";
    if (isMedium)  return "32px 28px";
    if (isTablet)  return "28px 20px";
    return "28px 0";
  };

  const getPadding = () => {
    if (isDesktop) return "40px 32px 24px";
    if (isMedium)  return "36px 28px 20px";
    if (isTablet)  return "32px 20px 20px";
    return "28px 16px 20px";
  };

  const getBrandGridColumn = () => {
    if (isTablet) return "1 / -1";
    if (isMedium) return "1 / 2";
    return undefined;
  };

  const getContactGridColumn = () => {
    if (isTablet) return "1 / -1";
    if (isMedium) return "2 / 3";
    return undefined;
  };

  const getContactGridRow = () => {
    if (isMedium) return "1 / 3";
    return undefined;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700&family=Raleway:wght@400;500;600;700&display=swap');
        .ksa-footer { font-family: 'Raleway', sans-serif; }
        .ksa-footer a { font-family: 'Raleway', sans-serif; }
        .ksa-footer * { box-sizing: border-box; }
        @keyframes ksa-spin { to { transform: rotate(360deg); } }

        @media (max-width: 767px) and (min-width: 480px) {
          .ksa-brand-card { width: auto !important; }
          .ksa-tagline { max-width: 100% !important; }
          .ksa-brand-col { display: flex; flex-direction: row; align-items: center; gap: 24px; flex-wrap: wrap; }
          .ksa-brand-text-block { flex: 1; min-width: 180px; }
        }

        @media (max-width: 479px) {
          .ksa-brand-col { align-items: flex-start; }
          .ksa-tagline { max-width: 100% !important; font-size: 11px !important; }
          .ksa-bottom-bar { flex-direction: column !important; align-items: flex-start !important; gap: 10px !important; }
          .ksa-policy-links { flex-wrap: wrap; gap: 12px !important; }
        }

        @media (max-width: 360px) {
          .ksa-footer-main { padding: 24px 12px 16px !important; }
          .ksa-newsletter-row { flex-direction: column !important; gap: 8px !important; }
          .ksa-newsletter-btn { width: 100% !important; border-radius: 8px !important; height: 36px !important; }
        }
      `}</style>

      <footer
        className="ksa-footer"
        style={{ position: "relative", overflow: "hidden", color: "#fff" }}
      >
        <motion.div
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.15 }}
          transition={{ duration: 1.8 }}
          style={{
            position: "absolute", inset: 0,
            backgroundImage: `url(${wheel})`,
            backgroundSize: "cover", backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        />

        <div style={{
          position: "absolute", inset: 0,
          background: `linear-gradient(175deg, ${NEO.surface} 0%, ${NEO.base} 40%, ${NEO.deep} 100%)`,
        }} />

        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 80% 40% at 50% 0%, rgba(214,177,92,0.08), transparent 70%)",
        }} />

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.0, delay: 0.2 }}
          style={{
            position: "absolute", top: 0, left: 0, right: 0, height: 1.5,
            background: `linear-gradient(90deg, transparent 0%, ${NEO.gold} 50%, transparent 100%)`,
            transformOrigin: "left",
          }}
        />

        <motion.div
          className="ksa-footer-main"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerContainer}
          style={{
            position: "relative", zIndex: 10,
            maxWidth: 1200, margin: "0 auto",
            padding: getPadding(),
          }}
        >

          <div style={{
            display: "grid",
            gridTemplateColumns: getGridTemplate(),
            gap: getGap(),
            marginBottom: isSmall ? 20 : 28,
            alignItems: "start",
          }}>

            <motion.div
              className="ksa-brand-col"
              variants={fadeInUp}
              style={{
                gridColumn: getBrandGridColumn(),
                display: "flex",
                flexDirection: (isTablet) ? "row" : "column",
                alignItems: (isTablet) ? "center" : "flex-start",
                gap: isTablet ? 24 : 0,
                flexWrap: isTablet ? "wrap" : "nowrap",
              }}
            >
              <motion.div
                className="ksa-brand-card"
                whileHover={{ y: -2 }}
                style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "12px 14px", borderRadius: 14,
                  marginBottom: isTablet ? 0 : 38,
                  background: NEO.surface,
                  boxShadow: NEO.raised,
                  border: "1px solid rgba(214,177,92,0.08)",
                  width: "fit-content",
                  flexShrink: 0,
                }}
              >
                <div style={{
                  width: 42, height: 42, borderRadius: 10, flexShrink: 0,
                  background: NEO.base,
                  boxShadow: `${NEO.inset}, inset 0 0 0 1px rgba(214,177,92,0.12)`,
                  display: "grid", placeItems: "center", padding: 5,
                }}>
                  <img src={logo} alt="Vaidehi logo" style={{ width: "100%", filter: "brightness(1.1)" }} />
                </div>

                <div style={{ lineHeight: 1.2 }}>
                  <div style={{
                    fontFamily: "'Cinzel', serif",
                    fontSize: 13, fontWeight: 700,
                    letterSpacing: "0.2em", color: NEO.gold,
                    textShadow: `0 0 14px rgba(214,177,92,0.4)`,
                  }}>
                    VAIDEHI
                  </div>
                  <div style={{
                    fontSize: 8, fontWeight: 600,
                    letterSpacing: "0.26em", color: "rgba(255,255,255,0.42)",
                    textTransform: "uppercase", marginTop: 2,
                  }}>
                    Sanskrit Academy
                  </div>
                </div>
              </motion.div>

              <div
                className="ksa-brand-text-block"
                style={{ flex: isTablet ? 1 : undefined, minWidth: isTablet ? 180 : undefined }}
              >
                <p
                  className="ksa-tagline"
                  style={{
                    fontSize: 11.5, lineHeight: 1.7,
                    color: "rgba(230,210,195,0.60)",
                    letterSpacing: "0.03em",
                    maxWidth: isTablet ? "100%" : 220,
                    marginBottom: 12,
                    marginTop: 0,
                  }}
                >
                  Reviving Sanskrit's timeless wisdom through scholarly rigor,
                  authentic pedagogy, and global access.
                </p>

                <div style={{ display: "flex", gap: 8 }}>
                  {socials.map(({ Icon, href, label }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      whileHover={{ scale: 1.12, y: -2 }}
                      whileTap={{ scale: 0.94 }}
                      style={{
                        width: 34, height: 34, borderRadius: "50%",
                        background: NEO.surface,
                        boxShadow: NEO.raisedSm,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        border: "1px solid rgba(214,177,92,0.12)",
                        textDecoration: "none",
                        transition: "box-shadow 0.2s",
                      }}
                      onMouseEnter={e => {
                        e.currentTarget.style.boxShadow = `${NEO.insetSm}, ${NEO.goldGlow}`;
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.boxShadow = NEO.raisedSm;
                      }}
                    >
                      <Icon size={13} color={NEO.gold} />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <SectionHeading>Quick Links</SectionHeading>
              <ul style={{ margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                {quickLinks.map(({ label, to }) => (
                  <FooterLink key={label} to={to}>{label}</FooterLink>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <SectionHeading>Courses</SectionHeading>
              <ul style={{ margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 14 }}>
                {courseLinks.map(({ label, to, state }) => (
                  <FooterLink key={label} to={to} state={state}>{label}</FooterLink>
                ))}
              </ul>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              style={{
                gridColumn: getContactGridColumn(),
                gridRow: getContactGridRow(),
              }}
            >
              <SectionHeading>Stay Connected</SectionHeading>

              <div style={{ display: "flex", flexDirection: "column", gap: 5, marginBottom: 10 }}>
                <ContactRow icon={MapPin} href={mapUrl}>
                  Kadi, Mehsana, Gujarat, India
                </ContactRow>
                <ContactRow icon={Mail} href="mailto:ksacademy@gmail.com">
                  ksacademy@gmail.com
                </ContactRow>
                <ContactRow icon={Phone} href="tel:+917567223072">
                  +91 75672 23072
                </ContactRow>
              </div>

              <motion.div
                whileHover={{ y: -1 }}
                style={{
                  background: NEO.surface,
                  boxShadow: NEO.raised,
                  borderRadius: 14,
                  padding: "12px 14px",
                  border: "1px solid rgba(214,177,92,0.1)",
                }}
              >
                <div style={{
                  fontSize: 9, fontWeight: 700, letterSpacing: "0.2em",
                  color: "rgba(214,177,92,0.55)", textTransform: "uppercase", marginBottom: 8,
                }}>
                  Newsletter
                </div>

                <div
                  className="ksa-newsletter-row"
                  style={{ display: "flex", alignItems: "center", gap: 8 }}
                >
                  <div style={{
                    flex: 1, borderRadius: 50,
                    background: NEO.base, boxShadow: NEO.inset,
                    border: `1px solid ${error ? "rgba(240,80,60,0.4)" : "rgba(214,177,92,0.1)"}`,
                    display: "flex", alignItems: "center", padding: "0 12px",
                    transition: "border-color 0.2s",
                  }}>
                    <input
                      type="email"
                      placeholder="Your email address"
                      value={email}
                      onChange={e => { setEmail(e.target.value); setSent(false); setError(""); }}
                      onKeyPress={e => e.key === "Enter" && submitEmail()}
                      disabled={isSubmitting}
                      style={{
                        flex: 1, background: "transparent", border: "none", outline: "none",
                        fontSize: 11, color: "rgba(230,210,195,0.9)",
                        fontFamily: "'Raleway', sans-serif", letterSpacing: "0.03em",
                        padding: "8px 0",
                        WebkitTextSizeAdjust: "100%",
                      }}
                    />
                  </div>

                  <motion.button
                    className="ksa-newsletter-btn"
                    onClick={submitEmail}
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.94 }}
                    style={{
                      width: 34, height: 34, borderRadius: "50%", flexShrink: 0,
                      background: `linear-gradient(135deg, #e0be6a, #c49a38 50%, #d6b15c)`,
                      boxShadow: `${NEO.raisedSm}, ${NEO.goldGlow}`,
                      border: "none", cursor: "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      transition: "box-shadow 0.2s",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.boxShadow = NEO.insetSm; }}
                    onMouseLeave={e => { e.currentTarget.style.boxShadow = `${NEO.raisedSm}, ${NEO.goldGlow}`; }}
                    aria-label="Subscribe to newsletter"
                  >
                    {isSubmitting
                      ? <div style={{
                          width: 12, height: 12, borderRadius: "50%",
                          border: "2px solid #2e0d09", borderTopColor: "transparent",
                          animation: "ksa-spin 0.7s linear infinite",
                        }} />
                      : <Send size={12} color="#2e0d09" />
                    }
                  </motion.button>
                </div>

                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      style={{
                        marginTop: 6, fontSize: 10, fontWeight: 700,
                        color: "rgba(240,130,110,0.9)", letterSpacing: "0.03em",
                      }}
                    >
                      ⚠ {error}
                    </motion.div>
                  )}
                  {sent && !error && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      style={{
                        marginTop: 6, fontSize: 10, fontWeight: 700,
                        color: NEO.gold, letterSpacing: "0.03em",
                      }}
                    >
                      ✓ Subscribed successfully!
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>

          </div>

          <div style={{
            height: 1,
            background: `linear-gradient(90deg, transparent, rgba(214,177,92,0.2), transparent)`,
            marginBottom: 16,
          }} />

          <motion.div
            className="ksa-bottom-bar"
            variants={fadeInUp}
            style={{
              display: "flex",
              flexWrap: "wrap",
              flexDirection: isMobile ? "column" : "row",
              alignItems: isMobile ? "flex-start" : "center",
              justifyContent: "space-between",
              gap: isMobile ? "10px" : "8px 20px",
            }}
          >
            <p style={{ fontSize: 10.5, color: "rgba(255,255,255,0.4)", letterSpacing: "0.03em", margin: 0 }}>
              © {year} Vaidehi Sanskrit Academy.{" "}
              <span style={{ color: "rgba(214,177,92,0.4)" }}>All Wisdom Reserved.</span>
            </p>

            <p style={{ fontSize: 10.5, color: "rgba(255,255,255,0.28)", margin: 0 }}>
              Designed & Developed by{" "}
              <a
                href="https://www.athenura.in/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "rgba(214,177,92,0.55)", fontWeight: 700,
                  textDecoration: "none", transition: "color 0.2s",
                }}
                onMouseEnter={e => { e.currentTarget.style.color = NEO.gold; }}
                onMouseLeave={e => { e.currentTarget.style.color = "rgba(214,177,92,0.55)"; }}
              >
                Athenura India Private Limited
              </a>
            </p>

            <div
              className="ksa-policy-links"
              style={{ display: "flex", gap: 16, flexWrap: "wrap" }}
            >
              {["Privacy", "Terms", "Cookies"].map(item => (
                <Link
                  key={item}
                  to={`/${item.toLowerCase()}`}
                  style={{
                    fontSize: 10.5, fontWeight: 600,
                    color: "rgba(255,255,255,0.38)", textDecoration: "none",
                    letterSpacing: "0.06em", transition: "color 0.2s",
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = NEO.gold; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.38)"; }}
                >
                  {item}
                </Link>
              ))}
            </div>
          </motion.div>

        </motion.div>
      </footer>
    </>
  );
}