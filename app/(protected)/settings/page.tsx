import { AppSidebarHeader } from "@/components/app-sidebar/header"
import { BadgeCheck } from "lucide-react"

export default function SettingsPage() {
  return (
    <AppSidebarHeader pages={[{ name: "Home", href: "/dashboard" }]} page="Settings">
      <div className="container max-w-6xl">
        <div className="flex items-center gap-2 pb-4">
          <BadgeCheck className="h-6 w-6" />
          <h1 className="text-2xl font-bold">Settings example</h1>
        </div>
      </div>
    </AppSidebarHeader>
  )
} 