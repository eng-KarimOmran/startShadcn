import { Sidebar, SidebarFooter } from "@/components/ui/sidebar";
import SideHeader from "./SideHeader.jsx";
import { Separator } from "@/components/ui/separator.jsx";
import SideContent from "./SideContent.jsx";
import SideFooter from "./SideFooter.jsx";

export default function SideNavbar() {
  return (
    <Sidebar collapsible="icon">
      <SideHeader />
      <Separator />
      <SideContent />
      <SideFooter />
    </Sidebar>
  );
}
