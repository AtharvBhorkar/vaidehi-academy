import { MdSchool, MdAdd } from "react-icons/md";
import { motion } from "framer-motion";
import { useRef } from "react";

function StudentHeader({ openAdd }) {
    const buttonRef = useRef(null);

    const handleClick = (e) => {
        const btn = buttonRef.current;
        if (!btn) return;

        const shine = document.createElement("span");
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 2;
        shine.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${e.clientX - rect.left - size / 2}px;
            top: ${e.clientY - rect.top - size / 2}px;
            background: rgba(255,255,255,0.45);
            border-radius: 50%;
            transform: scale(0);
            animation: shineAnim 0.5s ease-out forwards;
            pointer-events: none;
        `;
        btn.appendChild(shine);
        setTimeout(() => shine.remove(), 500);
        openAdd();
    };

    return (
        <>
            <style>{`
                @keyframes shineAnim {
                    to { transform: scale(1); opacity: 0; }
                }
                .shine-btn {
                    position: relative;
                    overflow: hidden;
                }
            `}</style>

            <motion.div
                initial={{ opacity: 0, y: -24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="relative overflow-hidden rounded-3xl px-8 py-10 text-white shadow-lg"
                style={{
                    background: "linear-gradient(135deg,#7a1f16 0%, #8c2a1e 45%, #6b1d14 100%)",
                }}
            >
                {/* GOLD TEXTURE OVERLAY */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_left,#D4AF37,transparent_60%)]" />

                <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15, duration: 0.45 }}
                    className="relative flex flex-col items-center gap-4 md:flex-row md:justify-between"
                >
                    {/* LEFT */}
                    <div className="flex items-center gap-3">
                        <div className="w-16 h-10 md:w-14 md:h-14 rounded-2xl bg-white/10 flex items-center justify-center text-2xl md:text-2xl">
                            <MdSchool />
                        </div>
                        <div>
                            <h1 className="md:text-3xl md:text-4xl font-black tracking-tight">
                                Student Management
                            </h1>
                            <p className="text-sm text-white/90">
                                Manage enrollments & academy students.
                            </p>
                        </div>
                    </div>

                    {/* ADD BUTTON */}
                    <button
                        ref={buttonRef}
                        onClick={handleClick}
                        className="shine-btn w-full md:w-auto flex items-center justify-center gap-2 bg-[#e6b86a] text-[#4a2b07] px-5 py-2 rounded-xl font-semibold shadow hover:scale-105 transition"
                    >
                        <MdAdd /> Add Student
                    </button>

                </motion.div>
            </motion.div>
        </>
    );
}

export default StudentHeader;