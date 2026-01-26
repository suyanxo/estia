import { NavLink } from "@/components/NavLink";
import { Home, Timer, BookOpen, Award, Calendar, User, Menu, ChevronDown, ShoppingBag } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

interface LayoutProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

const Layout = ({
  children,
  hideNav = false
}: LayoutProps) => {
  const navItems = [{
    to: "/",
    icon: Timer,
    label: "Focus Timer"
  }, {
    to: "/dashboard",
    icon: Home,
    label: "Dashboard"
  }, {
    to: "/leaderboard",
    icon: Home,
    label: "Leaderboard"
  }, {
    to: "/notes",
    icon: BookOpen,
    label: "Notes"
  }, {
    to: "/achievements",
    icon: Award,
    label: "Achievements"
  }, {
    to: "/calendar",
    icon: Calendar,
    label: "Calendar"
  }, {
    to: "/profile",
    icon: User,
    label: "Profile"
  }, {
    to: "/shops",
    icon: ShoppingBag,
    label: "Shop"
  }];

  return (
    <div className="min-h-screen bg-background">
      {!hideNav && (
        <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-lg">
          <div className="flex h-16 items-center justify-between px-8">
            <div className="flex items-center gap-4">
              <img src="/estialogo.png" alt="Estia Logo" className="h-12 w-12" />
              <NavLink to="/" className="no-underline">
                <span className="font-bold text-black pl-0 font-sans text-2xl lowercase cursor-pointer hover:opacity-80 transition-opacity">estia</span>
              </NavLink>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-transparent border border-border">
                <Award className="h-4 w-4 text-black" />
                <span className="text-sm font-bold text-black">2,450 XP</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex items-center gap-2">
                    <Menu className="h-5 w-5" />
                    <ChevronDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-card border-border">
                  {navItems.map((item, index) => (
                    <div key={item.to}>
                      <DropdownMenuItem asChild className="cursor-pointer">
                        <NavLink to={item.to} className="flex items-center gap-3 w-full px-3 py-2 text-sm" activeClassName="bg-primary/10 text-primary">
                          <item.icon className="h-4 w-4" />
                          {item.label}
                        </NavLink>
                      </DropdownMenuItem>
                      {index === 0 && <DropdownMenuSeparator />}
                    </div>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </nav>
      )}

      <main className={`px-12 pt-2 md:pt-3 ${hideNav ? '' : ''}`}>
        {children}
      </main>

      {!hideNav && (
        <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/80 backdrop-blur-lg">
          <div className="flex items-center justify-around px-2 py-2">
            {navItems.slice(0, 5).map(item => (
              <NavLink key={item.to} to={item.to} className="flex flex-col items-center gap-1 px-2 py-1.5 rounded-lg text-muted-foreground transition-colors" activeClassName="text-primary">
                <item.icon className="h-5 w-5" />
                <span className="text-xs font-medium">{item.label}</span>
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Layout;
