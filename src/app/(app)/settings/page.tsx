import type { Metadata } from "next"

import { SettingsShell } from "@/features/settings/components/settings-shell/settings-shell"
import { getSystemServices } from "@/features/settings/server"

export const metadata: Metadata = {
  title: "Settings - KG Workbench",
  description: "Monitor background workers and workspace services.",
}

export default async function SettingsPage() {
  const initialServices = await getSystemServices()

  return <SettingsShell initialServices={initialServices} />
}
