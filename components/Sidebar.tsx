"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  BookOpen, 
  DollarSign, 
  MessageSquare, 
  TrendingUp,
  Settings,
  X,
  ChevronLeft,
  ChevronRight,
  HelpCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: BookOpen, label: "Kurslar", href: "/dashboard/courses" },
  { icon: DollarSign, label: "Moliya", href: "/dashboard/finance" },
  { icon: MessageSquare, label: "Q&A / Chat", href: "/dashboard/qa" },
  { icon: TrendingUp, label: "Marketing", href: "/dashboard/marketing" },
  { icon: Settings, label: "Sozlamalar", href: "/dashboard/settings" },
];

export default function Sidebar({ isOpen, onClose, isCollapsed, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed top-0 left-0 h-screen bg-card border-r border-border z-50",
          "transition-all duration-300 ease-in-out",
          "flex flex-col",
          isOpen ? "translate-x-0" : "-translate-x-full",
          "lg:translate-x-0",
          isCollapsed ? "lg:w-20" : "lg:w-72",
          "w-72"
        )}
      >
        {/* Header */}
        <div className={cn(
          "flex items-center border-b border-border h-16 px-4",
          isCollapsed ? "justify-center" : "justify-between"
        )}>
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">S</span>
              </div>
              <div>
                <h2 className="text-base font-bold leading-none">Skillify</h2>
                <p className="text-xs text-muted-foreground leading-none mt-0.5">Expert Portal</p>
              </div>
            </div>
          )}
          
          {isCollapsed && (
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">S</span>
            </div>
          )}

          <button
            onClick={onClose}
            className="p-2 hover:bg-accent rounded-lg lg:hidden"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Menu items */}
        <nav className="flex-1 overflow-y-auto px-3 py-6 scrollbar-hide">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-lg",
                      "transition-all duration-200 group relative",
                      isActive
                        ? "bg-primary text-primary-foreground font-semibold shadow-sm"
                        : "text-foreground hover:bg-accent font-medium",
                      isCollapsed && "justify-center px-3"
                    )}
                    title={isCollapsed ? item.label : undefined}
                  >
                    <Icon className={cn("flex-shrink-0", isCollapsed ? "w-6 h-6" : "w-5 h-5")} />
                    {!isCollapsed && <span className="truncate">{item.label}</span>}
                    
                    {/* Tooltip for collapsed state */}
                    {isCollapsed && (
                      <div className="absolute left-full ml-4 px-3 py-2 bg-popover border border-border text-popover-foreground text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none">
                        {item.label}
                      </div>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        
        {/* Footer */}
        <div className="border-t border-border p-4">
          {!isCollapsed ? (
            <div className="bg-primary/10 dark:bg-primary/20 rounded-lg p-4 transition-colors">
              <div className="flex items-center gap-2 mb-2">
                <HelpCircle className="w-4 h-4 text-primary" />
                <p className="text-xs font-semibold">Yordam kerakmi?</p>
              </div>
              <p className="text-xs text-muted-foreground mb-3">Qo'llanma va qo'llab-quvvatlash</p>
              <button className="w-full text-xs bg-primary text-primary-foreground py-2 rounded-md hover:bg-primary/90 transition-all font-medium shadow-sm">
                Yordam Markazi
              </button>
            </div>
          ) : (
            <button 
              className="w-full p-3 hover:bg-accent rounded-lg transition-colors group relative"
              title="Yordam Markazi"
            >
              <HelpCircle className="w-6 h-6 mx-auto" />
              <div className="absolute left-full ml-4 px-3 py-2 bg-popover border border-border text-popover-foreground text-sm rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50 pointer-events-none">
                Yordam Markazi
              </div>
            </button>
          )}
        </div>

        {/* Collapse Toggle - Desktop only */}
        <button
          onClick={onToggleCollapse}
          className={cn(
            "hidden lg:flex absolute -right-3 top-20",
            "w-7 h-7 bg-card border-2 border-border rounded-full",
            "items-center justify-center hover:bg-accent transition-all shadow-md",
            "hover:scale-110 z-50"
          )}
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </aside>
    </>
  );
}
