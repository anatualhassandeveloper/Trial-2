"use client";

import { useCallback, useEffect, useState } from "react";

const LOCAL_STORAGE_KEY = "anatu-saved-properties";

export function useSavedProperties() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSaved = useCallback(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    setSavedIds(stored ? JSON.parse(stored) : []);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadSaved();
  }, [loadSaved]);

  const toggleSave = useCallback(
    (propertyId: string) => {
      const isSaved = savedIds.includes(propertyId);
      const newIds = isSaved
        ? savedIds.filter((id) => id !== propertyId)
        : [...savedIds, propertyId];

      setSavedIds(newIds);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newIds));
    },
    [savedIds]
  );

  const isSaved = useCallback(
    (propertyId: string) => savedIds.includes(propertyId),
    [savedIds]
  );

  return { savedIds, toggleSave, isSaved, loading, refresh: loadSaved };
}
