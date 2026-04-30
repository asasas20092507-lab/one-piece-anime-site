import { Anime } from "@shared/types";
import { Link } from "wouter";
import { Star } from "lucide-react";

interface AnimeCardProps {
  anime: Anime;
}

export default function AnimeCard({ anime }: AnimeCardProps) {
  return (
    <Link href={`/anime/${anime.id}`}>
      <div className="wanted-poster cursor-pointer group">
        <div className="wanted-label">WANTED</div>
        
        <div className="relative overflow-hidden rounded-lg mb-4 h-64">
          {anime.posterUrl ? (
            <img
              src={anime.posterUrl}
              alt={anime.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-card flex items-center justify-center">
              <span className="text-muted text-center px-4">No Image</span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <h3 className="pirate-heading text-lg line-clamp-2">{anime.title}</h3>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-accent fill-accent" />
              <span className="text-sm font-bold text-accent">{anime.rating || "N/A"}</span>
            </div>
            <span className="text-xs px-2 py-1 bg-accent text-accent-foreground rounded font-bold">
              {anime.status}
            </span>
          </div>

          {anime.genres && (
            <p className="text-xs text-muted line-clamp-2">
              {anime.genres}
            </p>
          )}

          {anime.studio && (
            <p className="text-xs text-muted-foreground">
              Studio: {anime.studio}
            </p>
          )}

          <div className="pt-2 border-t border-border">
            <p className="text-xs text-muted">
              {anime.totalEpisodes ? `${anime.totalEpisodes} Episodes` : "TBA"}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
