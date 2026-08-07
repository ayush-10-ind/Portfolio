"use client";

import React, { createContext, useContext, useState } from "react";

interface IToast {
  id: string;
  title: string;
  description?: string;
  variant?: "default" | "destructive";
}

interface IToastContext {
  toasts: IToast[];
  toast: (title: string, description?: string, variant?: "default" | "destructive") => void;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<IToastContext>({
  toasts: [],
  toast: () => {},
  dismiss: () => {},
});

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<IToast[]>([]);

  const toast = (
    title: string,
    description?: string,
    variant: "default" | "destructive" = "default"
  ) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, description, variant }]);
    setTimeout(() => dismiss(id), 5000);
  };

  const dismiss = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ toasts, toast, dismiss }}>
      {children}
      {/* Toast Render Node can be placed in Layout */}
    </ToastContext.Provider>
  );
}

export const useToastContext = () => useContext(ToastContext);
