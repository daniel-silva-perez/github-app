"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Github, Book, Lock, Globe, ChevronRight, Check } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import { mockRepos } from "@/lib/mock-data";

export default function NewRepoPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [isPrivate, setIsPrivate] = useState(false);
  const [addReadme, setAddReadme] = useState(true);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Repository name is required");
      return;
    }

    setIsLoading(true);

    try {
      const repo = await api.createRepo(name, description, isPrivate);
      router.push(`/${user?.username || "user"}/${repo.name}`);
    } catch {
      // Fallback: create mock repo and redirect
      const newRepo = {
        ...mockRepos[0],
        id: `mock-${Date.now()}`,
        name,
        description,
        isPrivate,
        ownerId: user?.id || "u1",
        updatedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      };
      mockRepos.push(newRepo);
      router.push(`/${user?.username || "user"}/${name}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-github-bg">
      {/* Header */}
      <header className="border-b border-github bg-github-bg-secondary">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Github className="w-8 h-8 text-github-text" />
          </Link>
          <div className="flex items-center gap-2 text-sm text-github-muted">
            <span>{user?.username || "user"}</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-github-text">Create a new repository</span>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold">Create a new repository</h1>
          <p className="text-github-muted mt-1">
            A repository contains all project files, including the revision history.
          </p>
        </div>

        <div className="github-card p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="p-3 bg-github-danger/10 border border-github-danger/30 rounded-md text-sm text-github-danger">
                {error}
              </div>
            )}

            {/* Owner / Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Repository name *</label>
              <div className="flex items-center gap-2">
                <div className="github-btn flex-shrink-0">
                  <img
                    src={user?.avatar || "https://avatars.githubusercontent.com/u/0?v=4"}
                    alt=""
                    className="w-5 h-5 rounded-full"
                  />
                  <span className="text-sm">{user?.username || "user"}</span>
                  <span className="text-github-muted">/</span>
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="github-input flex-1"
                  placeholder="name"
                  required
                  autoFocus
                />
              </div>
              <p className="text-xs text-github-muted mt-1">
                Great repository names are short, memorable, and descriptive.
              </p>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Description <span className="text-github-muted font-normal">(optional)</span>
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="github-input"
                placeholder="Description of your repository"
              />
            </div>

            {/* Visibility */}
            <div className="space-y-3">
              <label className="block text-sm font-medium">Visibility</label>

              <label
                className={`flex items-start gap-3 p-3 rounded-md border cursor-pointer transition-colors ${
                  !isPrivate ? "border-github-accent bg-github-accent-muted" : "border-github"
                }`}
              >
                <input
                  type="radio"
                  name="visibility"
                  checked={!isPrivate}
                  onChange={() => setIsPrivate(false)}
                  className="mt-0.5"
                />
                <div className="flex items-start gap-3">
                  <Globe className="w-5 h-5 text-github-muted flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium">Public</div>
                    <p className="text-xs text-github-muted">
                      Anyone on the internet can see this repository
                    </p>
                  </div>
                </div>
              </label>

              <label
                className={`flex items-start gap-3 p-3 rounded-md border cursor-pointer transition-colors ${
                  isPrivate ? "border-github-accent bg-github-accent-muted" : "border-github"
                }`}
              >
                <input
                  type="radio"
                  name="visibility"
                  checked={isPrivate}
                  onChange={() => setIsPrivate(true)}
                  className="mt-0.5"
                />
                <div className="flex items-start gap-3">
                  <Lock className="w-5 h-5 text-github-muted flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-medium">Private</div>
                    <p className="text-xs text-github-muted">
                      Only you can see this repository
                    </p>
                  </div>
                </div>
              </label>
            </div>

            {/* Initialize */}
            <div className="border-t border-github pt-4">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={addReadme}
                  onChange={(e) => setAddReadme(e.target.checked)}
                  className="mt-0.5"
                />
                <div>
                  <div className="text-sm font-medium">Add a README file</div>
                  <p className="text-xs text-github-muted">
                    This will let you immediately clone the repository to your computer.
                  </p>
                </div>
              </label>
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isLoading || !name.trim()}
                className="github-btn github-btn-primary py-2 px-4 font-medium disabled:opacity-50"
              >
                {isLoading ? "Creating..." : "Create repository"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
