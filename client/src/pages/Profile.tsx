import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import AnimeCard from "@/components/AnimeCard";
import { User, LogOut } from "lucide-react";

export default function Profile() {
  const { user, logout } = useAuth();
  const [, navigate] = useLocation();

  const { data: watchlist } = trpc.watchlist.getByUser.useQuery(undefined, {
    enabled: !!user,
  });

  const { data: readingHistory } = trpc.readingHistory.getByUser.useQuery(undefined, {
    enabled: !!user,
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground text-lg">Please log in to view your profile</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-card p-8 rounded-lg border-2 border-accent mb-8">
          <div className="flex items-center gap-6 mb-6">
            <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-accent-foreground" />
            </div>
            <div>
              <h1 className="pirate-heading text-3xl">{user.name || "Anonymous"}</h1>
              <p className="text-muted-foreground">{user.email}</p>
              <p className="text-sm text-accent font-bold capitalize">
                {user.role === "admin" ? "Admin User" : "Regular User"}
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={async () => {
                await logout();
                navigate("/");
              }}
              className="flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>

        {/* Watchlist Section */}
        <div className="mb-12">
          <div className="mb-8">
            <h2 className="pirate-heading text-3xl mb-2">My Watchlist</h2>
            <div className="w-16 h-1 bg-accent rounded-full" />
          </div>

          {watchlist && watchlist.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {watchlist.map((item) => (
                <div key={item.id} className="relative">
                  {/* Placeholder - in real app, would fetch anime data */}
                  <div className="bg-card p-4 rounded-lg border-2 border-accent">
                    <p className="text-muted-foreground">Anime ID: {item.animeId}</p>
                    <p className="text-sm text-muted">
                      Last watched: Episode {item.lastWatchedEpisode}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-card rounded-lg border-2 border-border">
              <p className="text-muted-foreground text-lg">Your watchlist is empty</p>
              <p className="text-muted text-sm mt-2">Start adding anime to your watchlist!</p>
            </div>
          )}
        </div>

        {/* Reading History Section */}
        <div>
          <div className="mb-8">
            <h2 className="pirate-heading text-3xl mb-2">Reading History</h2>
            <div className="w-16 h-1 bg-accent rounded-full" />
          </div>

          {readingHistory && readingHistory.length > 0 ? (
            <div className="space-y-4">
              {readingHistory.map((item) => (
                <div
                  key={item.id}
                  className="bg-card p-6 rounded-lg border-2 border-border hover:border-accent transition-all"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold">Manga ID: {item.mangaId}</p>
                      <p className="text-sm text-muted-foreground">
                        Chapter {item.lastReadChapter}, Page {item.lastReadPage}
                      </p>
                    </div>
                    <span className="text-xs text-muted">
                      {new Date(item.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-card rounded-lg border-2 border-border">
              <p className="text-muted-foreground text-lg">No reading history yet</p>
              <p className="text-muted text-sm mt-2">Start reading manga to build your history!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
