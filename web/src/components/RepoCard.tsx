"use client";

import Link from "next/link";
import { Star, GitFork } from "lucide-react";
import { getLanguageColor } from "@/lib/api";
import type { ApiRepo } from "@/lib/api";

interface RepoCardProps {
  repo: ApiRepo;
  owner: string;
}

export function RepoCard({ repo, owner }: RepoCardProps) {
  return (
    <div className="github-card p-4">
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <Link
            href={`/${owner}/${repo.name}`}
            className="text-github-accent font-semibold text-base hover:underline truncate"
          >
            {repo.name}
          </Link>
          {repo.isPrivate && (
            <span className="ml-2 github-badge border-github text-github-muted text-xs">
              Private
            </span>
          )}
          <p className="text-github-muted text-sm mt-1 line-clamp-2">
            {repo.description || "No description"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 mt-3 text-xs text-github-muted">
        {repo.language && (
          <span className="flex items-center gap-1">
            <span
              className="w-3 h-3 rounded-full inline-block"
              style={{ backgroundColor: getLanguageColor(repo.language) }}
            />
            {repo.language}
          </span>
        )}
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
  );
}
