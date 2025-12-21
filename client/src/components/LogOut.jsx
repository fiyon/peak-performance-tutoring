import { FaSignOutAlt } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const LogOut = ({ show, onCancel, onConfirm }) => {
  // Handle click outside the modal
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onCancel();
    }
  };

  return (
    <AnimatePresence>
      {show && (
        // Overlay
        <motion.div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={handleOverlayClick} // click outside to close
        >
          {/* Modal content */}
          <motion.div
            className="bg-slate-800 border border-slate-700 rounded-lg p-6 max-w-md w-full space-y-4 flex flex-col gap-4 items-center"
            initial={{ y: "-50px", opacity: 0, scale: 0.9 }} // start above and small
            animate={{ y: 0, opacity: 1, scale: 1 }}        // center and normal size
            exit={{ y: "50px", opacity: 0, scale: 0.9 }}    // slide down and shrink
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          >
            <FaSignOutAlt className="text-rose-500 bg-rose-500/20 p-2 rounded-full text-6xl" />
            <h2 className="text-2xl font-bold text-teal-400">Confirm Logout</h2>
            <p className="text-slate-200 text-center">
              Are you sure you want to logout? You will need to sign back in to access the admin dashboard.
            </p>
            <div className="flex gap-4 w-full justify-between">
              <button
                onClick={onCancel}
                className="bg-slate-700 text-white px-4 py-2 rounded-lg hover:bg-slate-600 transition"
              >
                Cancel
              </button>
              <button
                onClick={onConfirm}
                className="bg-rose-500 text-white px-4 py-2 rounded-lg hover:bg-rose-600 transition"
              >
                Logout
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LogOut;
