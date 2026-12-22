"use client"

import type { SystemServiceDisplay } from "@/features/settings/server/queries/get-system-services"
import { ServicesSection } from "@/features/settings/components/services-section/services-section"

type SettingsShellProps = {
  initialServices: SystemServiceDisplay[]
}

export function SettingsShell({ initialServices }: SettingsShellProps) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 p-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Settings</h1>
        <p className="text-muted-foreground text-sm">
          Monitor background workers and workspace services.
        </p>
      </div>
      <ServicesSection services={initialServices} />
    </div>
  )
}
