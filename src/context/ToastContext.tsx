import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

export type Toast = {
  id: number;
  message: string;
  icon?: string;
};

type ToastContextType = {
  toasts: Toast[];
  showToast: (message: string, icon?: string) => void;
  removeToast: (id: number) => void;
};

const ToastContext = createContext<ToastContextType | null>(null);

let nextId = 0;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message: string, icon = "bi-check-circle-fill") => {
    const id = nextId++;
    setToasts((prev) => [...prev, { id, message, icon }]);
    setTimeout(() => removeToast(id), 3000);
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ toasts, showToast, removeToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 max-w-sm">
        {toasts.map((t) => (
          <div
            key={t.id}
            className="bg-coffee-800 dark:bg-coffee-700 text-coffee-50 px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 fade-up border border-coffee-600"
          >
            <i className={`bi ${t.icon} text-gold-400 text-lg`} />
            <span className="font-khmer text-sm font-medium flex-1">{t.message}</span>
            <button
              onClick={() => removeToast(t.id)}
              className="text-coffee-400 hover:text-coffee-100 cursor-pointer"
            >
              <i className="bi bi-x-lg text-xs" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
}
