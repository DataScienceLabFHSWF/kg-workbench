import "server-only"
import { getDb } from "@/server/db"
import {
  getServiceRegistryStatuses,
  type ServiceHealthStatus,
} from "@/server/events/services"

export type SystemServiceDisplay = {
  id: string
  displayName: string
  profile: string
  status: ServiceHealthStatus
  capabilities: string[]
  lastHeartbeat?: string | null
  metadata?: Record<string, unknown> | null
  description: string
}

interface SupportedServiceDefinition {
  id: string
  displayName: string
  profile: string
  description: string
  defaultCapabilities: string[]
}

const DEFAULT_SUPPORTED_SERVICES: SupportedServiceDefinition[] = [
  {
    id: "extractor",
    displayName: "Internal GraphRAG Extractor",
    profile: "extraction",
    description:
      "FastAPI service for LLM-based triple and entity extraction from unstructured text.",
    defaultCapabilities: ["text_extraction", "chunking", "llm_graphrag"],
  },
]

export async function getSystemServices(): Promise<SystemServiceDisplay[]> {
  let registeredMap = new Map<
    string,
    Awaited<ReturnType<typeof getServiceRegistryStatuses>>[number]
  >()
  try {
    const db = getDb()
    const registered = await getServiceRegistryStatuses(db)
    registeredMap = new Map(registered.map((s) => [s.id, s]))
  } catch {
    // Keep empty map when DB is unavailable
  }

  return DEFAULT_SUPPORTED_SERVICES.map((def) => {
    const live = registeredMap.get(def.id)
    if (live) {
      return {
        id: def.id,
        displayName: def.displayName,
        profile: def.profile,
        description: def.description,
        status: live.status,
        capabilities: live.capabilities,
        lastHeartbeat: live.lastHeartbeat ?? null,
        metadata: live.metadata ?? null,
      }
    }
    return {
      id: def.id,
      displayName: def.displayName,
      profile: def.profile,
      description: def.description,
      status: "offline",
      capabilities: def.defaultCapabilities,
      lastHeartbeat: null,
      metadata: null,
    }
  })
}
