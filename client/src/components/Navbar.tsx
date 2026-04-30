import { Link, useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Button } from "@/components/ui/button";
import { Skull, Compass, LogOut, User, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const { user, logout, loading } = useAuth();

  const isActive = (path: string) => location === path;

  const handleLogout = async () => {
    await logout();
  };

  return (
    <nav className="nav-pirate sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer group">
              <Skull className="w-8 h-8 text-accent group-hover:text-opacity-80" />
              <h1 className="pirate-heading text-xl">Anime Voyage</h1>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/anime">
              <a className={`flex items-center gap-2 font-bold transition-colors ${
                isActive("/anime") ? "text-accent" : "text-foreground hover:text-accent"
              }`}>
                <Compass className="w-5 h-5" />
                Anime
              </a>
            </Link>
            <Link href="/manga">
              <a className={`flex items-center gap-2 font-bold transition-colors ${
                isActive("/manga") ? "text-accent" : "text-foreground hover:text-accent"
              }`}>
                <span>📖</span>
                Manga
              </a>
            </Link>
            {user && (
              <Link href="/watchlist">
                <a className={`flex items-center gap-2 font-bold transition-colors ${
                  isActive("/watchlist") ? "text-accent" : "text-foreground hover:text-accent"
                }`}>
                  <span>⭐</span>
                  Watchlist
                </a>
              </Link>
            )}
          </div>

          {/* Auth Section */}
          <div className="hidden md:flex items-center gap-4">
            {loading ? (
              <div className="w-8 h-8 bg-muted rounded-full animate-pulse" />
            ) : user ? (
              <div className="flex items-center gap-4">
                <Link href="/profile">
                  <Button variant="ghost" size="sm" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    {user.name || "Profile"}
                  </Button>
                </Link>
                {user.role === "admin" && (
                  <Link href="/admin">
                    <Button variant="outline" size="sm">
                      Admin
                    </Button>
                  </Link>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </div>
            ) : (
              <a href={getLoginUrl()}>
                <Button className="btn-primary">Login</Button>
              </a>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-accent"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-4 border-t border-border pt-4">
            <Link href="/anime">
              <a className="block font-bold text-foreground hover:text-accent transition-colors">
                Anime
              </a>
            </Link>
            <Link href="/manga">
              <a className="block font-bold text-foreground hover:text-accent transition-colors">
                Manga
              </a>
            </Link>
            {user && (
              <Link href="/watchlist">
                <a className="block font-bold text-foreground hover:text-accent transition-colors">
                  Watchlist
                </a>
              </Link>
            )}
            <div className="pt-4 border-t border-border space-y-2">
              {user ? (
                <>
                  <Link href="/profile">
                    <Button variant="ghost" className="w-full justify-start">
                      Profile
                    </Button>
                  </Link>
                  {user.role === "admin" && (
                    <Link href="/admin">
                      <Button variant="outline" className="w-full">
                        Admin Panel
                      </Button>
                    </Link>
                  )}
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleLogout}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <a href={getLoginUrl()} className="block">
                  <Button className="btn-primary w-full">Login</Button>
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
