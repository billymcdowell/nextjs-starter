'use client'

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import { UserButton } from "@daveyplate/better-auth-ui"
import { HouseIcon, IceCreamIcon } from "@phosphor-icons/react"

export function AppSidebar() {
    // Menu items.
    const header = {
        icon: IceCreamIcon,
        appName: "NextJS Starter",
    }
    const items = [
        {
            title: "Dashboard",
            url: "/dashboard",
            icon: HouseIcon,
        }
    ]

    return (
        <Sidebar>
            <SidebarHeader className="border-b p-4">
                <div className="flex items-center h-6 gap-4">
                    {header.icon && <header.icon className="size-4" />}
                    {header.appName && <span className="text-sm font-bold text-primary">{header.appName}</span>}
                </div>
            </SidebarHeader>
            <SidebarContent>
                <SidebarGroup>
                    <SidebarGroupLabel>Navigation</SidebarGroupLabel>
                    <SidebarGroupContent>
                        <SidebarMenu>
                            {items.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton asChild>
                                        <a href={item.url}>
                                            <item.icon />
                                            <span>{item.title}</span>
                                        </a>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroupContent>
                </SidebarGroup>
            </SidebarContent>
            <SidebarFooter className="p-2 border-t">
                <UserButton variant="ghost" size="default"/>
            </SidebarFooter>
        </Sidebar>
    )
}