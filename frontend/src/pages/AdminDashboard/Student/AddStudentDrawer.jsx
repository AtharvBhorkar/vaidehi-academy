import { motion, AnimatePresence } from "framer-motion";
import { MdClose, MdImage } from "react-icons/md";

const AddStudentDrawer = ({
    open,
    onClose,
    form,
    setForm,
    saveStudent,
    editId,
    saving,
    courses
}) => {

    if (!open) return null;

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (file) {
            setForm({
                ...form,
                imageFile: file,
                imagePreview: URL.createObjectURL(file)
            });
        }
    };

    return (
        <AnimatePresence>
            <>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="fixed inset-0 min-h-screen bg-black/40 backdrop-blur-sm z-40"
                />

                <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: 0 }}
                    exit={{ x: "100%" }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="fixed right-0 w-full sm:w-[440px] z-50 flex flex-col bg-[#FBF4E2] sm:rounded-tl-3xl shadow-2xl"
                   style={{ top: "80px", maxHeight: "calc(100vh - 60px)" }}
                >
                    {/* HEADER */}
                    <div className="flex justify-between items-center px-5 py-3.5 border-b border-[#D1B062]/30 shrink-0">
                        <h2 className="font-black text-[#6b1d14] text-base sm:text-lg">
                            {editId ? "Edit Student" : "Add New Student"}
                        </h2>
                        <button
                            onClick={onClose}
                            className="p-1.5 hover:bg-[#6b1d14]/10 rounded-lg transition"
                        >
                            <MdClose size={20} />
                        </button>
                    </div>

                    {/* BODY */}
                    <form
                        onSubmit={saveStudent}
                        className="flex flex-col overflow-hidden flex-1"
                    >
                        {/* FIELDS */}
                        <div className="overflow-y-auto overscroll-contain px-5 py-4 space-y-3">

                            <label className="flex flex-col items-center justify-center gap-1.5 h-24 border-2 border-dashed border-[#D1B062]/50 rounded-xl bg-[#EFE3D5] cursor-pointer hover:bg-[#E8DFD3] transition">
                                {form.imagePreview ? (
                                    <img src={form.imagePreview} className="h-full w-full rounded-xl object-cover" />
                                ) : (
                                    <>
                                        <MdImage size={22} className="text-[#6b1d14]" />
                                        <span className="text-xs text-[#6b1d14]/70 font-medium">Upload Image</span>
                                    </>
                                )}
                                <input hidden type="file" accept="image/*" onChange={handleImage} />
                            </label>

                            <div className="grid grid-cols-2 gap-2.5">
                                <input
                                    placeholder="First Name"
                                    value={form.firstName}
                                    onChange={e => setForm({ ...form, firstName: e.target.value })}
                                    className="w-full px-3 py-2.5 rounded-xl bg-[#EFE3D5] text-sm outline-none focus:ring-2 focus:ring-[#6b1d14]/30"
                                    required
                                />
                                <input
                                    placeholder="Last Name"
                                    value={form.lastName}
                                    onChange={e => setForm({ ...form, lastName: e.target.value })}
                                    className="w-full px-3 py-2.5 rounded-xl bg-[#EFE3D5] text-sm outline-none focus:ring-2 focus:ring-[#6b1d14]/30"
                                    required
                                />
                            </div>

                            <input
                                placeholder="Email"
                                type="email"
                                value={form.email}
                                onChange={e => setForm({ ...form, email: e.target.value })}
                                className="w-full px-3 py-2.5 rounded-xl bg-[#EFE3D5] text-sm outline-none focus:ring-2 focus:ring-[#6b1d14]/30"
                                required
                            />

                            <input
                                placeholder={editId ? "Password (leave blank to keep unchanged)" : "Password"}
                                type="password"
                                value={form.password}
                                onChange={e => setForm({ ...form, password: e.target.value })}
                                className="w-full px-3 py-2.5 rounded-xl bg-[#EFE3D5] text-sm outline-none focus:ring-2 focus:ring-[#6b1d14]/30"
                                required={!editId}
                            />

                            <input
                                placeholder="Phone Number"
                                value={form.phoneNumber}
                                onChange={e => setForm({ ...form, phoneNumber: e.target.value })}
                                className="w-full px-3 py-2.5 rounded-xl bg-[#EFE3D5] text-sm outline-none focus:ring-2 focus:ring-[#6b1d14]/30"
                            />

                            <select
                                value={form.courseId}
                                onChange={e => setForm({ ...form, courseId: e.target.value })}
                                className="w-full px-3 py-2.5 rounded-xl bg-[#EFE3D5] text-sm outline-none focus:ring-2 focus:ring-[#6b1d14]/30"
                            >
                                <option value="">Select Course (optional)</option>
                                {courses?.map(course => (
                                    <option key={course.id} value={course.id}>
                                        {course.title}
                                    </option>
                                ))}
                            </select>

                            <div className="grid grid-cols-2 gap-2.5">
                                <select
                                    value={form.mode}
                                    onChange={e => setForm({ ...form, mode: e.target.value })}
                                    className="px-3 py-2.5 rounded-xl bg-[#EFE3D5] text-sm outline-none focus:ring-2 focus:ring-[#6b1d14]/30"
                                >
                                    <option>ONLINE</option>
                                    <option>OFFLINE</option>
                                    <option>HYBRID</option>
                                </select>

                                <select
                                    value={form.payment}
                                    onChange={e => setForm({ ...form, payment: e.target.value })}
                                    className="px-3 py-2.5 rounded-xl bg-[#EFE3D5] text-sm outline-none focus:ring-2 focus:ring-[#6b1d14]/30"
                                >
                                    <option>Paid</option>
                                    <option>Pending</option>
                                </select>
                            </div>

                            <select
                                value={form.status}
                                onChange={e => setForm({ ...form, status: e.target.value })}
                                className="w-full px-3 py-2.5 rounded-xl bg-[#EFE3D5] text-sm outline-none focus:ring-2 focus:ring-[#6b1d14]/30"
                            >
                                <option>Active</option>
                                <option>Inactive</option>
                            </select>

                        </div>

                        {/* FOOTER */}
                        <div className="px-5 py-4 border-t border-[#D1B062]/30 flex gap-3 shrink-0 bg-[#FBF4E2]">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 py-3 rounded-xl bg-[#EFE3D5] text-[#6b1d14] font-semibold text-sm hover:bg-[#E8DFD3] transition"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={saving}
                                className="flex-1 py-3 rounded-xl text-white font-bold bg-[#6b1d14] text-sm hover:bg-[#7a2517] transition disabled:opacity-60"
                            >
                                {saving ? "Saving..." : editId ? "Update Student" : "Add Student"}
                            </button>
                        </div>

                    </form>

                </motion.div>
            </>
        </AnimatePresence>
    );
};

export default AddStudentDrawer;