"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { RepoHeader } from "@/components/RepoHeader";
import { CommitList } from "@/components/CommitList";
import { BranchSelector } from "@/components/BranchSelector";
import type { ApiRepo } from "@/lib/api";
import {
  getRepoByOwnerAndName,
  getCommitsForBranch,
  getIssuesByRepo,
  getPRsByRepo,
} from "@/lib/mock-data";

export default function CommitsPage() {
  const params = useParams();
  const owner = (params?.owner as string) || "";
  const repoName = (params?.repo as string) || "";
  const branch = (params?.branch as string) || "main";

  const [repo, setRepo] = useState<ApiRepo | null>(null);
  const [commits, setCommits] = useState<Array<{
    sha: string;
    message: string;
    author: string;
    authorAvatar: string;
    date: string;
    parents: string[];
  }>>([]);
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

      const branchCommits = getCommitsForBranch(mockRepo.id, branch);
      setCommits(branchCommits);

      const issues = getIssuesByRepo(mockRepo.id);
      setIssueCount(issues.filter((i) => i.status === "open").length);

      const prs = getPRsByRepo(mockRepo.id);
      setPrCount(prs.filter((p) => p.status === "open").length);
    }
    setLoading(false);
  }, [owner, repoName, branch]);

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

  const branches = [repo.defaultBranch, "develop", "feature/new-ui"];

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
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">
            Commits on <span className="text-github-accent">{branch}</span>
          </h2>
          <BranchSelector
            branches={branches}
            current={branch}
            onChange={() => {}}
          />
        </div>

        <CommitList commits={commits} owner={owner} repo={repoName} />
      </main>
    </div>
  );
}
