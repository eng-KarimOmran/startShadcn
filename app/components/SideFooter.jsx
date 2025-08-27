import { Separator } from "@/components/ui/separator.jsx";
import { SidebarFooter, SidebarMenuButton } from "@/components/ui/sidebar.jsx";
import React from "react";
import DropdownUser from "./DropdownUser.jsx";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar.jsx";
import { ChevronUp } from "lucide-react";

export default function SideFooter() {
  return (
    <SidebarFooter>
      <Separator />
      <DropdownUser>
        <SidebarMenuButton size="lg" asChild>
          <div className="flex items-center gap-2 w-full">
            <Avatar>
              <AvatarImage src="/user.jpg" />
              <AvatarFallback>KO</AvatarFallback>
            </Avatar>
            <div className="flex flex-col text-xs overflow-hidden">
              <span>Kareem Omran</span>
              <span>eng.karimomran@gmail.com</span>
            </div>
            <ChevronUp className="ms-auto" />
          </div>
        </SidebarMenuButton>
      </DropdownUser>
    </SidebarFooter>
  );
}
