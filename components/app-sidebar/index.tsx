"use client"

import { useUser } from "@clerk/nextjs"
import {
  LayoutDashboard,
  Map,
  Moon,
  PieChart,
  Settings2,
  Sun,
} from "lucide-react"
import * as React from "react"

import Logo from "@/components/logo"
import { NavMain } from "@/components/nav-main"
import { NavUser } from "@/components/nav-user"
import { TopNav } from "@/components/top-nav"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"
import { useTranslations } from "next-intl"
import { useTheme } from "next-themes"

// This is sample data.
const data = {
  navMain: [
    {
      title: "With Sub Items",
      url: "/subitems",
      icon: LayoutDashboard,
      isActive: true,
      items: [
        {
          title: "Sub Item 1",
          url: "/with-subitems/sub-item-1",
        },
        {
          title: "Sub Item 2",
          url: "/with-subitems/sub-item-2",
        },
        {
          title: "Sub Item 3",
          url: "/with-subitems/sub-item-3",
        },
      ],
    },
    {
      title: "Settings",
      url: "/settings",
      icon: Settings2,
      items: [
        {
          title: "Account",
          url: "/settings/account",
        }
      ],
    },
  ],
  items: [
    {
      name: "Dashboard",
      url: "/dashboard",
      icon: PieChart,
    },
    {
      name: "Item",
      url: "/app-page2",
      icon: Map,
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { state } = useSidebar()
  const { user } = useUser()
  const { setTheme, theme } = useTheme();
  const t = useTranslations();

  if (!user) return null

  const getThemeIcon = () => {
    if (theme === "light") return <Sun size={16} />;
    return <Moon size={16} />;
  };

  const getThemeLabel = () => {
    if (theme === "light") return t("general.userMenu.light");
    return t("general.userMenu.dark");
  };

  const userData = {
    name: user.fullName || user.username || 'Unknown',
    email: user.primaryEmailAddress?.emailAddress || 'john@doe.com',
    avatar: user.imageUrl || '/avatars/shadcn.jpg',
  }

  return (
    <Sidebar collapsible="icon" {...props}>
      <SidebarHeader className={cn("group-data-[state=collapsed]:items-center group-data-[state=collapsed]:justify-center")}>
        <Logo withText={state === "expanded"} />
      </SidebarHeader>
      <SidebarContent>
        <TopNav items={data.items} />
        <NavMain items={data.navMain} />
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenuItem>
          <SidebarMenuButton
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            tooltip={getThemeLabel()}
            className="w-full justify-start"
          >
            {getThemeIcon()}
            <span className={cn(state === "collapsed" && "hidden")}>{getThemeLabel()}</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <NavUser user={userData} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
