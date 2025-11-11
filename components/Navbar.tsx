"use client";

import { Menu, Bell, Search, User, ChevronDown, Sun, Moon, Monitor } from "lucide-react";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onMenuClick: () => void;
  isCollapsed: boolean;
}

export default function Navbar({ onMenuClick, isCollapsed }: NavbarProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <nav className="bg-card/95 backdrop-blur-md border-b border-border fixed top-0 left-0 right-0 z-50 h-16 shadow-sm">
      <div className="flex items-center h-full">
        {/* Sidebar Logo Area */}
        <div className={cn(
          "flex items-center justify-between border-r border-border h-full px-4 transition-all duration-300",
          isCollapsed ? "w-20" : "w-72"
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
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mx-auto">
              <span className="text-primary-foreground font-bold text-sm">S</span>
            </div>
          )}
        </div>

        {/* Main Navbar Content */}
        <div className="flex items-center justify-between flex-1 h-full px-6">
          <div className="flex items-center gap-4 flex-1">
            <button
              onClick={onMenuClick}
              className="p-2 hover:bg-accent rounded-lg lg:hidden transition-all active:scale-95"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            {/* Search */}
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Kurslar, talabalar, tranzaksiyalarni qidirish..."
                className="w-full pl-10 pr-4 py-2 text-sm bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring transition-all"
              />
            </div>
          </div>

        <div className="flex items-center gap-2">
          {/* Theme Toggle */}
          <div className="relative">
            <button 
              onClick={() => setShowThemeMenu(!showThemeMenu)}
              className="p-2 hover:bg-accent rounded-lg transition-all active:scale-95"
              title="Tema"
            >
              {theme === "light" && <Sun className="w-5 h-5 text-amber-500" />}
              {theme === "dark" && <Moon className="w-5 h-5 text-blue-500" />}
              {theme === "system" && <Monitor className="w-5 h-5" />}
            </button>

            {showThemeMenu && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowThemeMenu(false)}
                />
                <div className="absolute right-0 mt-2 w-44 bg-popover border border-border rounded-lg shadow-xl py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <button
                    onClick={() => {
                      setTheme("light");
                      setShowThemeMenu(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-accent transition-colors",
                      theme === "light" && "bg-accent font-medium"
                    )}
                  >
                    <Sun className="w-4 h-4 text-amber-500" />
                    <span>Yorug'</span>
                  </button>
                  <button
                    onClick={() => {
                      setTheme("dark");
                      setShowThemeMenu(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-accent transition-colors",
                      theme === "dark" && "bg-accent font-medium"
                    )}
                  >
                    <Moon className="w-4 h-4 text-blue-500" />
                    <span>Qorong'i</span>
                  </button>
                  <button
                    onClick={() => {
                      setTheme("system");
                      setShowThemeMenu(false);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-accent transition-colors",
                      theme === "system" && "bg-accent font-medium"
                    )}
                  >
                    <Monitor className="w-4 h-4" />
                    <span>Tizim</span>
                  </button>
                </div>
              </>
            )}
          </div>
          
          {/* Notifications */}
          <button className="p-2 hover:bg-accent rounded-lg relative transition-all active:scale-95" title="Bildirishnomalar">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full ring-2 ring-card animate-pulse"></span>
          </button>
          
          {/* Profile */}
          <div className="flex items-center gap-3 pl-3 border-l border-border ml-1">
            <div className="hidden md:block text-right">
              <p className="text-sm font-semibold leading-tight">Kamol Ergashev</p>
              <p className="text-xs text-muted-foreground leading-tight">O'qituvchi</p>
            </div>
            <button className="flex items-center gap-2 p-1.5 hover:bg-accent rounded-lg transition-all active:scale-95">
              <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center ring-2 ring-background">
                <User className="w-5 h-5 text-primary-foreground" />
              </div>
              <ChevronDown className="w-4 h-4 hidden md:block" />
            </button>
          </div>
        </div>
        </div>
      </div>
    </nav>
  );
}
