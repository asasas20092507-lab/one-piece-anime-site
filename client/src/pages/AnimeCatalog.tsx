import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import AnimeCard from "@/components/AnimeCard";
import Navbar from "@/components/Navbar";
import { Search, Filter } from "lucide-react";

export default function AnimeCatalog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [page, setPage] = useState(0);
  const limit = 20;

  const { data: animeList, isLoading } = trpc.anime.list.useQuery({
    limit,
    offset: page * limit,
  });

  const { data: searchResults } = trpc.anime.search.useQuery(searchQuery, {
    enabled: searchQuery.length > 0,
  });

  const displayAnime = searchQuery ? searchResults : animeList;

  const filteredAnime = displayAnime?.filter((anime) => {
    if (statusFilter && anime.status !== statusFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="pirate-heading text-4xl mb-2">Anime Catalog</h1>
          <div className="w-16 h-1 bg-accent rounded-full" />
        </div>

        {/* Search and Filter */}
        <div className="bg-card p-6 rounded-lg border-2 border-accent mb-8 space-y-4">
          <div className="flex gap-4 flex-col md:flex-row">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted" />
              <Input
                placeholder="Search anime..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(0);
                }}
                className="pl-10"
              />
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Status</SelectItem>
                <SelectItem value="ongoing">Ongoing</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
                <SelectItem value="upcoming">Upcoming</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {searchQuery && (
            <div className="text-sm text-muted-foreground">
              Found {searchResults?.length || 0} results for "{searchQuery}"
            </div>
          )}
        </div>

        {/* Anime Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="shimmer-loading rounded-lg h-80" />
            ))}
          </div>
        ) : filteredAnime && filteredAnime.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {filteredAnime.map((anime) => (
                <AnimeCard key={anime.id} anime={anime} />
              ))}
            </div>

            {/* Pagination */}
            {!searchQuery && (
              <div className="flex justify-center gap-4 py-8">
                <Button
                  variant="outline"
                  onClick={() => setPage(Math.max(0, page - 1))}
                  disabled={page === 0}
                >
                  Previous
                </Button>
                <span className="flex items-center text-muted-foreground">
                  Page {page + 1}
                </span>
                <Button
                  variant="outline"
                  onClick={() => setPage(page + 1)}
                  disabled={!animeList || animeList.length < limit}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No anime found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
