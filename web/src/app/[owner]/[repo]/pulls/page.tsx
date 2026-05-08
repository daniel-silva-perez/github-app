"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Link as LinkIcon, Plus, GitPullRequest, GitMerge, GitPullRequestClosed } from "lucide-react";
import Link from "next/link";
import { RepoHeader } from "@/components/RepoHeader";
import { PRCard } from "@/components/PRCard";
import type { ApiRepo, ApiPR } from "@/lib/api";
import {
  getRepoByOwnerAndName,
  getPRsByRepo,
  getIssuesByRepo,
  mockUsers,
} from "@/lib/mock-data";

export default function PullsPage() {
  const params = useParams();
  const owner = (params?.owner as string) || "";
  const repoName = (params?.repo as string) || "";

  const [repo, setRepo] = useState<ApiRepo | null>(null);
  const [prs, setPRs] = useState<ApiPR[]>([]);
  const [statusFilter, setStatusFilter] = useState<"open" | "merged" | "closed" | "all">("open");
  const [issueCount, setIssueCount] = useState(0);
  const [prCount, setPrCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const mockRepo = getRepoByOwnerAndName(owner, repoName);
    if (mockRepo) {
      setRepo({
        id: mockRepo.id,
        name: mockRepo.name,
        description: mockRepo.description,
        isPrivate: mockRepo.isPrivate,
        ownerId: mockRepo.ownerId,
        defaultBranch: mockRepo.defaultBranch,
        language: mockRepo.language,
        stars: mockRepo.stars,
        forks: mockRepo.forks,
        createdAt: mockRepo.createdAt,
        updatedAt: mockRepo.updatedAt,
      });

      const repoPRs = getPRsByRepo(mockRepo.id);
      const mappedPRs: ApiPR[] = repoPRs.map((p) => ({
        id: p.id,
        number: p.number,
        title: p.title,
        body: p.body,
        status: p.status as "open" | "merged" | "closed",
        headBranch: p.headBranch,
        baseBranch: p.baseBranch,
        repoId: p.repoId,
        authorId: p.authorId,
        createdAt: p.createdAt,
        updatedAt: p.updatedAt,
        author: mockUsers.find((u) => u.id === p.authorId),
        comments: p.comments.map((c) => ({
          ...c,
          author: mockUsers.find((u) => u.id === c.authorId),
        })),
      }));
      setPRs(mappedPRs);
      setPrCount(repoPRs.filter((p) => p.status === "open").length);

      const issues = getIssuesByRepo(mockRepo.id);
      setIssueCount(issues.filter((i) => i.status === "open").length);
    }
    setLoading(false);
  }, [owner, repoName]);

  const openCount = prs.filter((p) => p.status === "open").length;
  const mergedCount = prs.filter((p) => p.status === "merged").length;
  const closedCount = prs.filter((p) => p.status === "closed").length;

  const filtered = statusFilter === "all" ? prs : prs.filter((p) => p.status === statusFilter);

  if (loading) {
    return (
      <div className="min-h-screen bg-github-bg flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-github-accent border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!repo) {
    return (
      <div className="min-h-screen bg-github-bg flex items-center justify-center">
        <h1 className="text-xl font-bold">Repository not found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-github-bg">
      <RepoHeader
        repo={repo}
        owner={owner}
        repoName={repoName}
        issueCount={issueCount}
        prCount={prCount}
      />

      <main className="max-w-5xl mx-auto px-4 py-6">
        {/* Toolbar */}
        <div className="github-card mb-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setStatusFilter("open")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  statusFilter === "open"
                    ? "bg-github-bg-tertiary text-github-text"
                    : "text-github-muted hover:text-github-text"
                }`}
              >
                <GitPullRequest className="w-4 h-4" />
                Open
                <span className="text-github-muted ml-1">{openCount}</span>
              </button>
              <button
                onClick={() => setStatusFilter("merged")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  statusFilter === "merged"
                    ? "bg-github-bg-tertiary text-github-text"
                    : "text-github-muted hover:text-github-text"
                }`}
              >
                <GitMerge className="w-4 h-4" />
                Merged
                <span className="text-github-muted ml-1">{mergedCount}</span>
              </button>
              <button
                onClick={() => setStatusFilter("closed")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  statusFilter === "closed"
                    ? "bg-github-bg-tertiary text-github-text"
                    : "text-github-muted hover:text-github-text"
                }`}
              >
                <GitPullRequestClosed className="w-4 h-4" />
                Closed
                <span className="text-github-muted ml-1">{closedCount}</span>
              </button>
              <button
                onClick={() => setStatusFilter("all")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                  statusFilter === "all"
                    ? "bg-github-bg-tertiary text-github-text"
                    : "text-github-muted hover:text-github-text"
                }`}
              >
                All
              </button>
            </div>

            <div className="flex-1" />

            <Link
              href={`/${owner}/${repoName}/compare`}
              className="github-btn github-btn-primary flex-shrink-0"
            >
              <Plus className="w-4 h-4" />
              New pull request
            </Link>
          </div>
        </div>

        {/* PR list */}
        <div className="github-card">
          {filtered.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <GitPullRequest className="w-12 h-12 text-github-muted mx-auto mb-3" />
              <p className="text-github-muted text-lg font-medium">No pull requests found</p>
              <p className="text-github-muted text-sm mt-1">
                Try adjusting your filters.
              </p>
            </div>
          ) : (
            filtered.map((pr) => (
              <PRCard key={pr.id} pr={pr} owner={owner} repo={repoName} />
            ))
          )}
        </div>
      </main>
    </div>
  );
}
