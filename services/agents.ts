import { mockAgents } from "@/data/mock-data";

export async function getAgents() {
  return mockAgents;
}

export async function getAgentById(id: string) {
  return mockAgents.find((a) => a.id === id) || null;
}
