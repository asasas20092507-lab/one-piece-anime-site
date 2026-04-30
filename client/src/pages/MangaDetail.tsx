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
import { Star, Heart, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function MangaDetail() {
  const [match, params] = useRoute("/manga/:id");
  const mangaId = params?.id ? parseInt(params.id) : null;
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  const { user } = useAuth();

  // Fetch manga details
  const { data: manga, isLoading: mangaLoading } = trpc.manga.getById.useQuery(mangaId!, {
    enabled: !!mangaId,
  });

  // Fetch chapters
  const { data: chapters } = trpc.chapters.getByMangaId.useQuery(mangaId!, {
    enabled: !!mangaId,
  });

  // Fetch pages for selected chapter
  const { data: pages } = trpc.mangaPages.getByChapterId.useQuery(
    selectedChapter || 0,
    { enabled: !!selectedChapter }
  );

  if (!match) return null;

  if (mangaLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <div className="shimmer-loading h-96 rounded-lg" />
        </div>
      </div>
    );
  }

  if (!manga) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground text-lg">Manga not found</p>
        </div>
      </div>
    );
  }

  const currentPageData = pages?.[currentPage - 1];
  const totalPages = pages?.length || 0;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Poster */}
          <div className="md:col-span-1">
            <div className="wanted-poster">
              <div className="wanted-label">MANGA</div>
              {manga.posterUrl ? (
                <img
                  src={manga.posterUrl}
                  alt={manga.title}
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
                <Button className="btn-primary w-full">
                  <Heart className="w-4 h-4 mr-2" />
                  Add to List
                </Button>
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
              <h1 className="pirate-heading text-4xl mb-2">{manga.title}</h1>
              <div className="flex items-center gap-4 flex-wrap">
                {manga.rating && (
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 text-accent fill-accent" />
                    <span className="font-bold text-lg">{manga.rating}/10</span>
                  </div>
                )}
                <span className="px-3 py-1 bg-accent text-accent-foreground rounded font-bold text-sm">
                  {manga.status}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h3 className="font-bold text-accent">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {manga.description || "No description available"}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {manga.author && (
                <div>
                  <h4 className="font-bold text-accent text-sm">Author</h4>
                  <p className="text-muted-foreground">{manga.author}</p>
                </div>
              )}
              {manga.totalChapters && (
                <div>
                  <h4 className="font-bold text-accent text-sm">Chapters</h4>
                  <p className="text-muted-foreground">{manga.totalChapters}</p>
                </div>
              )}
              {manga.genres && (
                <div className="col-span-2">
                  <h4 className="font-bold text-accent text-sm">Genres</h4>
                  <p className="text-muted-foreground">{manga.genres}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Reader Section */}
        <div className="bg-card p-6 rounded-lg border-2 border-accent mb-8">
          <h2 className="pirate-heading text-2xl mb-4">Read</h2>

          {chapters && chapters.length > 0 ? (
            <div className="space-y-4">
              {/* Chapter Selector */}
              <Select
                value={selectedChapter?.toString() || ""}
                onValueChange={(val) => {
                  setSelectedChapter(parseInt(val));
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a chapter" />
                </SelectTrigger>
                <SelectContent>
                  {chapters.map((ch) => (
                    <SelectItem key={ch.id} value={ch.chapterNumber.toString()}>
                      Chapter {ch.chapterNumber}
                      {ch.title ? ` - ${ch.title}` : ""}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Page Viewer */}
              {selectedChapter && pages && pages.length > 0 && (
                <div className="mt-6 space-y-4">
                  {/* Page Display */}
                  <div className="bg-black rounded-lg overflow-hidden">
                    {currentPageData ? (
                      <img
                        src={currentPageData.imageUrl}
                        alt={`Page ${currentPage}`}
                        className="w-full h-auto"
                      />
                    ) : (
                      <div className="w-full h-96 flex items-center justify-center">
                        <span className="text-muted">Loading page...</span>
                      </div>
                    )}
                  </div>

                  {/* Page Navigation */}
                  <div className="flex items-center justify-between">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft className="w-4 h-4 mr-2" />
                      Previous
                    </Button>

                    <div className="text-center">
                      <p className="font-bold">
                        Page {currentPage} of {totalPages}
                      </p>
                      <Select
                        value={currentPage.toString()}
                        onValueChange={(val) => setCurrentPage(parseInt(val))}
                      >
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {pages.map((_, idx) => (
                            <SelectItem key={idx} value={(idx + 1).toString()}>
                              Page {idx + 1}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <Button
                      variant="outline"
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                    >
                      Next
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-muted-foreground">No chapters available yet</p>
          )}
        </div>

        {/* Chapters List */}
        {chapters && chapters.length > 0 && (
          <div className="bg-card p-6 rounded-lg border-2 border-accent">
            <h2 className="pirate-heading text-2xl mb-4">Chapters</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {chapters.map((chapter) => (
                <button
                  key={chapter.id}
                  onClick={() => {
                    setSelectedChapter(chapter.chapterNumber);
                    setCurrentPage(1);
                  }}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedChapter === chapter.chapterNumber
                      ? "border-accent bg-accent bg-opacity-10"
                      : "border-border hover:border-accent"
                  }`}
                >
                  <p className="font-bold">Chapter {chapter.chapterNumber}</p>
                  {chapter.title && <p className="text-sm text-muted-foreground">{chapter.title}</p>}
                  {chapter.releaseDate && (
                    <p className="text-xs text-muted">
                      {new Date(chapter.releaseDate).toLocaleDateString()}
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
