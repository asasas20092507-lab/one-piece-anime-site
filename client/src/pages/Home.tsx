import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import AnimeCard from "@/components/AnimeCard";
import { Link } from "wouter";
import { Skull, Compass, Anchor } from "lucide-react";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { user } = useAuth();

  // Fetch trending anime
  const { data: trendingAnime } = trpc.anime.list.useQuery({
    limit: 6,
    offset: 0,
  });

  // Fetch popular manga
  const { data: popularManga } = trpc.manga.list.useQuery({
    limit: 6,
    offset: 0,
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 px-4 bg-gradient-to-b from-accent/10 to-background border-b-4 border-accent">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Skull className="w-8 h-8 text-accent" />
                <h1 className="pirate-heading text-5xl">Anime Voyage</h1>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Embark on an epic journey through the world of anime and manga. Discover trending
                series, track your watchlist, and join the pirate crew of anime enthusiasts.
              </p>

              <div className="flex gap-4 flex-wrap">
                <Link href="/anime">
                  <Button className="btn-primary">
                    <Compass className="w-4 h-4 mr-2" />
                    Explore Anime
                  </Button>
                </Link>
                {!user && (
                  <a href={getLoginUrl()}>
                    <Button variant="outline">
                      <Anchor className="w-4 h-4 mr-2" />
                      Join the Crew
                    </Button>
                  </a>
                )}
              </div>
            </div>

            {/* Right Decoration */}
            <div className="hidden md:flex items-center justify-center">
              <div className="relative w-64 h-64">
                <div className="absolute inset-0 bg-accent/20 rounded-full blur-3xl" />
                <div className="relative flex items-center justify-center h-full">
                  <Skull className="w-40 h-40 text-accent/50" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Anime Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="mb-8">
            <h2 className="pirate-heading text-3xl mb-2">Trending Now</h2>
            <div className="w-12 h-1 bg-accent rounded-full" />
          </div>

          {trendingAnime && trendingAnime.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {trendingAnime.slice(0, 3).map((anime) => (
                  <Link key={anime.id} href={`/anime/${anime.id}`}>
                    <AnimeCard anime={anime} />
                  </Link>
                ))}
              </div>

              <div className="text-center">
                <Link href="/anime">
                  <Button variant="outline" className="border-2 border-accent">
                    View All Anime
                  </Button>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>No anime available yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Popular Manga Section */}
      <section className="py-16 px-4 bg-card/50 border-y-2 border-accent">
        <div className="container mx-auto">
          <div className="mb-8">
            <h2 className="pirate-heading text-3xl mb-2">Popular Manga</h2>
            <div className="w-12 h-1 bg-accent rounded-full" />
          </div>

          {popularManga && popularManga.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {popularManga.slice(0, 3).map((manga) => (
                  <Link key={manga.id} href={`/manga/${manga.id}`}>
                    <div className="wanted-poster cursor-pointer group">
                      <div className="wanted-label">MANGA</div>

                      <div className="relative overflow-hidden rounded-lg mb-4 h-64">
                        {manga.posterUrl ? (
                          <img
                            src={manga.posterUrl}
                            alt={manga.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full bg-background flex items-center justify-center">
                            <span className="text-muted text-center px-4">No Image</span>
                          </div>
                        )}
                      </div>

                      <div className="space-y-2">
                        <h3 className="pirate-heading text-lg line-clamp-2">{manga.title}</h3>

                        <div className="flex items-center justify-between">
                          <span className="text-xs px-2 py-1 bg-accent text-accent-foreground rounded font-bold">
                            {manga.status}
                          </span>
                          {manga.rating && (
                            <span className="text-sm font-bold text-accent">{manga.rating}/10</span>
                          )}
                        </div>

                        {manga.author && (
                          <p className="text-xs text-muted-foreground">Author: {manga.author}</p>
                        )}

                        {manga.genres && (
                          <p className="text-xs text-muted line-clamp-2">{manga.genres}</p>
                        )}

                        <div className="pt-2 border-t border-border">
                          <p className="text-xs text-muted">
                            {manga.totalChapters ? `${manga.totalChapters} Chapters` : "TBA"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="text-center">
                <Link href="/manga">
                  <Button variant="outline" className="border-2 border-accent">
                    View All Manga
                  </Button>
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>No manga available yet</p>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="mb-8">
            <h2 className="pirate-heading text-3xl mb-2">Why Join Our Crew?</h2>
            <div className="w-12 h-1 bg-accent rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <Skull className="w-8 h-8" />,
                title: "Vast Catalog",
                description: "Explore thousands of anime and manga titles from all genres",
              },
              {
                icon: <Compass className="w-8 h-8" />,
                title: "Track Progress",
                description: "Keep track of your watchlist and reading history",
              },
              {
                icon: <Anchor className="w-8 h-8" />,
                title: "Community",
                description: "Join a pirate crew of anime and manga enthusiasts",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-card p-6 rounded-lg border-2 border-border hover:border-accent transition-all group"
              >
                <div className="text-accent mb-4 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="pirate-heading text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-accent/10 border-t-4 border-accent">
        <div className="container mx-auto text-center">
          <h2 className="pirate-heading text-3xl mb-4">Ready to Set Sail?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Create an account to save your favorite anime, track your reading progress, and join
            our community of anime enthusiasts.
          </p>
          {!user ? (
            <a href={getLoginUrl()}>
              <Button className="btn-primary btn-lg">
                <Anchor className="w-5 h-5 mr-2" />
                Join the Crew Now
              </Button>
            </a>
          ) : (
            <Link href="/anime">
              <Button className="btn-primary btn-lg">
                <Compass className="w-5 h-5 mr-2" />
                Start Exploring
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t-2 border-accent py-8 px-4">
        <div className="container mx-auto text-center text-muted-foreground text-sm">
          <p>&copy; 2026 Anime Voyage. All rights reserved.</p>
          <p className="mt-2">Sailing the seas of anime and manga...</p>
        </div>
      </footer>
    </div>
  );
}
