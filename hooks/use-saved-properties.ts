"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

const LOCAL_STORAGE_KEY = "anatu-saved-properties";

export function useSavedProperties() {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSaved = useCallback(async () => {
    if (isSupabaseConfigured()) {
      const supabase = createClient();
      if (!supabase) return;

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        const { data } = await supabase
          .from("saved_properties")
          .select("property_id")
          .eq("user_id", user.id);

        setSavedIds(data?.map((s) => s.property_id) || []);
      } else {
        const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
        setSavedIds(stored ? JSON.parse(stored) : []);
      }
    } else {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      setSavedIds(stored ? JSON.parse(stored) : []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    loadSaved();
  }, [loadSaved]);

  const toggleSave = useCallback(
    async (propertyId: string) => {
      const isSaved = savedIds.includes(propertyId);
      const newIds = isSaved
        ? savedIds.filter((id) => id !== propertyId)
        : [...savedIds, propertyId];

      setSavedIds(newIds);

      if (isSupabaseConfigured()) {
        const supabase = createClient();
        if (!supabase) return;

        const {
          data: { user },
        } = await supabase.auth.getUser();

        if (user) {
          if (isSaved) {
            await supabase
              .from("saved_properties")
              .delete()
              .eq("user_id", user.id)
              .eq("property_id", propertyId);
          } else {
            await supabase.from("saved_properties").insert({
              user_id: user.id,
              property_id: propertyId,
            });
          }
        } else {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newIds));
        }
      } else {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newIds));
      }
    },
    [savedIds]
  );

  const isSaved = useCallback(
    (propertyId: string) => savedIds.includes(propertyId),
    [savedIds]
  );

  return { savedIds, toggleSave, isSaved, loading, refresh: loadSaved };
}
