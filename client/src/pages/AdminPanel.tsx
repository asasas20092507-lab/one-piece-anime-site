import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import { useState } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Plus } from "lucide-react";

export default function AdminPanel() {
  const { user } = useAuth();
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState<"anime" | "manga">("anime");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    posterUrl: "",
    genres: "",
    studio: "",
    rating: "",
    status: "upcoming" as const,
    year: "",
    totalEpisodes: "",
  });

  const createAnimeMutation = trpc.anime.create.useMutation({
    onSuccess: () => {
      toast.success("Anime created successfully!");
      setFormData({
        title: "",
        description: "",
        posterUrl: "",
        genres: "",
        studio: "",
        rating: "",
        status: "upcoming",
        year: "",
        totalEpisodes: "",
      });
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create anime");
    },
  });

  if (!user || user.role !== "admin") {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground text-lg">Access denied. Admin only.</p>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title) {
      toast.error("Title is required");
      return;
    }

    if (activeTab === "anime") {
      createAnimeMutation.mutate({
        title: formData.title,
        description: formData.description || undefined,
        posterUrl: formData.posterUrl || undefined,
        genres: formData.genres || undefined,
        studio: formData.studio || undefined,
        rating: formData.rating || undefined,
        status: formData.status,
        year: formData.year ? parseInt(formData.year) : undefined,
        totalEpisodes: formData.totalEpisodes ? parseInt(formData.totalEpisodes) : undefined,
      });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="pirate-heading text-4xl mb-2">Admin Panel</h1>
          <div className="w-16 h-1 bg-accent rounded-full" />
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b-2 border-border">
          <button
            onClick={() => setActiveTab("anime")}
            className={`px-6 py-3 font-bold transition-colors ${
              activeTab === "anime"
                ? "text-accent border-b-4 border-accent"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Manage Anime
          </button>
          <button
            onClick={() => setActiveTab("manga")}
            className={`px-6 py-3 font-bold transition-colors ${
              activeTab === "manga"
                ? "text-accent border-b-4 border-accent"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Manage Manga
          </button>
        </div>

        {/* Add Anime Form */}
        {activeTab === "anime" && (
          <div className="bg-card p-8 rounded-lg border-2 border-accent max-w-2xl">
            <h2 className="text-2xl font-bold text-accent mb-6 flex items-center gap-2">
              <Plus className="w-6 h-6" />
              Add New Anime
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-accent mb-2">
                  Title *
                </label>
                <Input
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="Anime title"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-accent mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Anime description"
                  className="w-full p-2 bg-background border border-border rounded-lg text-foreground"
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-accent mb-2">
                    Poster URL
                  </label>
                  <Input
                    value={formData.posterUrl}
                    onChange={(e) =>
                      setFormData({ ...formData, posterUrl: e.target.value })
                    }
                    placeholder="https://..."
                    type="url"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-accent mb-2">
                    Studio
                  </label>
                  <Input
                    value={formData.studio}
                    onChange={(e) =>
                      setFormData({ ...formData, studio: e.target.value })
                    }
                    placeholder="Studio name"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-accent mb-2">
                    Year
                  </label>
                  <Input
                    value={formData.year}
                    onChange={(e) =>
                      setFormData({ ...formData, year: e.target.value })
                    }
                    placeholder="2026"
                    type="number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-accent mb-2">
                    Total Episodes
                  </label>
                  <Input
                    value={formData.totalEpisodes}
                    onChange={(e) =>
                      setFormData({ ...formData, totalEpisodes: e.target.value })
                    }
                    placeholder="12"
                    type="number"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-accent mb-2">
                    Status
                  </label>
                  <Select
                    value={formData.status}
                    onValueChange={(val: any) =>
                      setFormData({ ...formData, status: val })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ongoing">Ongoing</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="upcoming">Upcoming</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-accent mb-2">
                    Rating
                  </label>
                  <Input
                    value={formData.rating}
                    onChange={(e) =>
                      setFormData({ ...formData, rating: e.target.value })
                    }
                    placeholder="8.5"
                    type="number"
                    step="0.1"
                    min="0"
                    max="10"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-accent mb-2">
                  Genres (comma-separated)
                </label>
                <Input
                  value={formData.genres}
                  onChange={(e) =>
                    setFormData({ ...formData, genres: e.target.value })
                  }
                  placeholder="Action, Adventure, Fantasy"
                />
              </div>

              <Button
                type="submit"
                className="btn-primary w-full"
                disabled={createAnimeMutation.isPending}
              >
                {createAnimeMutation.isPending ? "Creating..." : "Create Anime"}
              </Button>
            </form>
          </div>
        )}

        {/* Manga Management */}
        {activeTab === "manga" && (
          <div className="bg-card p-8 rounded-lg border-2 border-accent max-w-2xl">
            <h2 className="text-2xl font-bold text-accent mb-6">Manga Management</h2>
            <p className="text-muted-foreground">Coming soon...</p>
          </div>
        )}
      </div>
    </div>
  );
}
