"use client";

import React, { createContext, useContext, useState } from "react";

export type CursorType = "default" | "hover" | "magnetic" | "drag" | "text" | "hidden";

interface ICursorContext {
  cursorType: CursorType;
  setCursorType: (type: CursorType) => void;
  label: string;
  setLabel: (label: string) => void;
}

const CursorContext = createContext<ICursorContext>({
  cursorType: "default",
  setCursorType: () => {},
  label: "",
  setLabel: () => {},
});

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [cursorType, setCursorType] = useState<CursorType>("default");
  const [label, setLabel] = useState<string>("");

  return (
    <CursorContext.Provider value={{ cursorType, setCursorType, label, setLabel }}>
      {children}
    </CursorContext.Provider>
  );
}

export const useCursor = () => useContext(CursorContext);
