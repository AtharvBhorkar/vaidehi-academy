import { useState } from "react";
import { motion } from "framer-motion";
import { Cookie, Info } from "lucide-react";
import SEO from "../components/SEO";
import cookieimg from "../assets/cookieimg.webp";

const pageFade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6 } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const rise = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const HERO_IMG =
  "https://i.pinimg.com/736x/a7/77/1e/a7771ef857ddb21c2e277bd47d5a4cc8.jpg";

export default function CookiePolicy() {
  const GoldenDivider = () => (
    <div className="flex items-center gap-3 mb-6">
      <div
        style={{
          height: "1px",
          flex: 1,
          background: "linear-gradient(to right, #d6b25e, transparent)",
        }}
      />
      <svg width="28" height="16" viewBox="0 0 36 20" fill="none">
        <circle cx="18" cy="10" r="3" fill="#d6b25e" />
        <circle cx="18" cy="10" r="5.5" stroke="#d6b25e" strokeWidth="0.8" fill="none" />
        <line x1="1" y1="10" x2="8" y2="10" stroke="#d6b25e" strokeWidth="1" strokeLinecap="round" />
        <line x1="28" y1="10" x2="35" y2="10" stroke="#d6b25e" strokeWidth="1" strokeLinecap="round" />
        <circle cx="3" cy="10" r="1" fill="#d6b25e" />
        <circle cx="33" cy="10" r="1" fill="#d6b25e" />
      </svg>
      <div
        style={{
          height: "1px",
          flex: 1,
          background: "linear-gradient(to left, #d6b25e, transparent)",
        }}
      />
    </div>
  );

  return (
    <motion.section
      variants={pageFade}
      initial="hidden"
      animate="visible"
      className="min-h-screen bg-[#FBF4E2] py-10 mb-[-70px]"
    >
      <SEO
        title="Cookie Policy | Vaidehi Sanskrit Academy by Graphura India"
        description="Learn how Vaidehi Sanskrit Academy, a venture of Graphura India Private Limited, uses cookies and how you can control them."
        canonicalPath="/cookies"
        og={{ type: "website" }}
        keywords={[
          "Cookie Policy",
          "Vaidehi Academy cookies",
          "Graphura India Private Limited privacy",
          "Website tracking policy",
        ]}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: "Cookie Policy",
            description:
              "Learn how Vaidehi Sanskrit Academy uses cookies and how you can control them.",
            url:
              (typeof window !== "undefined" ? window.location.origin : "") +
              "/cookies",
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item:
                  (typeof window !== "undefined" ? window.location.origin : "") +
                  "/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Cookie Policy",
                item:
                  (typeof window !== "undefined" ? window.location.origin : "") +
                  "/cookies",
              },
            ],
          },
        ]}
      />

      <div className="flex justify-center px-3 sm:px-5">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative h-44 sm:h-60 lg:h-72 w-full max-w-[98vw] overflow-hidden rounded-3xl group"
        >
          <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out scale-110 group-hover:scale-100"
            style={{ backgroundImage: `url(${HERO_IMG})` }}
          />
          <div
            className="absolute inset-0"
            style={{ backgroundColor: "rgba(90,54,38,0.68)" }}
          />
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-4">
            <h1 className="text-3xl md:text-5xl font-serif font-bold drop-shadow-lg mb-4">
              Cookie Policy
            </h1>
            <div className="flex items-center justify-center gap-2 mb-4">
              <div
                style={{
                  height: "1px",
                  width: "60px",
                  background: "linear-gradient(to right, transparent, #d6b25e)",
                }}
              />
              <svg width="36" height="20" viewBox="0 0 36 20" fill="none">
                <circle cx="18" cy="10" r="3.5" fill="#d6b25e" />
                <circle cx="18" cy="10" r="6.5" stroke="#d6b25e" strokeWidth="0.8" fill="none" />
                <line x1="1" y1="10" x2="9" y2="10" stroke="#d6b25e" strokeWidth="1.2" strokeLinecap="round" />
                <line x1="27" y1="10" x2="35" y2="10" stroke="#d6b25e" strokeWidth="1.2" strokeLinecap="round" />
                <circle cx="4" cy="10" r="1.3" fill="#d6b25e" />
                <circle cx="32" cy="10" r="1.3" fill="#d6b25e" />
              </svg>
              <div
                style={{
                  height: "1px",
                  width: "60px",
                  background: "linear-gradient(to left, transparent, #d6b25e)",
                }}
              />
            </div>
            <p className="text-xs sm:text-sm tracking-widest opacity-90 font-semibold uppercase">
              How we use cookies and protect your privacy
            </p>
          </div>
        </motion.div>
      </div>

      <div className="px-4 sm:px-6 lg:px-16 py-10 sm:py-14">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          whileHover={{ boxShadow: "0 30px 80px rgba(0,0,0,0.15)" }}
          className="relative rounded-[2.5rem] overflow-hidden"
        >
          <motion.div
            initial={{ scale: 1.05 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${cookieimg})` }}
          />
          <div className="absolute inset-0 bg-[#fdf7ec]/82" />

          <motion.div
            className="relative z-10 p-6 sm:p-10 lg:p-14 space-y-10 sm:space-y-14"
            variants={stagger}
          >
            <motion.section variants={rise}>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-[#7b2d1f] mb-8">
                Wisdom & Digital Privacy
              </h2>
              <p className="text-base sm:text-lg md:text-xl leading-relaxed text-[#5f4334]">
                We preserve sacred learning traditions while embracing responsible
                digital practices—protecting your privacy at every step.
              </p>
            </motion.section>
            <motion.section variants={rise}>
              <GoldenDivider />
              <h3 className="flex gap-3 items-center text-xl sm:text-2xl font-semibold text-[#7b2d1f] mb-6">
                <Cookie className="w-5 h-5 sm:w-6 sm:h-6" /> What are cookies?
              </h3>
              <p className="text-base sm:text-lg text-[#5f4334]">
                Cookies help maintain sessions, preferences, and platform security
                during your learning journey.
              </p>
            </motion.section>

            <motion.section variants={rise}>
              <GoldenDivider />
              <h3 className="flex gap-3 items-center text-xl sm:text-2xl font-semibold text-[#7b2d1f] mb-4">
                <Info className="w-5 h-5 sm:w-6 sm:h-6" /> Why we use cookies
              </h3>
              <ul className="list-disc pl-5 sm:pl-6 space-y-2 sm:space-y-3 text-base sm:text-lg text-[#5f4334]">
                <li>Secure course access</li>
                <li>Saved learning preferences</li>
                <li>Academic quality improvement</li>
                <li>Institutional updates</li>
              </ul>
            </motion.section>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}