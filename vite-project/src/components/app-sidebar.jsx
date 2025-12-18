import * as React from "react";
import {
  IconChartBar,
  IconHome,
  IconFolder,
  IconStackFront,
  IconUsers,
  IconInnerShadowTop,
  IconSettings,
  IconHelp,
  IconSearch,
  IconHeartHandshake,
  IconInfoCircle,
  IconAddressBook,
} from "@tabler/icons-react";

import { NavMain } from "@/components/nav-main";
import { NavSecondary } from "@/components/nav-secondary";
import { NavUser } from "@/components/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

const data = {
  user: {
    name: "Login/SignUp",
    // email: "omertanveer135@gmail.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Home",
      url: "/home",
      icon: IconHome,
      isActive:true
    },
    {
      title: "Donations",
      url: "#",
      icon: IconStackFront,
      items: [
        {
          title: "Single Donation",
          url: "#",
        },
        {
          title: "Group Donation",
          url: "#",
        },
        {
          title: "Individual Reports",
          url: "#",
        },
      ],
    },
    {
      title: "Need Support",
      url: "#",
      icon: IconChartBar,
    },
    {
      title: "Zakaat",
      url: "#",
      icon: IconFolder,
    },
    {
      title: "What We Do?",
      url: "#",
      icon: IconUsers,
    },

    {
      title: "Become A Volunteer",
      url: "#",
      icon: IconHeartHandshake,
    },
    {
      title: "About Us!",
      url: "/organization-info",
      icon: IconInfoCircle,
    },
    {
      title: "Contact Us!",
      url: "#",
      icon: IconAddressBook,
    },
    {
      title: "How is my Donation Used?",
      url: "/how-donation-used",
      icon: IconInfoCircle,
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "#",
      icon: IconSettings,
    },
    {
      title: "Get Help",
      url: "#",
      icon: IconHelp,
    },
    {
      title: "Search",
      url: "#",
      icon: IconSearch,
    },
    
  ],
};

export function AppSidebar({ ...props }) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              className="data-[slot=sidebar-menu-button]:!p-1.5"
            >
              <a href="#">
                <IconInnerShadowTop className="!size-5" />
                <span className="text-base font-semibold">Sadqah Zakaat</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>

      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  );
}
