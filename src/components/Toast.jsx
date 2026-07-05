import { AnimatePresence, motion } from 'framer-motion';
import { FiCheck, FiInfo, FiX } from 'react-icons/fi';
import { useApp } from '../context/AppContext';

const icons = {
  success: <FiCheck className="text-emerald-500 text-lg" />,
  info: <FiInfo className="text-blue-500 text-lg" />,
  error: <FiX className="text-rose-500 text-lg" />,
};

const borders = {
  success: 'border-l-4 border-emerald-500',
  info: 'border-l-4 border-blue-500',
  error: 'border-l-4 border-rose-500',
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useApp();

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 100, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 100, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 bg-white dark:bg-slate-800 rounded-xl shadow-2xl min-w-[260px] max-w-[340px] ${borders[toast.type] || borders.success}`}
          >
            <div className="flex-shrink-0">{icons[toast.type] || icons.success}</div>
            <p className="text-slate-700 dark:text-stone-200 text-sm font-medium flex-1 leading-snug">{toast.message}</p>
            <button
              onClick={() => dismissToast(toast.id)}
              className="flex-shrink-0 w-5 h-5 rounded-full bg-stone-100 dark:bg-slate-700 flex items-center justify-center text-stone-400 hover:text-stone-600 transition-colors"
            >
              <FiX className="text-xs" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
