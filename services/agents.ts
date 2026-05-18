import { mockAgents } from "@/data/mock-data";
import { createClient } from "@/lib/supabase/server";

export async function getAgents() {
  const supabase = await createClient();

  if (!supabase) {
    return mockAgents;
  }

  const { data, error } = await supabase.from("agents").select("*");

  if (error || !data?.length) {
    return mockAgents;
  }

  return data;
}

export async function getAgentById(id: string) {
  const supabase = await createClient();

  if (!supabase) {
    return mockAgents.find((a) => a.id === id) || null;
  }

  const { data, error } = await supabase
    .from("agents")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) {
    return mockAgents.find((a) => a.id === id) || null;
  }

  return data;
}
