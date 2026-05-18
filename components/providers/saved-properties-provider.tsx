"use client";

import { createContext, useContext, ReactNode } from "react";
import { useSavedProperties } from "@/hooks/use-saved-properties";

type SavedPropertiesContextType = ReturnType<typeof useSavedProperties>;

const SavedPropertiesContext =
  createContext<SavedPropertiesContextType | null>(null);

export function SavedPropertiesProvider({ children }: { children: ReactNode }) {
  const saved = useSavedProperties();
  return (
    <SavedPropertiesContext.Provider value={saved}>
      {children}
    </SavedPropertiesContext.Provider>
  );
}

export function useSaved() {
  const context = useContext(SavedPropertiesContext);
  if (!context) {
    throw new Error("useSaved must be used within SavedPropertiesProvider");
  }
  return context;
}
