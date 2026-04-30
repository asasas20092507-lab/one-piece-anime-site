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
import Navbar from "@/components/Navbar";
import { Search, Filter } from "lucide-react";
import { Link } from "wouter";

export default function MangaCatalog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [page, setPage] = useState(0);
  const limit = 20;

  const { data: mangaList, isLoading } = trpc.manga.list.useQuery({
    limit,
    offset: page * limit,
  });

  const filteredManga = mangaList?.filter((manga) => {
    if (statusFilter && manga.status !== statusFilter) return false;
    if (searchQuery && !manga.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="pirate-heading text-4xl mb-2">Manga Catalog</h1>
          <div className="w-16 h-1 bg-accent rounded-full" />
        </div>

        {/* Search and Filter */}
        <div className="bg-card p-6 rounded-lg border-2 border-accent mb-8 space-y-4">
          <div className="flex gap-4 flex-col md:flex-row">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-5 h-5 text-muted" />
              <Input
                placeholder="Search manga..."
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
                <SelectItem value="hiatus">Hiatus</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Manga Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="shimmer-loading rounded-lg h-80" />
            ))}
          </div>
        ) : filteredManga && filteredManga.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {filteredManga.map((manga) => (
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
                        <div className="w-full h-full bg-card flex items-center justify-center">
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
                        <p className="text-xs text-muted-foreground">
                          Author: {manga.author}
                        </p>
                      )}

                      {manga.genres && (
                        <p className="text-xs text-muted line-clamp-2">
                          {manga.genres}
                        </p>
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

            {/* Pagination */}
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
                disabled={!mangaList || mangaList.length < limit}
              >
                Next
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No manga found.</p>
          </div>
        )}
      </div>
    </div>
  );
}
