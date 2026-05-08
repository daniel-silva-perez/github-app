"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Github,
  Search,
  Star,
  GitFork,
  TrendingUp,
  Flame,
  Clock,
} from "lucide-react";
import { api } from "@/lib/api";
import { mockRepos, mockUsers } from "@/lib/mock-data";
import type { ApiRepo } from "@/lib/api";

export default function ExplorePage() {
  const [repos, setRepos] = useState<ApiRepo[]>([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"stars" | "recent" | "forks">("stars");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRepos() {
      try {
        const data = await api.exploreRepos();
        setRepos(data);
      } catch {
        // Fallback to mock data
        setRepos(
          mockRepos
            .filter((r) => !r.isPrivate)
            .map((r) => ({
              id: r.id,
              name: r.name,
              description: r.description,
              isPrivate: r.isPrivate,
              ownerId: r.ownerId,
              defaultBranch: r.defaultBranch,
              language: r.language,
              stars: r.stars,
              forks: r.forks,
              createdAt: r.createdAt,
              updatedAt: r.updatedAt,
            }))
        );
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
  }, []);

  const filtered = repos
    .filter((repo) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        repo.name.toLowerCase().includes(q) ||
        (repo.description || "").toLowerCase().includes(q) ||
        (repo.language || "").toLowerCase().includes(q)
      );
    })
    .sort((a, b) => {
      if (sortBy === "stars") return (b.stars || 0) - (a.stars || 0);
      if (sortBy === "forks") return (b.forks || 0) - (a.forks || 0);
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

  const getOwner = (ownerId: string) => mockUsers.find((u) => u.id === ownerId);

  if (loading) {
    return (
      <div className="min-h-screen bg-github-bg flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-github-accent border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-github-bg">
      {/* Header */}
      <header className="border-b border-github bg-github-bg-secondary">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Github className="w-8 h-8 text-github-text" />
          </Link>
          <h1 className="text-lg font-semibold">Explore</h1>
          <div className="w-8" />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-2">Explore repositories</h2>
          <p className="text-github-muted">
            Discover interesting open-source projects and developers.
          </p>
        </div>

        {/* Search and filters */}
        <div className="github-card p-4 mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-github-muted" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="github-input pl-9 w-full"
                placeholder="Search repositories..."
              />
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                onClick={() => setSortBy("stars")}
                className={`github-btn text-sm ${sortBy === "stars" ? "bg-github-bg-tertiary" : ""}`}
              >
                <Star className="w-4 h-4" />
                Most stars
              </button>
              <button
                onClick={() => setSortBy("recent")}
                className={`github-btn text-sm ${sortBy === "recent" ? "bg-github-bg-tertiary" : ""}`}
              >
                <Clock className="w-4 h-4" />
                Recently updated
              </button>
              <button
                onClick={() => setSortBy("forks")}
                className={`github-btn text-sm ${sortBy === "forks" ? "bg-github-bg-tertiary" : ""}`}
              >
                <GitFork className="w-4 h-4" />
                Most forks
              </button>
            </div>
          </div>
        </div>

        {/* Trending banner */}
        <div className="flex items-center gap-2 mb-4">
          <Flame className="w-5 h-5 text-orange-500" />
          <h3 className="text-lg font-semibold">Trending</h3>
        </div>

        {/* Repo grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-12">
            <Search className="w-12 h-12 text-github-muted mx-auto mb-3" />
            <p className="text-github-muted text-lg">No repositories found</p>
            <p className="text-github-muted text-sm mt-1">Try a different search term.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((repo) => {
              const owner = getOwner(repo.ownerId);
              return (
                <div
                  key={repo.id}
                  className="github-card p-4 hover:border-github-accent transition-colors"
                >
                  <div className="flex items-start gap-2 mb-2">
                    <img
                      src={owner?.avatar || "https://avatars.githubusercontent.com/u/0?v=4"}
                      alt={owner?.username || "user"}
                      className="w-5 h-5 rounded-full flex-shrink-0"
                    />
                    <Link
                      href={`/${owner?.username || "user"}/${repo.name}`}
                      className="text-github-accent text-sm font-semibold hover:underline truncate"
                    >
                      {owner?.username || "user"}/{repo.name}
                    </Link>
                  </div>
                  <p className="text-sm text-github-muted mb-3 line-clamp-2">
                    {repo.description || "No description"}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-github-muted">
                    {repo.language && (
                      <span className="flex items-center gap-1">
                        <span
                          className="w-2.5 h-2.5 rounded-full inline-block"
                          style={{
                            backgroundColor:
                              repo.language === "TypeScript"
                                ? "#3178c6"
                                : repo.language === "JavaScript"
                                ? "#f1e05a"
                                : repo.language === "C"
                                ? "#555555"
                                : repo.language === "Kotlin"
                                ? "#A97BFF"
                                : repo.language === "C++"
                                ? "#f34b7d"
                                : "#8b949e",
                          }}
                        />
                        {repo.language}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5" />
                      {(repo.stars || 0).toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3.5 h-3.5" />
                      {(repo.forks || 0).toLocaleString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
