import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link.js";
import { Settings, LogOut, User } from "lucide-react";

export default function DropdownUser({ children }) {
  const items = [
    {
      title: "Profile",
      url: "/profile",
      icon: User,
      variant: "ghost",
    },
    {
      title: "Settings",
      url: "/settings",
      icon: Settings,
      variant: "ghost",
    },
    {
      title: "Logout",
      url: "/logout",
      icon: LogOut,
      variant: "destructive",
    },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{children}</DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={15}>
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {items.map((item) => (
          <DropdownMenuItem variant={item.variant} key={item.title}>
            <Link href={item.url}>
              <item.icon />
              {item.title}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
