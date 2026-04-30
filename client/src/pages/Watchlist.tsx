import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import AnimeCard from "@/components/AnimeCard";
import { Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Watchlist() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [removingId, setRemovingId] = useState<number | null>(null);

  const { data: watchlist, refetch } = trpc.watchlist.getByUser.useQuery(undefined, {
    enabled: !!user,
  });

  const removeFromWatchlist = trpc.watchlist.remove.useMutation({
    onSuccess: () => {
      toast.success("Removed from watchlist!");
      refetch();
    },
    onError: () => {
      toast.error("Failed to remove from watchlist");
    },
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground text-lg">Please log in to view your watchlist</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="pirate-heading text-4xl mb-2">My Watchlist</h1>
          <div className="w-16 h-1 bg-accent rounded-full" />
          {watchlist && (
            <p className="text-muted-foreground mt-2">{watchlist.length} anime in your watchlist</p>
          )}
        </div>

        {/* Watchlist Grid */}
        {watchlist && watchlist.length > 0 ? (
          <div className="space-y-8">
            {watchlist.map((item) => (
              <div
                key={item.id}
                className="bg-card p-6 rounded-lg border-2 border-border hover:border-accent transition-all"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-bold text-lg text-accent">Anime ID: {item.animeId}</p>
                    <p className="text-sm text-muted-foreground">
                      Last watched: Episode {item.lastWatchedEpisode}
                    </p>
                    <p className="text-xs text-muted">
                      Added: {new Date(item.addedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setRemovingId(item.animeId);
                      removeFromWatchlist.mutate(item.animeId);
                    }}
                    disabled={removingId === item.animeId}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>

                {/* Progress Bar */}
                {item.lastWatchedEpisode && (
                  <div className="w-full bg-background rounded-full h-2">
                    <div
                      className="bg-accent h-2 rounded-full transition-all"
                      style={{ width: `${(item.lastWatchedEpisode / 12) * 100}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-card rounded-lg border-2 border-border">
            <p className="text-muted-foreground text-lg">Your watchlist is empty</p>
            <p className="text-muted text-sm mt-2">Start adding anime to your watchlist!</p>
            <Button
              className="btn-primary mt-6"
              onClick={() => navigate("/anime")}
            >
              Browse Anime
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
