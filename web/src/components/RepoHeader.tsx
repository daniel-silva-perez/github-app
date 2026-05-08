"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Book, CircleDot, GitPullRequest, Gear, Star, GitFork } from "lucide-react";
import type { ApiRepo } from "@/lib/api";

interface RepoHeaderProps {
  repo: ApiRepo;
  owner: string;
  repoName: string;
  issueCount?: number;
  prCount?: number;
}

export function RepoHeader({ repo, owner, repoName, issueCount = 0, prCount = 0 }: RepoHeaderProps) {
  const pathname = usePathname() || "";

  const tabs = [
    {
      label: "Code",
      href: `/${owner}/${repoName}`,
      icon: Book,
      count: undefined,
      pattern: `/${owner}/${repoName}$`,
    },
    {
      label: "Issues",
      href: `/${owner}/${repoName}/issues`,
      icon: CircleDot,
      count: issueCount,
      pattern: `/issues`,
    },
    {
      label: "Pull requests",
      href: `/${owner}/${repoName}/pulls`,
      icon: GitPullRequest,
      count: prCount,
      pattern: `/pull`,
    },
  ];

  return (
    <div className="border-b border-github">
      {/* Repo title bar */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <Book className="w-5 h-5 text-github-muted flex-shrink-0" />
            <div className="flex items-center gap-1 text-lg min-w-0">
              <Link href={`/${owner}`} className="text-github-accent hover:underline font-medium truncate">
                {owner}
              </Link>
              <span className="text-github-muted">/</span>
              <Link href={`/${owner}/${repoName}`} className="text-github-accent hover:underline font-bold truncate">
                {repoName}
              </Link>
            </div>
            <span className="github-badge border-github text-github-muted text-xs ml-2 flex-shrink-0">
              {repo.isPrivate ? "Private" : "Public"}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button className="github-btn text-sm">
              <Star className="w-4 h-4" />
              <span>Star</span>
              <span className="text-github-muted">{repo.stars?.toLocaleString() || 0}</span>
            </button>
            <button className="github-btn text-sm">
              <GitFork className="w-4 h-4" />
              <span>Fork</span>
              <span className="text-github-muted">{repo.forks?.toLocaleString() || 0}</span>
            </button>
          </div>
        </div>

        {repo.description && (
          <p className="text-github-muted text-sm mt-2">{repo.description}</p>
        )}
      </div>

      {/* Tab navigation */}
      <div className="max-w-7xl mx-auto px-4">
        <nav className="flex items-center gap-1 -mb-px overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = pathname.match(new RegExp(tab.pattern));
            return (
              <Link
                key={tab.label}
                href={tab.href}
                className={`github-tab ${isActive ? "github-tab-active" : ""}`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="whitespace-nowrap">{tab.label}</span>
                {tab.count !== undefined && tab.count > 0 && (
                  <span className="github-badge bg-github-bg-tertiary text-github-muted text-xs">
                    {tab.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
