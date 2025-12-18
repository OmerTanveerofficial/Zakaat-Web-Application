import { useState } from "react";
import { IconChevronDown } from "@tabler/icons-react";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Link } from "react-router-dom";

export function NavMain({ items }) {
  console.log(items);
  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (title) => {
    setOpenDropdown(openDropdown === title ? null : title);
  };

  return (
    <SidebarGroup>
      <SidebarGroupContent className="flex flex-col gap-2">
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <Link to={item.url}>
                <SidebarMenuButton
                  tooltip={item.title}
                  onClick={() =>
                    item.items ? toggleDropdown(item.title) : null
                  }
                  className={`flex justify-between items-center ${
                    item.isActive ? "bg-primary text-white" : ""
                  }`}
                >
                  <div className="flex items-center gap-2">
                    {item.icon && <item.icon />}
                    <span>{item.title}</span>
                  </div>
                  {item.items && (
                    <IconChevronDown
                      className={`transition-transform duration-200 ${
                        openDropdown === item.title ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </SidebarMenuButton>
              </Link>

              {item.items && openDropdown === item.title && (
                <div className="ml-6 mt-1 flex flex-col gap-1">
                  {item.items.map((subItem) => (
                    <SidebarMenuButton
                      key={subItem.title}
                      tooltip={subItem.title}
                      asChild
                      className="pl-6"
                    >
                      <a href={subItem.url}>{subItem.title}</a>
                    </SidebarMenuButton>
                  ))}
                </div>
              )}
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
