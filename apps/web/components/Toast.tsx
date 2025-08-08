"use client";
import React, { createContext, useContext, useState } from "react";

interface ToastContextType {
  success: (message: string) => void;
  error: (message: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
};

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const showToast = (type: "success" | "error", message: string) => {
    setToast({ type, message });

    setTimeout(() => {
      setToast(null);
    }, 3000); // hide after 3s
  };

  const value = {
    success: (message: string) => showToast("success", message),
    error: (message: string) => showToast("error", message),
  };

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast && (
        <div
          className={`${toast.type === "success" ? "text-accent-500" : "text-error-500"} bg-accent-50 border border-border-100 p-3 fixed top-20 right-20 px-6 py-2 rounded-md z-50`}
        >
          {toast.message}
        </div>
      )}
    </ToastContext.Provider>
  );
};
