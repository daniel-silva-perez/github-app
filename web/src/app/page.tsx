"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Github,
  Plus,
  Book,
  Star,
  GitFork,
  Activity,
  ChevronRight,
  Bell,
  Search,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { api, type ApiRepo } from "@/lib/api";
import { mockRepos, getUserByUsername, mockUsers } from "@/lib/mock-data";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const [repos, setRepos] = useState<ApiRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRepos() {
      try {
        const data = await api.getRepos();
        setRepos(data);
      } catch {
        // Fallback to mock repos
        const mapped = mockRepos
          .filter((r) => !r.isPrivate)
          .map(
            (r): ApiRepo => ({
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
            })
          );
        setRepos(mapped);
      } finally {
        setLoading(false);
      }
    }

    if (!authLoading) {
      fetchRepos();
    }
  }, [authLoading]);

  if (authLoading || loading) {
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
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Github className="w-8 h-8 text-github-text" />
            </Link>
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-github-muted" />
              <input
                type="text"
                placeholder="Search repositories..."
                className="github-input pl-9 w-64"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 rounded-md hover:bg-github-bg-tertiary transition-colors relative">
              <Bell className="w-5 h-5 text-github-muted" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-github-accent rounded-full" />
            </button>
            <Link
              href={`/${user?.username || "user"}`}
              className="flex items-center gap-2"
            >
              <img
                src={user?.avatar || "https://avatars.githubusercontent.com/u/0?v=4"}
                alt={user?.username || "User"}
                className="w-8 h-8 rounded-full"
              />
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left sidebar */}
          <div className="space-y-6">
            {/* User info */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={user?.avatar || "https://avatars.githubusercontent.com/u/0?v=4"}
                  alt={user?.username || "User"}
                  className="w-16 h-16 rounded-full"
                />
                <div>
                  <h2 className="text-lg font-bold">{user?.username || "User"}</h2>
                  <p className="text-sm text-github-muted">{user?.bio || "Developer"}</p>
                </div>
              </div>
              <Link
                href="/new"
                className="w-full github-btn github-btn-primary py-2 justify-center font-medium"
              >
                <Plus className="w-4 h-4" />
                New repository
              </Link>
            </div>

            {/* Top repositories */}
            <div>
              <h3 className="text-sm font-semibold text-github-muted uppercase tracking-wider mb-3">
                Top Repositories
              </h3>
              <div className="space-y-2">
                {repos.slice(0, 5).map((repo) => {
                  const owner = mockUsers.find((u) => u.id === repo.ownerId);
                  return (
                    <Link
                      key={repo.id}
                      href={`/${owner?.username || "user"}/${repo.name}`}
                      className="flex items-center gap-2 text-sm text-github-text hover:text-github-accent"
                    >
                      <Book className="w-4 h-4 text-github-muted" />
                      <span className="truncate">
                        {owner?.username || "user"}/{repo.name}
                      </span>
                    </Link>
                  );
                })}
              </div>
              <Link
                href={`/${user?.username || "user"}`}
                className="flex items-center gap-1 text-sm text-github-muted hover:text-github-accent mt-3"
              >
                Show more
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Activity feed */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Recent activity</h2>
                <Link
                  href="/explore"
                  className="flex items-center gap-1 text-sm text-github-accent hover:underline"
                >
                  <TrendingUp className="w-4 h-4" />
                  Explore
                </Link>
              </div>

              <div className="space-y-3">
                {repos.slice(0, 6).map((repo) => {
                  const owner = mockUsers.find((u) => u.id === repo.ownerId);
                  return (
                    <div
                      key={repo.id}
                      className="github-card p-4 hover:border-github-accent transition-colors cursor-pointer"
                      onClick={() =>
                        router.push(`/${owner?.username || "user"}/${repo.name}`)
                      }
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <img
                            src={
                              owner?.avatar ||
                              "https://avatars.githubusercontent.com/u/0?v=4"
                            }
                            alt={owner?.username || "user"}
                            className="w-5 h-5 rounded-full"
                          />
                          <Link
                            href={`/${owner?.username || "user"}/${repo.name}`}
                            className="text-sm font-semibold text-github-accent hover:underline"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {owner?.username || "user"}/{repo.name}
                          </Link>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-github-muted">
                          <span className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5" />
                            {repo.stars?.toLocaleString() || 0}
                          </span>
                          <span className="flex items-center gap-1">
                            <GitFork className="w-3.5 h-3.5" />
                            {repo.forks?.toLocaleString() || 0}
                          </span>
                        </div>
                      </div>
                      <p className="text-sm text-github-muted mt-2">
                        {repo.description || "No description provided"}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        {repo.language && (
                          <span className="text-xs text-github-muted flex items-center gap-1">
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
                                    : "#8b949e",
                              }}
                            />
                            {repo.language}
                          </span>
                        )}
                        <span className="text-xs text-github-muted">
                          Updated {new Date(repo.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
