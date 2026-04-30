import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Link } from "wouter";
import { ChevronRight, Skull } from "lucide-react";
import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";

export default function Home() {
  const { user, loading: authLoading } = useAuth();
  const { data: trendingAnime, isLoading: animeLoading } = trpc.anime.list.useQuery({
    limit: 12,
    offset: 0,
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Banner */}
      <section className="relative overflow-hidden py-20 md:py-32 bg-gradient-to-r from-card via-background to-card border-b-4 border-accent">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <Skull className="w-12 h-12 text-accent animate-bounce" />
                <h1 className="pirate-heading text-5xl md:text-6xl">Anime Voyage</h1>
              </div>
              
              <p className="text-xl text-muted-foreground max-w-lg">
                Embark on an epic journey through the world of anime and manga. Discover trending series, track your watchlist, and join the pirate crew of anime enthusiasts.
              </p>

              <div className="flex gap-4 pt-4">
                <Link href="/anime">
                  <Button className="btn-primary flex items-center gap-2">
                    Explore Anime
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </Link>
                {!user && !authLoading && (
                  <a href={getLoginUrl()}>
                    <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                      Join Now
                    </Button>
                  </a>
                )}
              </div>
            </div>

            {/* Hero Image */}
            <div className="relative h-96 hidden md:block">
              <div className="absolute inset-0 bg-gradient-to-br from-accent to-secondary opacity-20 rounded-lg transform rotate-3" />
              <div className="absolute inset-0 bg-gradient-to-tl from-accent to-secondary opacity-10 rounded-lg transform -rotate-3" />
              <div className="relative h-full flex items-center justify-center">
                <Skull className="w-48 h-48 text-accent opacity-30 animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Anime Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="mb-12">
            <h2 className="pirate-heading text-4xl mb-2">Trending Now</h2>
            <div className="w-16 h-1 bg-accent rounded-full" />
          </div>

          {animeLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="shimmer-loading rounded-lg h-80" />
              ))}
            </div>
          ) : trendingAnime && trendingAnime.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {trendingAnime.map((anime) => (
                <AnimeCard key={anime.id} anime={anime} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No anime found. Check back later!</p>
            </div>
          )}

          <div className="flex justify-center mt-12">
            <Link href="/anime">
              <Button className="btn-primary flex items-center gap-2">
                View All Anime
                <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-card border-y-4 border-accent">
        <div className="container mx-auto px-4">
          <h2 className="pirate-heading text-4xl mb-12 text-center">Why Join Our Crew?</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "🎬",
                title: "Watch Anime",
                description: "Stream your favorite anime with multiple dubbing and subtitle options.",
              },
              {
                icon: "📖",
                title: "Read Manga",
                description: "Read manga chapters with a smooth page-by-page viewer.",
              },
              {
                icon: "⭐",
                title: "Track Progress",
                description: "Keep track of your watchlist and reading history.",
              },
            ].map((feature, i) => (
              <div key={i} className="p-6 bg-background rounded-lg border-2 border-accent hover:shadow-lg transition-all">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-accent mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t-4 border-accent py-8">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold text-accent mb-4">Anime Voyage</h4>
              <p className="text-sm text-muted-foreground">Your ultimate anime and manga platform.</p>
            </div>
            <div>
              <h4 className="font-bold text-accent mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/anime"><a className="text-muted-foreground hover:text-accent">Browse Anime</a></Link></li>
                <li><Link href="/manga"><a className="text-muted-foreground hover:text-accent">Browse Manga</a></Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-accent mb-4">Community</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-accent">Discord</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-accent">Twitter</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-accent mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground hover:text-accent">Privacy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-accent">Terms</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2026 Anime Voyage. All rights reserved. ⚓</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
