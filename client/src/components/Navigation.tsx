import { Link, useLocation } from "wouter";
import { Baby, Home, Activity, List, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/log", icon: Activity, label: "Log" },
    { href: "/milestones", icon: List, label: "Milestones" },
    { href: "/profile", icon: Baby, label: "Baby" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-border/50 z-50 pb-safe md:fixed md:top-0 md:left-0 md:h-screen md:w-20 md:flex-col md:border-t-0 md:border-r md:justify-center md:space-y-8">
      <div className="flex justify-around items-center h-16 md:flex-col md:h-auto md:space-y-8 md:w-full">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex flex-col items-center justify-center space-y-1 w-16 cursor-pointer transition-all duration-200 group",
                  isActive ? "text-primary scale-110" : "text-muted-foreground hover:text-primary/70"
                )}
              >
                <item.icon
                  className={cn(
                    "h-6 w-6 transition-transform duration-200",
                    isActive ? "stroke-[2.5px]" : "stroke-2 group-hover:-translate-y-0.5"
                  )}
                />
                <span className="text-[10px] font-medium">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
