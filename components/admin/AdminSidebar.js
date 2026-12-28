"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboardIcon,
  LayoutGridIcon,
  PackageIcon,
  TagsIcon,
  ShoppingBagIcon,
  UsersIcon,
} from "lucide-react";
import LogoutButton from "@/components/auth/LogoutButton";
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
} from "@/components/ui/sidebar";

const navigation = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboardIcon },
  { label: "Product", href: "/products", icon: PackageIcon },
  { label: "Category", href: "/categories", icon: TagsIcon },
  { label: "Order", href: "/orders", icon: ShoppingBagIcon },
  { label: "Customer", href: "/customers", icon: UsersIcon },
];

export default function AdminSidebar({ email }) {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="group-data-[collapsible=icon]:items-center">
        <Link
          href="/dashboard"
          className="flex h-8 items-center gap-2 px-2 text-sm font-semibold"
        >
          <LayoutGridIcon className="size-4 shrink-0 group-data-[collapsible=icon]:block" />
          <span className="group-data-[collapsible=icon]:hidden">Job Admin</span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigation.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/dashboard" && pathname.startsWith(item.href));

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={active}
                      tooltip={item.label}
                    >
                      <item.icon />
                      <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="group-data-[collapsible=icon]:items-center">
        {email ? (
          <p className="truncate px-2 text-xs text-muted-foreground group-data-[collapsible=icon]:hidden">
            {email}
          </p>
        ) : null}
        <div className="px-1 group-data-[collapsible=icon]:px-0">
          <LogoutButton />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
