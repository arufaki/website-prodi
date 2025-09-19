import { motion, AnimatePresence } from "framer-motion";
import { XCircle } from "react-feather";

const Modal = ({ isModalOpen, onClose, title, children, modalStyle }) => {
    return (
        <AnimatePresence>
            {isModalOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="fixed inset-0 bg-dark/50 flex justify-center z-50 p-4"
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className={`${modalStyle} bg-white rounded-xl shadow-lg relative w-full p-6 overflow-visible overflow-y-auto`}
                    >
                        {/* Tombol Tutup */}
                        <button
                            onClick={onClose}
                            className="absolute top-2 right-2 p-2 rounded-full bg-white hover:bg-red-500 hover:text-white transition duration-200 cursor-pointer z-50"
                        >
                            <XCircle className="w-6 h-6" />
                        </button>

                        {/* Judul Modal */}
                        {title && (
                            <h3 className="text-lg font-semibold mb-4">
                                {title}
                            </h3>
                        )}

                        {/* Konten Modal */}
                        <div>{children}</div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Modal;
