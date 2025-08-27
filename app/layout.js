import SideNavbar from "./components/SideNavbar.jsx";
import { ThemeProvider } from "./components/ThemeProvider.jsx";
import TopNavbar from "./components/TopNavbar.jsx";
import "./globals.css";
import { SidebarProvider } from "@/components/ui/sidebar.jsx";
import { cookies } from "next/headers";

export const metadata = {
  title: "Shadcn Dashboard",
  description: "Shadcn Dashboard",
};

export default async function RootLayout({ children }) {
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value === "true";
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <SidebarProvider defaultOpen={defaultOpen}>
            <SideNavbar />
            <main className="w-full px-4">
              <TopNavbar />
              {children}
            </main>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
