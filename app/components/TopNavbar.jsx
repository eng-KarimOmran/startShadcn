import React from "react";
import DropdownUser from "./DropdownUser.jsx";
import { ModeToggle } from "./ModeToggle.jsx";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar.jsx";
import { SidebarTrigger } from "@/components/ui/sidebar.jsx";
import Link from "next/link.js";

export default function TopNavbar() {
  return (
    <nav className="h-16 flex items-center">
      <SidebarTrigger />
      <div className="ms-auto flex items-center gap-4">
        <Link href="/">Dashboard</Link>
        <ModeToggle />
        <DropdownUser>
          <Avatar>
            <AvatarImage src="/user.jpg" />
            <AvatarFallback>KO</AvatarFallback>
          </Avatar>
        </DropdownUser>
      </div>
    </nav>
  );
}
