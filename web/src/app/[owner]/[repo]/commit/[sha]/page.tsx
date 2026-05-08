"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { GitCommit, ArrowLeft, FileDiff } from "lucide-react";
import { RepoHeader } from "@/components/RepoHeader";
import { DiffViewer } from "@/components/DiffViewer";
import type { ApiRepo, DiffFile } from "@/lib/api";
import {
  getRepoByOwnerAndName,
  mockCommits,
  mockPRs,
  getIssuesByRepo,
  getPRsByRepo,
} from "@/lib/mock-data";

export default function CommitPage() {
  const params = useParams();
  const owner = (params?.owner as string) || "";
  const repoName = (params?.repo as string) || "";
  const sha = (params?.sha as string) || "";

  const [repo, setRepo] = useState<ApiRepo | null>(null);
  const [commit, setCommit] = useState<typeof mockCommits[0] | null>(null);
  const [files, setFiles] = useState<DiffFile[]>([]);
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

      const foundCommit = mockCommits.find((c) => c.sha.startsWith(sha));
      setCommit(foundCommit || null);

      // Get diffs from mock PRs or generate sample
      const allDiffs: DiffFile[] = [];
      mockPRs.forEach((pr) => {
        pr.diff.forEach((d) => allDiffs.push(d));
      });
      // Take first 2 files for display
      setFiles(allDiffs.slice(0, 2));

      const issues = getIssuesByRepo(mockRepo.id);
      setIssueCount(issues.filter((i) => i.status === "open").length);

      const prs = getPRsByRepo(mockRepo.id);
      setPrCount(prs.filter((p) => p.status === "open").length);
    }
    setLoading(false);
  }, [owner, repoName, sha]);

  if (loading) {
    return (
      <div className="min-h-screen bg-github-bg flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-github-accent border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!repo || !commit) {
    return (
      <div className="min-h-screen bg-github-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-bold">Commit not found</h1>
          <p className="text-github-muted mt-2">The commit {sha} does not exist.</p>
          <Link
            href={`/${owner}/${repoName}`}
            className="text-github-accent hover:underline mt-4 inline-block"
          >
            Back to repository
          </Link>
        </div>
      </div>
    );
  }

  const totalAdditions = files.reduce((sum, f) => sum + f.additions, 0);
  const totalDeletions = files.reduce((sum, f) => sum + f.deletions, 0);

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
        {/* Back link */}
        <Link
          href={`/${owner}/${repoName}/commits/${repo.defaultBranch}`}
          className="inline-flex items-center gap-1 text-sm text-github-muted hover:text-github-accent mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to commits
        </Link>

        {/* Commit info */}
        <div className="github-card p-4 mb-6">
          <div className="flex items-start gap-3">
            <img
              src={commit.authorAvatar}
              alt={commit.author}
              className="w-10 h-10 rounded-full flex-shrink-0"
            />
            <div className="flex-1">
              <h1 className="text-lg font-bold">{commit.message.split("\n")[0]}</h1>
              {commit.message.includes("\n") && (
                <p className="text-sm text-github-muted mt-2 whitespace-pre-wrap">
                  {commit.message.split("\n").slice(1).join("\n")}
                </p>
              )}
              <div className="flex items-center gap-3 mt-3 text-sm text-github-muted">
                <span className="font-semibold text-github-text">{commit.author}</span>
                <span>committed on {new Date(commit.date).toLocaleDateString()}</span>
              </div>
            </div>
            <div className="font-mono text-xs text-github-muted bg-github-bg-tertiary px-2 py-1 rounded">
              {commit.sha}
            </div>
          </div>
        </div>

        {/* Changed files stats */}
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <FileDiff className="w-4 h-4 text-github-muted" />
            <span className="text-sm font-medium">{files.length} files changed</span>
          </div>
          {totalAdditions > 0 && (
            <span className="text-sm text-green-400">+{totalAdditions}</span>
          )}
          {totalDeletions > 0 && (
            <span className="text-sm text-red-400">-{totalDeletions}</span>
          )}
        </div>

        {/* Diff */}
        {files.length > 0 ? (
          <DiffViewer files={files} />
        ) : (
          <div className="github-card p-8 text-center">
            <GitCommit className="w-12 h-12 text-github-muted mx-auto mb-3" />
            <p className="text-github-muted">No changes to display</p>
          </div>
        )}
      </main>
    </div>
  );
}
