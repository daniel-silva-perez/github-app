"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  Github,
  MapPin,
  Link as LinkIcon,
  Calendar,
  Book,
  Star,
  Users,
  GitFork,
} from "lucide-react";
import { RepoCard } from "@/components/RepoCard";
import { getUserByUsername, getReposByOwner, mockRepos } from "@/lib/mock-data";
import type { ApiRepo } from "@/lib/api";

export default function UserProfilePage() {
  const params = useParams();
  const username = (params?.user as string) || "";

  const [user, setUser] = useState<{
    id: string;
    username: string;
    email: string;
    avatar: string;
    bio: string;
    createdAt: string;
  } | null>(null);
  const [repos, setRepos] = useState<ApiRepo[]>([]);
  const [activeTab, setActiveTab] = useState<"repositories" | "stars">("repositories");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const mockUser = getUserByUsername(username);
    if (mockUser) {
      setUser(mockUser);
      const userRepos = getReposByOwner(username);
      setRepos(
        userRepos.map((r) => ({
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
    }
    setLoading(false);
  }, [username]);

  if (loading) {
    return (
      <div className="min-h-screen bg-github-bg flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-github-accent border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-github-bg flex items-center justify-center">
        <div className="text-center">
          <Users className="w-16 h-16 text-github-muted mx-auto mb-4" />
          <h1 className="text-xl font-bold">User not found</h1>
          <p className="text-github-muted mt-2">
            The user @{username} does not exist.
          </p>
          <Link href="/" className="text-github-accent hover:underline mt-4 inline-block">
            Go home
          </Link>
        </div>
      </div>
    );
  }

  const totalStars = repos.reduce((sum, r) => sum + (r.stars || 0), 0);

  return (
    <div className="min-h-screen bg-github-bg">
      {/* Header */}
      <header className="border-b border-github bg-github-bg-secondary">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <Link href="/" className="flex items-center gap-2">
            <Github className="w-8 h-8 text-github-text" />
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="space-y-4">
            {/* Avatar */}
            <img
              src={user.avatar}
              alt={user.username}
              className="w-full max-w-[280px] aspect-square rounded-full border-4 border-github mx-auto lg:mx-0"
            />

            {/* Name */}
            <div>
              <h1 className="text-2xl font-bold">{user.username}</h1>
              <p className="text-xl text-github-muted">@{user.username}</p>
            </div>

            {/* Bio */}
            {user.bio && (
              <p className="text-sm text-github-text">{user.bio}</p>
            )}

            {/* Actions */}
            <button className="w-full github-btn justify-center">Edit profile</button>

            {/* Stats */}
            <div className="flex items-center gap-4 text-sm text-github-muted">
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span className="font-medium text-github-text">0</span> followers
              </span>
              <span className="flex items-center gap-1">
                <span className="font-medium text-github-text">0</span> following
              </span>
            </div>

            {/* Details */}
            <div className="space-y-2 text-sm text-github-muted">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Internet</span>
              </div>
              <div className="flex items-center gap-2">
                <LinkIcon className="w-4 h-4" />
                <span>github.com/{user.username}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Joined {new Date(user.createdAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
              </div>
            </div>

            {/* Achievements placeholder */}
            <div className="border-t border-github pt-4">
              <h3 className="text-sm font-semibold mb-3">Achievements</h3>
              <div className="flex items-center gap-2">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-white text-xs font-bold border-2 border-github">
                  Star
                </div>
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold border-2 border-github">
                  Pro
                </div>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3">
            {/* Tabs */}
            <div className="border-b border-github mb-6 flex items-center gap-1">
              <button
                onClick={() => setActiveTab("repositories")}
                className={`github-tab ${activeTab === "repositories" ? "github-tab-active" : ""}`}
              >
                <Book className="w-4 h-4" />
                Repositories
                <span className="github-badge bg-github-bg-tertiary text-github-muted text-xs ml-1">
                  {repos.length}
                </span>
              </button>
              <button
                onClick={() => setActiveTab("stars")}
                className={`github-tab ${activeTab === "stars" ? "github-tab-active" : ""}`}
              >
                <Star className="w-4 h-4" />
                Stars
                <span className="github-badge bg-github-bg-tertiary text-github-muted text-xs ml-1">
                  {totalStars.toLocaleString()}
                </span>
              </button>
            </div>

            {/* Repositories tab */}
            {activeTab === "repositories" && (
              <div>
                {repos.length === 0 ? (
                  <div className="text-center py-12">
                    <Book className="w-12 h-12 text-github-muted mx-auto mb-3" />
                    <p className="text-github-muted text-lg">No repositories yet</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {repos.map((repo) => (
                      <RepoCard key={repo.id} repo={repo} owner={user.username} />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Stars tab */}
            {activeTab === "stars" && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mockRepos
                    .filter((r) => r.stars > 10000)
                    .slice(0, 6)
                    .map((repo) => {
                      const userIdMap: Record<string, string> = {
                        u1: "octocat",
                        u2: "torvalds",
                        u3: "gaearon",
                        u4: "sindresorhus",
                        u5: "yyx990803",
                      };
                      const ownerName = userIdMap[repo.ownerId] || "user";
                      return (
                        <RepoCard
                          key={repo.id}
                          repo={{
                            id: repo.id,
                            name: repo.name,
                            description: repo.description,
                            isPrivate: repo.isPrivate,
                            ownerId: repo.ownerId,
                            defaultBranch: repo.defaultBranch,
                            language: repo.language,
                            stars: repo.stars,
                            forks: repo.forks,
                            createdAt: repo.createdAt,
                            updatedAt: repo.updatedAt,
                          }}
                          owner={ownerName}
                        />
                      );
                    })}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
