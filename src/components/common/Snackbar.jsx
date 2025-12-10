import { motion, AnimatePresence } from "framer-motion";
import { useSnackbar } from "../../context/SnackbarContext";
import { CheckCircle, X, AlertCircle } from "lucide-react";

const Snackbar = () => {
  const { snackbar, hide } = useSnackbar();

  if (!snackbar?.visible) return null;

  const getIcon = () => {
    switch (snackbar.type) {
      case "success":
        return <CheckCircle className="w-5 h-5" />;
      case "error":
        return <AlertCircle className="w-5 h-5" />;
      default:
        return <AlertCircle className="w-5 h-5" />;
    }
  };

  const getStyles = () => {
    switch (snackbar.type) {
      case "success":
        return {
          bg: "bg-green-50",
          border: "border-green-200",
          text: "text-green-800",
          icon: "text-green-600",
          button: "hover:bg-green-100"
        };
      case "error":
        return {
          bg: "bg-red-50",
          border: "border-red-200",
          text: "text-red-800",
          icon: "text-red-600",
          button: "hover:bg-red-100"
        };
      default:
        return {
          bg: "bg-gray-50",
          border: "border-gray-200",
          text: "text-gray-800",
          icon: "text-gray-600",
          button: "hover:bg-gray-100"
        };
    }
  };

  const styles = getStyles();

  return (
    <AnimatePresence>
      {snackbar.visible && (
        <motion.div
          initial={{ opacity: 0, x: 400, y: 0 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          exit={{ opacity: 0, x: 400, y: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed top-4 right-4 z-[9999] max-w-md w-full"
        >
          <div
            className={`${styles.bg} ${styles.border} border rounded-xl shadow-lg p-4 flex items-start gap-3`}
          >
            <div className={`${styles.icon} shrink-0 mt-0.5`}>
              {getIcon()}
            </div>
            <div className="flex-1 min-w-0">
              <p className={`${styles.text} text-sm font-medium`}>
                {snackbar.message}
              </p>
              {snackbar.validationErrors && snackbar.validationErrors.length > 1 && (
                <ul className={`${styles.text} text-xs mt-2 list-disc list-inside space-y-1`}>
                  {snackbar.validationErrors.slice(1).map((err, idx) => (
                    <li key={idx}>{err}</li>
                  ))}
                </ul>
              )}
            </div>
            <button
              onClick={hide}
              className={`${styles.text} ${styles.button} p-1 rounded transition-colors shrink-0`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Snackbar;

