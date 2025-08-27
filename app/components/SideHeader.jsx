import { SidebarHeader, SidebarMenuButton } from "@/components/ui/sidebar.jsx";
import { LayoutDashboard } from "lucide-react";
import Image from "next/image.js";
import Link from "next/link.js";
import React from "react";

export default function SideHeader() {
  return (
    <SidebarHeader>
      <SidebarMenuButton size="lg" variant="transparent" asChild>
        <Link href="/" className="flex items-center gap-4">
          <LayoutDashboard />
          <span className="text-xl font-bold font">Dashboard</span>
        </Link>
      </SidebarMenuButton>
    </SidebarHeader>
  );
}
