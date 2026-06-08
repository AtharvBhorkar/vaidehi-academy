import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Download,
  ExternalLink,
  CheckCircle2,
  BadgeCheck,
  Shield,
  Calendar,
  Hash,
  Medal,
  Star,
  FileCheck,
  Sparkles,
  Eye,
  Copy,
  Share2,
  QrCode,
  Verified,
  Globe,
  Fingerprint,
  Lock,
  Diamond,
} from "lucide-react";
import { getProfileCertificates } from "../../lib/api";
import logo from "../../assets/logo-bgremove.webp";

const CERT_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Cinzel:wght@400;600;700;900&family=Crimson+Pro:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Inter:wght@300;400;500;600&display=swap');

  :root {
    --bg:       #F6F0E6;
    --surface:  #FBF8F2;
    --surface2: #F2E8DA;
    --surface3: #EDE3D4;
    --accent:   #74271E;
    --accent2:  #9B3A28;
    --accent3:  #5A1D16;
    --gold:     #C9A050;
    --gold-lt:  #E5C887;
    --gold-dk:  #A8823A;
    --text:     #2A211D;
    --text-light: #4A3B33;
    --muted:    #75675F;
    --success:  #2E7D52;
    --info:     #2A6F8F;
    --warning:  #C97E2A;
    --sh-dark:  rgba(170, 150, 130, 0.35);
    --sh-dark-strong: rgba(140, 120, 100, 0.45);
    --sh-light: rgba(255, 255, 255, 0.98);
    --sh-light-soft: rgba(255, 255, 255, 0.85);
    --glow-gold: rgba(201, 160, 80, 0.25);
    --glow-accent: rgba(116, 39, 30, 0.2);
  }
.cert-page {
    min-height: 100vh;
    background: transparent;
    font-family: 'Crimson Pro', Georgia, serif;
    color: var(--text);
    position: relative;
    overflow-x: hidden;
  }

  /* Animated background grain */
  .cert-page::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image: 
      radial-gradient(ellipse at 25% 15%, rgba(201,160,80,0.08) 0%, transparent 50%),
      radial-gradient(ellipse at 85% 70%, rgba(116,39,30,0.06) 0%, transparent 60%),
      repeating-linear-gradient(45deg, rgba(0,0,0,0.01) 0px, rgba(0,0,0,0.01) 2px, transparent 2px, transparent 8px);
    pointer-events: none;
    z-index: 0;
    animation: grainShift 20s ease infinite;
  }

  @keyframes grainShift {
    0%, 100% { background-position: 0% 0%; }
    50% { background-position: 100% 100%; }
  }

  /* Floating orbs */
  .floating-orb {
    position: fixed;
    border-radius: 50%;
    background: radial-gradient(circle at 30% 30%, rgba(201,160,80,0.12), transparent);
    filter: blur(60px);
    pointer-events: none;
    z-index: 0;
  }

  /* ── Advanced Neomorphic Classes ── */
  .neomorphic-card {
    background: var(--surface);
    border-radius: 48px;
    box-shadow:
      18px 18px 36px var(--sh-dark),
      -12px -12px 28px var(--sh-light),
      inset 2px 2px 4px rgba(255,255,255,0.8),
      inset -1px -1px 2px rgba(170,150,130,0.1);
    transition: all 0.45s cubic-bezier(0.2, 0.9, 0.4, 1.1);
    position: relative;
    backdrop-filter: blur(2px);
  }

  .neomorphic-card::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 48px;
    background: radial-gradient(circle at 70% 20%, rgba(255,255,255,0.3) 0%, transparent 70%);
    opacity: 0;
    transition: opacity 0.4s ease;
    pointer-events: none;
  }

  .neomorphic-card:hover::after {
    opacity: 0.5;
  }

  .neomorphic-card:hover {
    box-shadow:
      24px 24px 48px var(--sh-dark),
      -16px -16px 32px var(--sh-light),
      inset 2px 2px 4px rgba(255,255,255,0.9),
      0 0 0 2px rgba(201,160,80,0.2);
    transform: translateY(-8px) scale(1.01);
  }

  .neomorphic-pill {
    background: var(--surface);
    border-radius: 100px;
    box-shadow:
      6px 6px 14px var(--sh-dark),
      -6px -6px 14px var(--sh-light),
      inset 1px 1px 2px rgba(255,255,255,0.9);
  }

  .neomorphic-button {
    background: var(--surface);
    border-radius: 28px;
    box-shadow:
      10px 10px 24px var(--sh-dark),
      -8px -8px 20px var(--sh-light),
      inset 1px 1px 2px rgba(255,255,255,0.9);
    transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1);
    border: none;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  
  .neomorphic-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
    transition: left 0.5s ease;
  }
  
  .neomorphic-button:hover::before {
    left: 100%;
  }
  
  .neomorphic-button:hover {
    box-shadow:
      14px 14px 32px var(--sh-dark),
      -12px -12px 28px var(--sh-light),
      0 0 0 2px var(--glow-gold);
    transform: translateY(-3px) scale(1.02);
  }
  
  .neomorphic-button:active {
    box-shadow:
      inset 8px 8px 18px var(--sh-dark),
      inset -8px -8px 18px var(--sh-light);
    transform: scale(0.98);
  }

  .neomorphic-inset {
    background: linear-gradient(145deg, var(--surface2), var(--surface3));
    border-radius: 24px;
    box-shadow:
      inset 8px 8px 18px rgba(150, 130, 110, 0.35),
      inset -6px -6px 14px rgba(255, 255, 255, 0.95);
  }

  .neomorphic-badge {
    background: linear-gradient(145deg, #E8D2A8, #D4B67A);
    border-radius: 60px;
    box-shadow:
      4px 4px 10px rgba(140,100,30,0.4),
      -3px -3px 8px rgba(255,240,195,0.9),
      inset 1px 1px 2px rgba(255,255,255,0.7);
    color: #3D2800;
    font-family: 'Cinzel', serif;
    font-size: 9px;
    letter-spacing: 0.15em;
    font-weight: 800;
    text-transform: uppercase;
    padding: 7px 16px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .neomorphic-modal {
    background: rgba(251, 248, 242, 0.98);
    backdrop-filter: blur(12px);
    border-radius: 56px;
    box-shadow:
      32px 32px 64px rgba(140, 120, 100, 0.5),
      -24px -24px 48px rgba(255, 255, 255, 0.98),
      inset 2px 2px 4px rgba(255,255,255,0.9);
    border: 1px solid rgba(201,160,80,0.15);
  }

  /* Enhanced Medallion */
  .cert-medallion {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, #F0DCA8, #C9A050 45%, #A8823A);
    box-shadow:
      12px 12px 28px rgba(100,70,20,0.5),
      -10px -10px 24px rgba(255,240,180,0.9),
      inset 3px 3px 6px rgba(255,255,255,0.7),
      inset -2px -2px 5px rgba(0,0,0,0.15);
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: all 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1);
  }
  
  .cert-medallion:hover {
    transform: rotate(12deg) scale(1.08);
    box-shadow:
      16px 16px 34px rgba(100,70,20,0.55),
      -12px -12px 28px rgba(255,240,180,0.95);
  }

  .medallion-inner {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: radial-gradient(circle at 40% 38%, #8B3A28, #4A1510);
    box-shadow:
      inset 3px 3px 8px rgba(255,150,100,0.25),
      inset -3px -3px 6px rgba(0,0,0,0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #E5C887;
  }

  /* Enhanced Verification Seal */
  .verify-seal {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 20px;
    border-radius: 60px;
    background: linear-gradient(145deg, var(--surface2), var(--surface));
    box-shadow:
      inset 4px 4px 10px rgba(180,160,140,0.45),
      inset -4px -4px 10px rgba(255,255,255,0.9);
    color: var(--success);
    font-family: 'Cinzel', serif;
    font-size: 10px;
    letter-spacing: 0.12em;
    font-weight: 700;
    backdrop-filter: blur(2px);
  }

  /* Enhanced Grade Panel */
  .grade-panel {
    background: linear-gradient(145deg, #74271E, #9B3A28);
    border-radius: 28px;
    box-shadow:
      8px 8px 20px rgba(116,39,30,0.5),
      -6px -6px 16px rgba(255,255,255,0.8),
      inset 2px 2px 4px rgba(255,200,160,0.25);
    position: relative;
    overflow: hidden;
    padding: 18px 24px;
  }
  
  .grade-panel::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
    animation: rotateGlow 12s linear infinite;
  }
  
  @keyframes rotateGlow {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  /* Enhanced Download Button */
  .dl-button {
    height: 60px;
    border-radius: 30px;
    background: linear-gradient(145deg, #74271E, #8B3025);
    color: #FBF8F2;
    font-family: 'Cinzel', serif;
    font-size: 13px;
    font-weight: 700;
    letter-spacing: 0.12em;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    width: 100%;
    box-shadow:
      8px 8px 22px rgba(116,39,30,0.5),
      -6px -6px 16px rgba(255,255,255,0.85),
      inset 1px 1px 2px rgba(255,180,140,0.3);
    transition: all 0.35s cubic-bezier(0.2, 0.9, 0.4, 1.1);
    position: relative;
    overflow: hidden;
  }
  
  .dl-button::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
    transition: left 0.6s ease;
  }
  
  .dl-button:hover::before {
    left: 100%;
  }
  
  .dl-button:hover {
    box-shadow:
      14px 14px 32px rgba(116,39,30,0.6),
      -8px -8px 22px rgba(255,255,255,0.9),
      0 0 0 2px rgba(201,160,80,0.4);
    transform: translateY(-3px) scale(1.02);
  }
  
  .dl-button:active {
    transform: scale(0.98);
    box-shadow:
      inset 6px 6px 14px rgba(0,0,0,0.3),
      inset -4px -4px 8px rgba(255,255,255,0.1);
  }

  /* Card Frame Enhancements */
  .card-frame {
    position: absolute;
    inset: 14px;
    border-radius: 38px;
    border: 1px solid rgba(201,160,80,0.25);
    pointer-events: none;
  }
  
  .card-frame::before,
  .card-frame::after {
    content: '';
    position: absolute;
    width: 28px;
    height: 28px;
    border-color: rgba(201,160,80,0.6);
    border-style: solid;
    transition: all 0.3s ease;
  }
  
  .neomorphic-card:hover .card-frame::before {
    width: 34px;
    height: 34px;
    border-color: rgba(201,160,80,0.9);
  }
  
  .neomorphic-card:hover .card-frame::after {
    width: 34px;
    height: 34px;
    border-color: rgba(201,160,80,0.9);
  }
  
  .card-frame::before {
    top: -1px; left: -1px;
    border-width: 2px 0 0 2px;
    border-radius: 6px 0 0 0;
  }
  
  .card-frame::after {
    bottom: -1px; right: -1px;
    border-width: 0 2px 2px 0;
    border-radius: 0 0 6px 0;
  }
  
  .card-frame-tr,
  .card-frame-bl {
    position: absolute;
    width: 28px;
    height: 28px;
    border-color: rgba(201,160,80,0.6);
    border-style: solid;
    pointer-events: none;
    transition: all 0.3s ease;
  }
  
  .neomorphic-card:hover .card-frame-tr,
  .neomorphic-card:hover .card-frame-bl {
    width: 34px;
    height: 34px;
    border-color: rgba(201,160,80,0.9);
  }
  
  .card-frame-tr {
    top: 13px; right: 13px;
    border-width: 2px 2px 0 0;
    border-radius: 0 6px 0 0;
  }
  
  .card-frame-bl {
    bottom: 13px; left: 13px;
    border-width: 0 0 2px 2px;
    border-radius: 0 0 0 6px;
  }

  /* Divider Enhancements */
  .divider-gold {
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(201,160,80,0.6), var(--gold), rgba(201,160,80,0.6), transparent);
    margin: 18px 0;
  }

  /* Typography Enhancements */
  .label-cinzel {
    font-family: 'Cinzel', serif;
    font-size: 11px;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--gold-dk);
    font-weight: 700;
  }
  
  .title-garamond {
    font-family: 'Cormorant Garamond', serif;
  }

  /* Enhanced Loading Skeleton */
  .cert-shimmer {
    background: linear-gradient(
      110deg,
      var(--surface2) 0%,
      var(--surface) 35%,
      var(--surface2) 70%,
      var(--surface) 100%
    );
    background-size: 300% 100%;
    animation: cert-shimmer 2.2s ease-in-out infinite;
    border-radius: 48px;
  }
  
  @keyframes cert-shimmer {
    0%   { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }

  /* Enhanced Modal Backdrop */
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(42,33,29,0.75);
    backdrop-filter: blur(18px);
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }

  .modal-close-btn {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: var(--surface);
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow:
      6px 6px 14px var(--sh-dark),
      -6px -6px 14px var(--sh-light),
      inset 1px 1px 2px rgba(255,255,255,0.9);
    color: var(--muted);
    transition: all 0.3s ease;
    flex-shrink: 0;
  }
  
  .modal-close-btn:hover {
    transform: scale(1.08) rotate(90deg);
    color: var(--accent);
    box-shadow:
      8px 8px 18px var(--sh-dark),
      -8px -8px 18px var(--sh-light);
  }

  /* Preview Certificate Frame Enhancements */
  .preview-cert-frame {
    border-radius: 32px;
    background: linear-gradient(145deg, var(--surface2), var(--surface3));
    box-shadow:
      inset 8px 8px 20px rgba(170,150,130,0.5),
      inset -8px -8px 20px rgba(255,255,255,0.95);
    padding: 36px;
  }

  /* Enhanced OM Watermark */
  .om-watermark {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 200px;
    font-family: serif;
    color: var(--gold);
    opacity: 0.04;
    user-select: none;
    pointer-events: none;
    line-height: 1;
    transition: opacity 0.3s ease;
  }
  
  .neomorphic-card:hover .om-watermark {
    opacity: 0.07;
  }

  /* Floating Medal Animation */
  @keyframes float-medal {
    0%, 100% { transform: translateY(0px) rotate(0deg); }
    25% { transform: translateY(-8px) rotate(2deg); }
    75% { transform: translateY(4px) rotate(-1deg); }
  }
  
  .float-medal {
    animation: float-medal 5s ease-in-out infinite;
  }

  /* Action Icon Button */
  .action-icon-btn {
    width: 48px;
    height: 48px;
    border-radius: 24px;
    background: var(--surface);
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow:
      5px 5px 12px var(--sh-dark),
      -5px -5px 12px var(--sh-light),
      inset 1px 1px 1px rgba(255,255,255,0.9);
    color: var(--gold-dk);
    transition: all 0.3s ease;
    flex-shrink: 0;
  }
  
  .action-icon-btn:hover {
    transform: translateY(-2px);
    color: var(--accent);
    box-shadow:
      8px 8px 18px var(--sh-dark),
      -8px -8px 18px var(--sh-light),
      0 0 0 2px var(--glow-gold);
  }
  
  .action-icon-btn:active {
    transform: scale(0.95);
    box-shadow:
      inset 4px 4px 10px var(--sh-dark),
      inset -4px -4px 10px var(--sh-light);
  }

  /* Toast Notification */
  .toast-notification {
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: linear-gradient(145deg, var(--surface), var(--surface2));
    border-radius: 60px;
    padding: 12px 24px;
    display: flex;
    align-items: center;
    gap: 12px;
    box-shadow:
      12px 12px 28px var(--sh-dark),
      -8px -8px 20px var(--sh-light);
    z-index: 200;
    font-family: 'Inter', sans-serif;
    font-size: 14px;
    font-weight: 500;
    color: var(--success);
    border: 1px solid rgba(46,125,82,0.2);
    backdrop-filter: blur(8px);
  }

  /* Filter Bar */
  .filter-bar {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    justify-content: center;
    margin-bottom: 40px;
  }
  
  .filter-chip {
    padding: 8px 20px;
    border-radius: 40px;
    background: var(--surface);
    font-family: 'Inter', sans-serif;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-light);
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow:
      3px 3px 8px var(--sh-dark),
      -3px -3px 8px var(--sh-light);
    border: none;
  }
  
  .filter-chip.active {
    background: linear-gradient(145deg, var(--gold), var(--gold-dk));
    color: white;
    box-shadow:
      4px 4px 12px rgba(140,100,30,0.4),
      -3px -3px 8px rgba(255,240,195,0.7);
  }
  
  .filter-chip:hover {
    transform: translateY(-2px);
    box-shadow:
      6px 6px 14px var(--sh-dark),
      -5px -5px 12px var(--sh-light);
  }

  /* Scrollbar Styling */
  .no-scrollbar::-webkit-scrollbar { display: none; }
  .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
  
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  
  ::-webkit-scrollbar-track {
    background: var(--surface2);
    border-radius: 10px;
  }
  
  ::-webkit-scrollbar-thumb {
    background: var(--gold);
    border-radius: 10px;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: var(--accent);
  }

  /* Responsive */
  @media (max-width: 768px) {
    .neomorphic-card {
      border-radius: 32px;
      padding: 20px !important;
    }
    .cert-medallion {
      width: 60px;
      height: 60px;
    }
    .medallion-inner {
      width: 42px;
      height: 42px;
    }
    .grade-panel {
      padding: 12px 16px;
    }
    .grade-panel .title-garamond {
      font-size: 28px !important;
    }
    .preview-cert-frame {
      padding: 20px;
    }
  }
`;
const LoadingState = () => (
  <div className="cert-page" style={{ background: "transparent" }}>
    <div className="floating-orb" style={{ width: 300, height: 300, top: '10%', left: '-5%' }} />
    <div className="floating-orb" style={{ width: 400, height: 400, bottom: '5%', right: '-10%' }} />
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px", position: "relative", zIndex: 1 }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <div className="cert-shimmer" style={{ width: 200, height: 30, margin: "0 auto 16px", borderRadius: 40 }} />
        <div className="cert-shimmer" style={{ width: 300, height: 20, margin: "0 auto", borderRadius: 20 }} />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 32 }}>
        {[1, 2, 3].map((i) => (
          <div key={i} className="cert-shimmer" style={{ height: 520, borderRadius: 48 }} />
        ))}
      </div>
    </div>
  </div>
);

const EmptyState = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    style={{ maxWidth: 560, margin: "0 auto", padding: "60px 16px" }}
  >
    <div className="neomorphic-card" style={{ padding: "64px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}>
      <div className="om-watermark" style={{ fontSize: 280, opacity: 0.03 }}>ॐ</div>

      <motion.div
        className="float-medal"
        style={{ marginBottom: 32 }}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <svg width="130" height="130" viewBox="0 0 130 130" style={{ margin: "0 auto", display: "block" }}>
          <circle cx="65" cy="65" r="60" fill="none" stroke="rgba(201,160,80,0.2)" strokeWidth="1.5" />
          <circle cx="65" cy="65" r="48" fill="none" stroke="rgba(201,160,80,0.3)" strokeWidth="1.5" />
          <circle cx="65" cy="65" r="36" fill="rgba(201,160,80,0.05)" stroke="rgba(201,160,80,0.5)" strokeWidth="1.5" />
          <circle cx="65" cy="65" r="24" fill="none" stroke="rgba(201,160,80,0.6)" strokeWidth="1" strokeDasharray="4 4" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((d, i) => (
            <line key={i} x1="65" y1="65"
              x2={65 + 58 * Math.cos(d * Math.PI / 180)}
              y2={65 + 58 * Math.sin(d * Math.PI / 180)}
              stroke="rgba(201,160,80,0.15)" strokeWidth="0.8" />
          ))}
          <text x="65" y="75" textAnchor="middle" fill="rgba(201,160,80,0.6)" fontSize="32" fontFamily="serif">ॐ</text>
        </svg>
      </motion.div>

      <h2
        className="title-garamond"
        style={{ fontSize: 38, fontWeight: 800, color: "var(--text)", marginBottom: 16, lineHeight: 1.2 }}
      >
        No Certificates Yet
      </h2>
      <div className="divider-gold" style={{ width: 80, margin: "0 auto 20px" }} />
      <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.8, marginBottom: 40, fontStyle: "italic" }}>
        Complete your first course to receive a prestigious<br />
        certificate from Vaidehi Sanskrit Academy.
      </p>

      <Link to="/allcourses" style={{ textDecoration: "none" }}>
        <motion.div
          whileHover={{ scale: 1.03, y: -3 }}
          whileTap={{ scale: 0.97 }}
          className="dl-button"
          style={{ display: "inline-flex", width: "auto", padding: "0 40px" }}
        >
          <ExternalLink size={18} />
          <span>Explore Courses</span>
        </motion.div>
      </Link>
    </div>
  </motion.div>
);

const Toast = ({ message, icon, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <motion.div
      className="toast-notification"
      initial={{ opacity: 0, x: 100, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.9 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    >
      {icon}
      <span>{message}</span>
    </motion.div>
  );
};

const PreviewModal = ({ cert, onClose, onDownload, logo }) => {
  const [copySuccess, setCopySuccess] = useState(false);

  const handleCopyId = () => {
    navigator.clipboard.writeText(cert.certificateId || cert.id || '');
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="modal-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="neomorphic-modal no-scrollbar"
          style={{ maxWidth: 680, width: "100%", maxHeight: "90vh", overflowY: "auto" }}
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 30 }}
          transition={{ type: "spring", stiffness: 350, damping: 28 }}
          onClick={(e) => e.stopPropagation()}
        >
          <div
            style={{
              padding: "28px 32px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid rgba(201,160,80,0.2)",
            }}
          >
            <div>
              <p className="label-cinzel" style={{ marginBottom: 6, color: "var(--gold)" }}>Pramāṇa-Patra</p>
              <h3
                className="title-garamond"
                style={{ fontSize: 28, fontWeight: 800, color: "var(--accent)", lineHeight: 1.2 }}
              >
                Certificate Preview
              </h3>
            </div>
            <button className="modal-close-btn" onClick={onClose}>
              <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div style={{ padding: "32px" }}>
            <div className="preview-cert-frame">
              <div style={{ position: "relative", textAlign: "center" }}>
                <div style={{ fontSize: 100, fontFamily: "serif", color: "var(--gold)", opacity: 0.08, position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", userSelect: "none" }}>ॐ</div>

                <motion.div
                  style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <div
                    style={{
                      width: 90, height: 90, borderRadius: "50%",
                      background: "radial-gradient(circle at 35% 35%, #E5C887, #C9A050 50%, #9B6A18)",
                      boxShadow: "8px 8px 20px rgba(140,100,30,0.5), -6px -6px 16px rgba(255,240,180,0.8), inset 3px 3px 6px rgba(255,255,255,0.5)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 66, height: 66, borderRadius: "50%",
                        background: "#74271E",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        overflow: "hidden",
                        boxShadow: "inset 0 0 0 2px rgba(255,255,255,0.3)",
                      }}
                    >
                      <img src={logo} alt="VSA" style={{ width: 60, height: 60, borderRadius: "50%", objectFit: "cover" }} />
                    </div>
                  </div>
                </motion.div>

                <p className="label-cinzel" style={{ marginBottom: 8, color: "var(--gold-dk)" }}>Vaidehi Sanskrit Academy</p>
                <div className="divider-gold" style={{ width: 120, margin: "0 auto" }} />

                <h4
                  className="title-garamond"
                  style={{ fontSize: 32, fontWeight: 800, color: "var(--accent)", margin: "20px 0 6px", lineHeight: 1.2 }}
                >
                  {cert.title}
                </h4>
                <p style={{ fontFamily: "Cormorant Garamond, serif", fontStyle: "italic", color: "var(--gold)", fontSize: 20, marginBottom: 24 }}>
                  {cert.sanskritTitle || "प्रमाण-पत्रम्"}
                </p>

                <div className="grade-panel" style={{ marginBottom: 24, display: "inline-block", minWidth: 240 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
                    <Star size={18} style={{ color: "#E5C887", fill: "#E5C887" }} />
                    <span style={{ fontFamily: "Cinzel, serif", fontSize: 11, letterSpacing: "0.15em", color: "rgba(255,255,255,0.7)" }}>GRADE ACHIEVED</span>
                    <Star size={18} style={{ color: "#E5C887", fill: "#E5C887" }} />
                  </div>
                  <div
                    className="title-garamond"
                    style={{ fontSize: 52, fontWeight: 800, color: "#E5C887", lineHeight: 1.1, textShadow: "0 2px 12px rgba(0,0,0,0.4)" }}
                  >
                    {cert.grade || "A+"}
                  </div>
                </div>

                <div className="neomorphic-inset" style={{ padding: "20px 24px", marginBottom: 28 }}>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
                    <div>
                      <p className="label-cinzel" style={{ marginBottom: 6 }}>Issued</p>
                      <p style={{ fontFamily: "Crimson Pro, serif", fontSize: 15, color: "var(--text)", fontWeight: 600 }}>{cert.date}</p>
                    </div>
                    <div>
                      <p className="label-cinzel" style={{ marginBottom: 6 }}>Cert ID</p>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <p style={{ fontFamily: "monospace", fontSize: 13, color: "var(--muted)", letterSpacing: "0.05em" }}>
                          {cert.certificateId?.slice(-12).toUpperCase()}
                        </p>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={handleCopyId}
                          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--gold)" }}
                        >
                          <Copy size={14} />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>

                {copySuccess && (
                  <div style={{ marginBottom: 16, fontSize: 12, color: "var(--success)" }}>✓ Copied to clipboard</div>
                )}

                <div style={{ display: "flex", gap: 12 }}>
                  <motion.button
                    className="dl-button"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => { onDownload(cert); onClose(); }}
                    style={{ flex: 1 }}
                  >
                    <Download size={18} />
                    <span>Download Full Certificate</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [filteredCerts, setFilteredCerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCert, setSelectedCert] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [toast, setToast] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const showToast = (message, icon = <CheckCircle2 size={18} />) => {
    setToast({ message, icon });
  };

  const handleCopyCertificateId = (certId) => {
    navigator.clipboard.writeText(certId);
    setCopiedId(certId);
    showToast("Certificate ID copied to clipboard!", <CheckCircle2 size={18} />);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleShareCertificate = async (cert) => {
    const shareData = {
      title: `Certificate - ${cert.title}`,
      text: `I have successfully completed ${cert.title} with grade ${cert.grade} from Vaidehi Sanskrit Academy`,
      url: `${import.meta.env.VITE_API_URL || ''}/api/certificates/verify/${cert.certificateId}`,
    };
    
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        showToast("Shared successfully!", <Share2 size={18} />);
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      navigator.clipboard.writeText(shareData.url);
      showToast("Verification link copied to clipboard!", <Share2 size={18} />);
    }
  };

  const handleDownloadCertificate = (cert) => {
    const studentName =
      localStorage.getItem("Vaidehi_user_name") ||
      `${(localStorage.getItem("Vaidehi_user_first_name") || "").trim()} ${(localStorage.getItem("Vaidehi_user_last_name") || "").trim()}`.trim() ||
      "Student";

    const studentId = localStorage.getItem("Vaidehi_user_id") || "KSA-STUDENT";
    const enrollmentId = cert.enrollmentId || studentId;
    const sanskritName =
      localStorage.getItem("Vaidehi_user_name_sanskrit") ||
      localStorage.getItem("Vaidehi_user_name_hindi") ||
      "श्रद्धेय छात्र";

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Certificate of Excellence - ${cert.title}</title>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            background: linear-gradient(135deg, #1a2a3a 0%, #2c3e50 100%);
            font-family: 'Montserrat', sans-serif;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .certificate-container {
            max-width: 1300px;
            width: 100%;
            background: white;
            border-radius: 28px;
            box-shadow: 0 40px 80px -20px rgba(0, 0, 0, 0.6);
            overflow: hidden;
            position: relative;
        }
        .certificate-bg-pattern {
            position: absolute; top: 0; left: 0; right: 0; bottom: 0;
            background:
                linear-gradient(135deg, rgba(198,156,109,0.05) 0%, rgba(139,30,30,0.05) 100%),
                repeating-linear-gradient(45deg, rgba(198,156,109,0.02) 0px, rgba(198,156,109,0.02) 20px, rgba(139,30,30,0.02) 20px, rgba(139,30,30,0.02) 40px);
            pointer-events: none;
        }
        .certificate-border {
            position: absolute; top: 20px; left: 20px; right: 20px; bottom: 20px;
            border: 1px solid rgba(198,161,91,0.4);
            border-radius: 24px;
            pointer-events: none;
        }
        .ornate-corner {
            position: absolute; width: 140px; height: 140px;
            border: 2px solid rgba(198,161,91,0.3);
            z-index: 1;
        }
        .corner-tl { top: 15px; left: 15px; border-right: none; border-bottom: none; border-top-left-radius: 28px; background: linear-gradient(135deg, rgba(198,161,91,0.1) 0%, transparent 50%); }
        .corner-tr { top: 15px; right: 15px; border-left: none; border-bottom: none; border-top-right-radius: 28px; background: linear-gradient(225deg, rgba(198,161,91,0.1) 0%, transparent 50%); }
        .corner-bl { bottom: 15px; left: 15px; border-right: none; border-top: none; border-bottom-left-radius: 28px; background: linear-gradient(45deg, rgba(198,161,91,0.1) 0%, transparent 50%); }
        .corner-br { bottom: 15px; right: 15px; border-left: none; border-top: none; border-bottom-right-radius: 28px; background: linear-gradient(315deg, rgba(198,161,91,0.1) 0%, transparent 50%); }
        .certificate-content { position: relative; padding: 50px 60px; z-index: 2; background: rgba(255,255,255,0.98); }
        .header-decoration { display:flex; align-items:center; justify-content:center; gap:20px; margin-bottom:20px; }
        .decoration-line { height:2px; width:80px; background: linear-gradient(90deg, transparent, #C6A15B, transparent); }
        .certificate-header { text-align:center; margin-bottom:30px; }
        .logo-container { display:flex; align-items:center; justify-content:center; gap:30px; margin-bottom:20px; flex-wrap:wrap; }
        .certificate-logo { width:110px; height:110px; background:#74271E; border-radius:50%; display:flex; align-items:center; justify-content:center; box-shadow:0 15px 30px -10px rgba(139,30,30,0.4); border:3px solid #fff; outline:2px solid #C6A15B; }
        .certificate-logo img { width:85px; height:85px; border-radius:50%; object-fit:cover; }
        .academy-info { text-align:center; }
        .academy-name { font-size:46px; font-family:'Playfair Display',serif; font-weight:900; background:linear-gradient(135deg, #74271E, #9B3A28); -webkit-background-clip:text; -webkit-text-fill-color:transparent; line-height:1.1; margin-bottom:5px; }
        .academy-subtitle { font-size:16px; color:#666; font-weight:400; letter-spacing:2px; }
        .academy-motto { font-size:14px; color:#C6A15B; font-style:italic; margin-top:8px; }
        .title-section { text-align:center; margin:40px 0 20px; }
        .certificate-title { font-size:62px; font-family:'Playfair Display',serif; color:#8B1E1E; letter-spacing:6px; margin-bottom:10px; text-transform:uppercase; text-shadow:2px 2px 4px rgba(139,30,30,0.1); }
        .title-ornament { display:flex; align-items:center; justify-content:center; gap:15px; margin:15px 0; }
        .ornament { font-size:28px; color:#74271E; opacity:0.5; }
        .ornament-line { height:2px; width:120px; background: linear-gradient(90deg, transparent, #C6A15B, #8B1E1E, #C6A15B, transparent); }
        .certificate-subtitle { font-size:20px; color:#C6A15B; font-weight:400; letter-spacing:8px; text-transform:uppercase; font-style:italic; }
        .certificate-body { text-align:center; margin:40px 0; }
        .presented-to { font-size:16px; color:#666; margin-bottom:15px; text-transform:uppercase; letter-spacing:8px; font-weight:300; }
        .student-name { font-size:72px; font-family:'Playfair Display',serif; font-weight:700; color:#1a2a3a; margin-bottom:10px; line-height:1.2; text-transform:uppercase; letter-spacing:3px; }
        .student-name-sanskrit { font-size:40px; color:#C6A15B; margin-bottom:30px; font-family:'Cormorant Garamond',serif; font-style:italic; }
        .achievement-text { font-size:18px; color:#444; line-height:1.8; max-width:900px; margin:0 auto 30px; font-weight:300; }
        .course-name { font-size:38px; font-family:'Playfair Display',serif; font-weight:700; color:#8B1E1E; margin:25px 0; padding:15px 40px; display:inline-block; background: linear-gradient(135deg, rgba(198,161,91,0.1) 0%, rgba(139,30,30,0.1) 100%); border-radius:60px; }
        .grade-badge { display:inline-flex; align-items:center; gap:15px; background:#74271E; color:white; padding:18px 60px; border-radius:60px; font-size:28px; font-weight:700; margin:35px 0; box-shadow:0 20px 40px -10px rgba(139,30,30,0.4); }
        .badge-star { font-size:32px; opacity:0.8; }
        .details-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:30px; margin:50px 0; padding:40px; background: linear-gradient(145deg,#f8f9fa 0%,#ffffff 100%); border-radius:24px; box-shadow: inset 0 2px 10px rgba(0,0,0,0.03), 0 15px 25px -12px rgba(0,0,0,0.1); border:1px solid rgba(198,161,91,0.2); }
        .detail-item { text-align:center; padding:20px; background:white; border-radius:20px; box-shadow:0 8px 20px rgba(0,0,0,0.05); transition:transform 0.3s ease; }
        .detail-item:hover { transform:translateY(-5px); }
        .detail-icon { width:70px; height:70px; background: linear-gradient(145deg,#f8f9fa 0%,#ffffff 100%); border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 15px; color:#8B1E1E; border:2px solid rgba(198,161,91,0.3); font-size:28px; }
        .detail-label { font-size:12px; color:#C6A15B; text-transform:uppercase; letter-spacing:3px; margin-bottom:8px; font-weight:600; }
        .detail-value { font-size:18px; font-weight:600; color:#1a2a3a; word-break:break-word; }
        .certificate-footer { display:grid; grid-template-columns:1fr auto 1fr; gap:50px; align-items:center; margin-top:60px; padding-top:40px; border-top:2px solid; border-image: linear-gradient(90deg, transparent, #C6A15B, #8B1E1E, #C6A15B, transparent) 1; }
        .signature-area { text-align:center; }
        .signature-line { width:280px; height:2px; background: repeating-linear-gradient(90deg, #8B1E1E 0px, #8B1E1E 10px, transparent 10px, transparent 20px); margin:0 auto 15px; }
        .signature-name { font-family:'Playfair Display',serif; font-size:24px; font-weight:600; color:#1a2a3a; margin-bottom:5px; }
        .signature-title { font-size:13px; color:#C6A15B; text-transform:uppercase; letter-spacing:3px; font-weight:500; }
        .seal { width:140px; height:140px; background:#74271E; border-radius:50%; display:flex; align-items:center; justify-content:center; color:white; font-size:70px; font-family:'Playfair Display',serif; box-shadow:0 20px 40px -10px rgba(139,30,30,0.5); margin:0 auto; border:4px solid rgba(255,255,255,0.3); outline:2px solid #C6A15B; }
        .footer-verse { text-align:center; font-size:18px; color:#C6A15B; font-style:italic; margin-top:40px; padding:25px; background: linear-gradient(135deg, rgba(198,161,91,0.05) 0%, rgba(139,30,30,0.05) 100%); border-radius:60px; font-family:'Cormorant Garamond',serif; }
        .verification-badge { position:absolute; bottom:30px; right:30px; font-size:12px; color:#999; display:flex; align-items:center; gap:8px; background:rgba(255,255,255,0.95); padding:8px 18px; border-radius:30px; box-shadow:0 2px 10px rgba(0,0,0,0.08); }
        .action-buttons { position:fixed; bottom:30px; right:30px; display:flex; gap:15px; z-index:1000; }
        .btn { padding:18px 36px; border:none; border-radius:60px; font-weight:600; font-size:14px; text-transform:uppercase; letter-spacing:2px; cursor:pointer; transition:all 0.4s ease; display:flex; align-items:center; gap:12px; box-shadow:0 20px 40px -10px rgba(0,0,0,0.3); }
        .btn-primary { background:#74271E; color:white; }
        .btn-secondary { background:white; color:#1a2a3a; border:1px solid rgba(198,161,91,0.3); }
        .btn:hover { transform:translateY(-5px); box-shadow:0 30px 50px -10px rgba(0,0,0,0.5); }
        @media print { body { background:white; padding:0; } .action-buttons { display:none; } .certificate-container { box-shadow:none; } }
        @media (max-width:768px) {
            .certificate-content { padding:30px; }
            .certificate-title { font-size:36px; letter-spacing:3px; }
            .student-name { font-size:42px; }
            .course-name { font-size:26px; }
            .details-grid { grid-template-columns:1fr; padding:20px; }
            .certificate-footer { grid-template-columns:1fr; gap:30px; }
            .grade-badge { font-size:20px; padding:12px 30px; }
        }
    </style>
</head>
<body>
    <div class="certificate-container" id="certificate">
        <div class="certificate-bg-pattern"></div>
        <div class="ornate-corner corner-tl"></div>
        <div class="ornate-corner corner-tr"></div>
        <div class="ornate-corner corner-bl"></div>
        <div class="ornate-corner corner-br"></div>
        <div class="certificate-border"></div>
        <div class="certificate-content">
            <div class="certificate-header">
                <div class="logo-container">
                    <div class="certificate-logo">
                        <img src="${logo}" alt="Vaidehi Sanskrit Academy">
                    </div>
                    <div class="academy-info">
                        <h1 class="academy-name">Vaidehi SANSKRIT ACADEMY</h1>
                        <div class="academy-subtitle">✦ Established 2026 ✦</div>
                        <div class="academy-motto">विद्या ददाति विनयम् • Knowledge Brings Humility</div>
                    </div>
                </div>
            </div>
            <div class="title-section">
                <div class="header-decoration">
                    <div class="decoration-line"></div>
                    <span style="color:#C6A15B;opacity:0.6;font-size:28px;">✦</span>
                    <div class="decoration-line"></div>
                </div>
                <h2 class="certificate-title">CERTIFICATE OF EXCELLENCE</h2>
                <div class="title-ornament">
                    <span class="ornament">✧</span>
                    <div class="ornament-line"></div>
                    <span class="ornament">प्रमाण-पत्रम्</span>
                    <div class="ornament-line"></div>
                    <span class="ornament">✧</span>
                </div>
            </div>
            <div class="certificate-body">
                <div class="presented-to">THIS CERTIFICATE IS PROUDLY PRESENTED TO</div>
                <div class="student-name">${studentName}</div>
                <div class="student-name-sanskrit">${sanskritName}</div>
                <div class="achievement-text">In recognition of outstanding academic achievement and demonstrated mastery in</div>
                <div class="course-name">${cert.title}</div>
                <div class="grade-badge">
                    <span class="badge-star">★</span>
                    GRADE ACHIEVED: ${cert.grade || "A+"}
                    <span class="badge-star">★</span>
                </div>
                <div class="achievement-text">Having successfully completed all course requirements with exceptional merit,<br>demonstrating profound understanding and scholarly excellence in the subject.</div>
            </div>
            <div class="details-grid">
                <div class="detail-item">
                    <div class="detail-icon">📅</div>
                    <div class="detail-label">Issue Date</div>
                    <div class="detail-value">${cert.date}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-icon">🔖</div>
                    <div class="detail-label">Certificate ID</div>
                    <div class="detail-value">${(cert.certificateId || cert.id || "").slice(-12).toUpperCase()}</div>
                </div>
                <div class="detail-item">
                    <div class="detail-icon">🎓</div>
                    <div class="detail-label">Enrollment ID</div>
                    <div class="detail-value">${enrollmentId}</div>
                </div>
            </div>
            <div class="certificate-footer">
                <div class="signature-area">
                    <div class="signature-line"></div>
                    <div class="signature-title">Academy Director</div>
                </div>
                <div class="seal"><span>ॐ</span></div>
                <div class="signature-area">
                    <div class="signature-line"></div>
                    <div class="signature-title">Course Instructor</div>
                </div>
            </div>
            <div class="footer-verse">
                ॥ विद्या ददाति विनयम् । विनयाद् याति पात्रताम् ॥<br>
                <span style="font-size:14px;color:#999;">पात्रत्वात् धनमाप्नोति । धनात् धर्मं ततः सुखम् ॥</span>
            </div>
            <div class="verification-badge">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                Verify at: vaidehiacademy.edu/verify/${(cert.certificateId || cert.id || "").slice(-8)}
            </div>
        </div>
    </div>
    <div class="action-buttons">
        <button class="btn btn-secondary" onclick="window.print()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z"/></svg>
            Print Certificate
        </button>
        <button class="btn btn-primary" onclick="downloadPDF()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/></svg>
            Download PDF
        </button>
    </div>
    <script>
        function downloadPDF() {
            const element = document.getElementById('certificate');
            const opt = {
                margin: 0.5,
                filename: 'Vaidehi_Certificate_${(cert.certificateId || cert.id || "").slice(-8)}.pdf',
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2, useCORS: true, logging: false, letterRendering: true, backgroundColor: '#ffffff' },
                jsPDF: { unit: 'in', format: 'a4', orientation: 'landscape' }
            };
            html2pdf().set(opt).from(element).save();
        }
    </script>
</body>
</html>`;

    const w = window.open("", "_blank", "width=1200,height=800");
    if (w) { w.document.write(html); w.document.close(); }
    showToast("Certificate generated successfully!", <Download size={18} />);
  };

  const verifyCertificate = (certificateId) => {
    window.open(`${import.meta.env.VITE_API_URL}/api/certificates/verify/${certificateId}`, "_blank");
    showToast("Opening verification portal...", <Shield size={18} />);
  };

  const handlePreview = (cert) => {
    setSelectedCert(cert);
    setShowPreview(true);
  };

  useEffect(() => {
    let active = true;
    const loadCertificates = async () => {
      try {
        const res = await getProfileCertificates();
        const list = res?.data || res || [];
        if (!active) return;
        const mapped = Array.isArray(list)
          ? list.map((item) => ({
              id: item?._id || item?.id || item?.certificateId,
              certificateId: item?.certificateId || item?._id,
              title: item?.course?.title || item?.title || "Certificate of Excellence",
              sanskritTitle: item?.sanskritTitle || item?.course?.sanskritTitle || "प्रमाण-पत्रम्",
              date: item?.issuedAt || item?.date
                ? new Date(item.issuedAt || item.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
                : new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }),
              grade: item?.grade || item?.score || "A+",
              issuer: "Vaidehi Sanskrit Academy",
              type: item?.type || "Course Completion",
              description: item?.description || "Certificate of Excellence",
              enrollmentId: item?.enrollmentId || "",
              category: item?.category || "academic",
            }))
          : [];
        setCertificates(mapped);
        setFilteredCerts(mapped);
      } catch (error) {
        console.error("Failed to load certificates:", error);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadCertificates();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (activeFilter === "all") {
      setFilteredCerts(certificates);
    } else {
      setFilteredCerts(certificates.filter(cert => cert.type?.toLowerCase() === activeFilter.toLowerCase()));
    }
  }, [activeFilter, certificates]);

  const filters = [
    { id: "all", label: "All Certificates", icon: <Award size={14} /> },
    { id: "Course Completion", label: "Courses", icon: <FileCheck size={14} /> },
    { id: "Workshop", label: "Workshops", icon: <Sparkles size={14} /> },
  ];

  if (loading) return <LoadingState />;

  return (
    <>
      <style>{CERT_STYLES}</style>
      <div className="cert-page" style={{ background: "transparent" }}>
        <div className="floating-orb" style={{ width: 350, height: 350, top: '5%', left: '-8%' }} />
        <div className="floating-orb" style={{ width: 450, height: 450, bottom: '0%', right: '-15%' }} />
        <div className="floating-orb" style={{ width: 250, height: 250, top: '50%', left: '70%' }} />
        
        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "48px 24px", position: "relative", zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ textAlign: "center", marginBottom: 48 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, delay: 0.3 }}
              style={{ display: "inline-block", marginBottom: 12 }}
            >
            </motion.div>
            <h1
              className="title-garamond"
              style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 800, color: "var(--text)", letterSpacing: "0.02em", lineHeight: 1.2, marginBottom: 16 }}
            >
              Academic Credentials
            </h1>
            <div style={{ height: 2, background: "linear-gradient(90deg, transparent, rgba(201,160,80,0.6), var(--gold), rgba(201,160,80,0.6), transparent)", maxWidth: 400, margin: "16px auto 20px" }} />
            <div className="verify-seal" style={{ display: "inline-flex", gap: 10 }}>
              <Lock size={14} />
              <span>Blockchain Verified Certificates</span>
              <Fingerprint size={14} />
            </div>
          </motion.div>

          {certificates.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="filter-bar"
            >
              {filters.map((filter) => (
                <motion.button
                  key={filter.id}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`filter-chip ${activeFilter === filter.id ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  {filter.icon}
                  <span>{filter.label}</span>
                </motion.button>
              ))}
            </motion.div>
          )}

          {filteredCerts.length === 0 ? (
            <EmptyState />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: 36 }}
            >
              {filteredCerts.map((cert, index) => (
                <motion.div
                  key={cert.certificateId}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: "easeOut" }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  className="neomorphic-card"
                  style={{ padding: 32, display: "flex", flexDirection: "column", gap: 0 }}
                >
                  <div className="card-frame" />
                  <div className="card-frame-tr" />
                  <div className="card-frame-bl" />
                  <div className="om-watermark" style={{ fontSize: 150 }}>ॐ</div>

                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24, position: "relative", zIndex: 1 }}>
                    <span className="neomorphic-badge">
                      <Medal size={12} />
                      {cert.type}
                    </span>
                    <motion.div
                      className="verify-seal"
                      animate={{ 
                        boxShadow: [
                          "inset 4px 4px 10px rgba(180,160,140,0.45), inset -4px -4px 10px rgba(255,255,255,0.9)",
                          "inset 4px 4px 10px rgba(180,160,140,0.45), inset -4px -4px 10px rgba(255,255,255,0.9), 0 0 0 2px rgba(46,125,82,0.3)",
                          "inset 4px 4px 10px rgba(180,160,140,0.45), inset -4px -4px 10px rgba(255,255,255,0.9)"
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Verified size={14} />
                      <span>Verified</span>
                    </motion.div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 20, position: "relative", zIndex: 1 }}>
                    <motion.div
                      className="cert-medallion"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    >
                      <div className="medallion-inner">
                        <Award size={26} />
                      </div>
                    </motion.div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h3
                        className="title-garamond"
                        style={{ fontSize: 24, fontWeight: 800, color: "var(--text)", lineHeight: 1.3, marginBottom: 6 }}
                      >
                        {cert.title}
                      </h3>
                      <p style={{ fontFamily: "Cormorant Garamond, serif", fontSize: 16, color: "var(--gold)", fontStyle: "italic" }}>
                        {cert.sanskritTitle}
                      </p>
                    </div>
                  </div>

                  <div className="divider-gold" style={{ position: "relative", zIndex: 1 }} />

                  <div className="neomorphic-inset" style={{ padding: "16px 20px", marginBottom: 18, position: "relative", zIndex: 1 }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                          <Calendar size={14} color="var(--gold)" />
                          <span className="label-cinzel" style={{ fontSize: 10 }}>Issued</span>
                        </div>
                        <p style={{ fontFamily: "Crimson Pro, serif", fontSize: 14, fontWeight: 600, color: "var(--text)" }}>
                          {cert.date}
                        </p>
                      </div>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                          <Hash size={14} color="var(--gold)" />
                          <span className="label-cinzel" style={{ fontSize: 10 }}>Cert ID</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <p style={{ fontFamily: "monospace", fontSize: 12, color: "var(--muted)", letterSpacing: "0.05em", wordBreak: "break-all" }}>
                            {cert.certificateId?.slice(-10).toUpperCase()}
                          </p>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleCopyCertificateId(cert.certificateId)}
                            style={{ background: "none", border: "none", cursor: "pointer", color: "var(--gold)" }}
                          >
                            <Copy size={14} />
                          </motion.button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grade-panel" style={{ marginBottom: 22, position: "relative", zIndex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div>
                        <p className="label-cinzel" style={{ color: "rgba(229,200,135,0.8)", marginBottom: 4, fontSize: 10 }}>
                          Academic Grade
                        </p>
                        <p
                          className="title-garamond"
                          style={{ fontSize: 44, fontWeight: 800, color: "#E5C887", lineHeight: 1, textShadow: "0 2px 12px rgba(0,0,0,0.3)" }}
                        >
                          {cert.grade}
                        </p>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <Star size={32} color="rgba(229,200,135,0.7)" style={{ marginBottom: 4, fill: "rgba(229,200,135,0.3)" }} />
                        <p style={{ fontFamily: "Crimson Pro, serif", fontSize: 12, color: "rgba(229,200,135,0.8)", fontStyle: "italic" }}>
                          Excellence
                        </p>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 12, position: "relative", zIndex: 1 }}>
                    <motion.button
                      className="dl-button"
                      whileHover={{ scale: 1.02, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleDownloadCertificate(cert)}
                      style={{ flex: 1 }}
                    >
                      <Download size={16} />
                      <span>Download</span>
                    </motion.button>

                    <motion.button
                      className="action-icon-btn"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handlePreview(cert)}
                      title="Preview Certificate"
                    >
                      <Eye size={18} />
                    </motion.button>

                    <motion.button
                      className="action-icon-btn"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleShareCertificate(cert)}
                      title="Share Certificate"
                    >
                      <Share2 size={16} />
                    </motion.button>

                    <motion.button
                      className="action-icon-btn"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => verifyCertificate(cert.certificateId)}
                      title="Verify Certificate"
                    >
                      <Shield size={16} />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>

        <AnimatePresence>
          {toast && (
            <Toast
              message={toast.message}
              icon={toast.icon}
              onClose={() => setToast(null)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {showPreview && selectedCert && (
            <PreviewModal
              cert={selectedCert}
              onClose={() => setShowPreview(false)}
              onDownload={handleDownloadCertificate}
              logo={logo}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default Certificates;