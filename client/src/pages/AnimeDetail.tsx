import { useRoute } from "wouter";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import { Star, Heart, Share2, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function AnimeDetail() {
  const [match, params] = useRoute("/anime/:id");
  const animeId = params?.id ? parseInt(params.id) : null;
  const [selectedEpisode, setSelectedEpisode] = useState<number | null>(null);
  const [selectedSource, setSelectedSource] = useState<string>("");
  const [isInWatchlist, setIsInWatchlist] = useState(false);
  const [timeUntilNext, setTimeUntilNext] = useState<string>("");

  const { user } = useAuth();

  // Fetch anime details
  const { data: anime, isLoading: animeLoading } = trpc.anime.getById.useQuery(animeId!, {
    enabled: !!animeId,
  });

  // Fetch episodes
  const { data: episodes } = trpc.episodes.getByAnimeId.useQuery(animeId!, {
    enabled: !!animeId,
  });

  // Fetch video sources for selected episode
  const { data: videoSources } = trpc.videoSources.getByEpisodeId.useQuery(
    selectedEpisode || 0,
    { enabled: !!selectedEpisode }
  );

  // Watchlist mutations
  const addToWatchlist = trpc.watchlist.add.useMutation({
    onSuccess: () => {
      setIsInWatchlist(true);
      toast.success("Added to watchlist!");
    },
  });

  // Calculate countdown to next episode
  useEffect(() => {
    if (!anime?.nextEpisodeDate) return;

    const updateCountdown = () => {
      const now = new Date().getTime();
      const nextDate = new Date(anime.nextEpisodeDate!).getTime();
      const diff = nextDate - now;

      if (diff <= 0) {
        setTimeUntilNext("Airing now!");
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      if (days > 0) {
        setTimeUntilNext(`${days}d ${hours}h`);
      } else if (hours > 0) {
        setTimeUntilNext(`${hours}h ${minutes}m`);
      } else {
        setTimeUntilNext(`${minutes}m`);
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000); // Update every minute
    return () => clearInterval(interval);
  }, [anime?.nextEpisodeDate]);

  const removeFromWatchlist = trpc.watchlist.remove.useMutation({
    onSuccess: () => {
      setIsInWatchlist(false);
      toast.success("Removed from watchlist!");
    },
  });

  if (!match) return null;

  if (animeLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="shimmer-loading h-96 rounded-lg" />
        </div>
      </div>
    );
  }

  if (!anime) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground text-lg">Anime not found</p>
        </div>
      </div>
    );
  }

  const currentEpisode = episodes?.find((e) => e.episodeNumber === selectedEpisode);
  const currentVideoSource = videoSources?.find((v) => v.sourceName === selectedSource);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Poster */}
          <div className="md:col-span-1">
            <div className="wanted-poster">
              <div className="wanted-label">WANTED</div>
              {anime.posterUrl ? (
                <img
                  src={anime.posterUrl}
                  alt={anime.title}
                  className="w-full rounded-lg"
                />
              ) : (
                <div className="w-full h-96 bg-card flex items-center justify-center rounded-lg">
                  <span className="text-muted">No Image</span>
                </div>
              )}
            </div>

            {user && (
              <div className="mt-4 space-y-2">
                {isInWatchlist ? (
                  <Button
                    variant="outline"
                    className="w-full border-accent text-accent"
                    onClick={() => removeFromWatchlist.mutate(anime.id)}
                  >
                    <Heart className="w-4 h-4 mr-2 fill-current" />
                    In Watchlist
                  </Button>
                ) : (
                  <Button
                    className="btn-primary w-full"
                    onClick={() => addToWatchlist.mutate(anime.id)}
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Add to Watchlist
                  </Button>
                )}
                <Button variant="outline" className="w-full">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="md:col-span-2 space-y-6">
            <div>
              <h1 className="pirate-heading text-4xl mb-2">{anime.title}</h1>
              <div className="flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-accent fill-accent" />
                  <span className="font-bold text-lg">{anime.rating || "N/A"}/10</span>
                </div>
                <span className="px-3 py-1 bg-accent text-accent-foreground rounded font-bold text-sm">
                  {anime.status}
                </span>
                {anime.year && (
                  <span className="text-muted-foreground">{anime.year}</span>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-bold text-accent">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {anime.description || "No description available"}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {anime.studio && (
                <div>
                  <h4 className="font-bold text-accent text-sm">Studio</h4>
                  <p className="text-muted-foreground">{anime.studio}</p>
                </div>
              )}
              {anime.totalEpisodes && (
                <div>
                  <h4 className="font-bold text-accent text-sm">Episodes</h4>
                  <p className="text-muted-foreground">{anime.totalEpisodes}</p>
                </div>
              )}
              {anime.genres && (
                <div className="col-span-2">
                  <h4 className="font-bold text-accent text-sm">Genres</h4>
                  <p className="text-muted-foreground">{anime.genres}</p>
                </div>
              )}
            </div>

            {anime.nextEpisodeDate && (
              <div className="bg-accent/10 p-4 rounded-lg border-2 border-accent">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-accent" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">Next Episode Airs In</p>
                    <div className="flex items-baseline gap-2">
                      <p className="font-bold text-lg text-accent">{timeUntilNext || "Loading..."}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(anime.nextEpisodeDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}













          </div>
        </div>

        {/* Video Player Section */}
        <div className="bg-card p-6 rounded-lg border-2 border-accent mb-8">
          <h2 className="pirate-heading text-2xl mb-4">Watch</h2>

          {episodes && episodes.length > 0 ? (
            <div className="space-y-4">
              {/* Episode Selector */}
              <Select
                value={selectedEpisode?.toString() || ""}
                onValueChange={(val) => {
                  setSelectedEpisode(parseInt(val));
                  setSelectedSource("");
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select an episode" />
                </SelectTrigger>
                <SelectContent>
                  {episodes.map((ep) => (
                    <SelectItem key={ep.id} value={ep.episodeNumber.toString()}>
                      Episode {ep.episodeNumber}
                      {ep.title ? ` - ${ep.title}` : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Source Selector */}
              {selectedEpisode && videoSources && videoSources.length > 0 && (
                <Select value={selectedSource} onValueChange={setSelectedSource}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a source" />
                  </SelectTrigger>
                  <SelectContent>
                    {videoSources.map((source) => (
                      <SelectItem key={source.id} value={source.sourceName}>
                        {source.sourceName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}

              {/* Video Player */}
              {currentVideoSource && (
                <div className="mt-6">
                  <div className="bg-black rounded-lg overflow-hidden aspect-video">
                    <iframe
                      width="100%"
                      height="100%"
                      src={currentVideoSource.videoUrl}
                      title={`Episode ${selectedEpisode}`}
                      allowFullScreen
                      frameBorder="0"
                    />
                  </div>

                  {currentEpisode?.description && (
                    <div className="mt-4 p-4 bg-background rounded-lg">
                      <h4 className="font-bold text-accent mb-2">Episode Description</h4>
                      <p className="text-muted-foreground text-sm">
                        {currentEpisode.description}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          ) : (
            <p className="text-muted-foreground">No episodes available yet</p>
          )}
        </div>

        {/* Episodes List */}
        {episodes && episodes.length > 0 && (
          <div className="bg-card p-6 rounded-lg border-2 border-accent">
            <h2 className="pirate-heading text-2xl mb-4">Episodes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {episodes.map((episode) => (
                <button
                  key={episode.id}
                  onClick={() => {
                    setSelectedEpisode(episode.episodeNumber);
                    setSelectedSource("");
                  }}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedEpisode === episode.episodeNumber
                      ? "border-accent bg-accent bg-opacity-10"
                      : "border-border hover:border-accent"
                  }`}
                >
                  <p className="font-bold">Episode {episode.episodeNumber}</p>
                  {episode.title && <p className="text-sm text-muted-foreground">{episode.title}</p>}
                  {episode.airDate && (
                    <p className="text-xs text-muted">
                      {new Date(episode.airDate).toLocaleDateString()}
                    </p>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
