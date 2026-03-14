"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Github, 
  Search, 
  Menu, 
  X, 
  Command, 
  Disc, 
  Moon, 
  Sun,
  LayoutGrid,
  Library,
  Layers,
  User
} from "lucide-react";
import { cn } from "@/lib/utils";

const NavItem = ({ label, href, icon: Icon }: { label: string, href: string, icon: any }) => (
  <a 
    href={href} 
    className="group flex items-center gap-2 px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors relative"
  >
    <Icon className="w-4 h-4" />
    {label}
    <motion.div 
      className="absolute bottom-0 left-0 h-0.5 bg-primary w-0 group-hover:w-full transition-all duration-300" 
    />
  </a>
);

export function Navbar({ onLoginClick }: { onLoginClick?: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    // Sync state with manual class if needed
    const isDark = document.documentElement.classList.contains("dark");
    setIsDarkMode(isDark);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsSearchOpen(true);
      }
      if (e.key === "Escape") {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle("dark");
  };

  const navLinks = [
    { label: "Components", href: "#", icon: LayoutGrid },
    { label: "Templates", href: "#", icon: Library },
    { label: "Showcase", href: "#", icon: Layers },
  ];

  const searchResults = [
    { title: "Globe Hero", description: "3D interactive globe component", category: "Components" },
    { title: "Navigation", description: "Magic UI style navbar", category: "Components" },
    { title: "Authentication", description: "Ready to use auth templates", category: "Templates" },
    { title: "Dark Mode", description: "Theming and color utilities", category: "Guides" },
  ].filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          isScrolled 
            ? "bg-black/80 backdrop-blur-md py-3 shadow-sm border-border" 
            : "bg-transparent py-5 border-transparent"
        )}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-8">
            <a href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="text-primary-foreground font-black text-lg">M</span>
              </div>
              <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/60">
                Magic UI
              </span>
            </a>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center">
              {navLinks.map((link) => (
                <NavItem key={link.label} {...link} />
              ))}
            </nav>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* Search Box */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="hidden lg:flex items-center gap-2 px-3 py-1.5 bg-muted/50 border border-border rounded-lg text-muted-foreground hover:border-primary/50 transition-all cursor-text w-64 group text-left"
            >
              <Search className="w-4 h-4 group-hover:text-primary transition-colors" />
              <span className="text-sm">Search documentation...</span>
              <div className="ml-auto flex items-center gap-1 px-1.5 py-0.5 bg-background border border-border rounded text-[10px] uppercase font-bold">
                <Command className="w-2.5 h-2.5" />
                <span>K</span>
              </div>
            </button>

            <div className="h-6 w-px bg-border hidden sm:block" />

            {/* Login Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onLoginClick}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg font-bold text-sm shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all border border-primary/20 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <User className="w-4 h-4" />
              <span>Login</span>
            </motion.button>

            {/* Social Icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              <a href="#" className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all flex items-center gap-2 group">
                <Github className="w-5 h-5" />
                <span className="text-xs font-bold hidden xl:block">20,382</span>
              </a>
              <a href="#" className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all flex items-center gap-2">
                <Disc className="w-5 h-5" />
                <div className="flex items-center gap-1.5 hidden xl:flex">
                   <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                   <span className="text-xs font-bold">187</span>
                </div>
              </a>
              <button 
                onClick={toggleDarkMode}
                className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-all duration-300"
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-foreground hover:bg-muted/50 rounded-lg"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-background border-b border-border p-6 md:hidden shadow-xl"
            >
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.label}
                    href={link.href}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-muted/50 text-foreground font-medium transition-all"
                  >
                    <link.icon className="w-5 h-5 text-primary" />
                    {link.label}
                  </a>
                ))}
                <div className="h-px bg-border my-2" />
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsSearchOpen(true);
                  }}
                  className="flex items-center gap-2 p-3 bg-muted/30 border border-border rounded-xl w-full text-left"
                >
                   <Search className="w-5 h-5 text-muted-foreground" />
                   <span className="text-muted-foreground">Search docs...</span>
                </button>
                <div className="h-px bg-border my-2" />
                <button 
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onLoginClick?.();
                  }}
                  className="flex items-center gap-3 p-4 bg-primary text-primary-foreground rounded-xl w-full font-bold shadow-lg shadow-primary/10"
                >
                  <User className="w-5 h-5" />
                  Sign In to Magic UI
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Search Modal (Command Palette) */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSearchOpen(false)}
              className="absolute inset-0 bg-background/40 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="relative w-full max-w-2xl bg-popover border border-border rounded-2xl shadow-2xl overflow-hidden"
            >
              <div className="flex items-center px-4 border-b border-border bg-muted/20">
                <Search className="w-5 h-5 text-muted-foreground" />
                <input 
                  autoFocus
                  placeholder="Search documentation..."
                  className="w-full px-4 py-4 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button 
                  onClick={() => setIsSearchOpen(false)}
                  className="p-1 hover:bg-muted rounded text-xs font-mono border border-border"
                >
                  ESC
                </button>
              </div>

              <div className="max-h-[400px] overflow-y-auto p-2">
                {searchResults.length > 0 ? (
                  <div className="space-y-1">
                    {searchResults.map((result, idx) => (
                      <button
                        key={idx}
                        className="w-full text-left p-3 rounded-xl hover:bg-accent/50 group transition-all flex items-center justify-between"
                        onClick={() => setIsSearchOpen(false)}
                      >
                        <div className="flex flex-col">
                          <span className="text-sm font-semibold text-foreground">{result.title}</span>
                          <span className="text-xs text-muted-foreground">{result.description}</span>
                        </div>
                        <span className="text-[10px] px-2 py-1 bg-muted border border-border rounded-full font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                          {result.category}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center text-muted-foreground flex flex-col items-center gap-3">
                    <Search className="w-10 h-10 opacity-20" />
                    <p>No results found for "{searchQuery}"</p>
                  </div>
                )}
              </div>

              <div className="p-3 border-t border-border bg-muted/30 flex items-center justify-between text-[11px] text-muted-foreground font-medium">
                <div className="flex gap-4">
                  <span className="flex items-center gap-1"><span className="p-0.5 border border-border bg-background rounded">↑↓</span> to navigate</span>
                  <span className="flex items-center gap-1"><span className="p-0.5 border border-border bg-background rounded">Enter</span> to select</span>
                </div>
                <span>Magic UI Search</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
