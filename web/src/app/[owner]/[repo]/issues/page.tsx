"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { RepoHeader } from "@/components/RepoHeader";
import { IssueList } from "@/components/IssueList";
import type { ApiRepo, ApiIssue } from "@/lib/api";
import {
  getRepoByOwnerAndName,
  getIssuesByRepo,
  getPRsByRepo,
  mockUsers,
} from "@/lib/mock-data";

export default function IssuesPage() {
  const params = useParams();
  const owner = (params?.owner as string) || "";
  const repoName = (params?.repo as string) || "";

  const [repo, setRepo] = useState<ApiRepo | null>(null);
  const [issues, setIssues] = useState<ApiIssue[]>([]);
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

      const repoIssues = getIssuesByRepo(mockRepo.id);
      const mappedIssues: ApiIssue[] = repoIssues.map((i) => ({
        id: i.id,
        number: i.number,
        title: i.title,
        body: i.body,
        status: i.status as "open" | "closed",
        labels: i.labels,
        repoId: i.repoId,
        authorId: i.authorId,
        createdAt: i.createdAt,
        updatedAt: i.updatedAt,
        author: mockUsers.find((u) => u.id === i.authorId),
        comments: i.comments.map((c) => ({
          ...c,
          author: mockUsers.find((u) => u.id === c.authorId),
        })),
      }));
      setIssues(mappedIssues);
      setIssueCount(repoIssues.filter((i) => i.status === "open").length);

      const prs = getPRsByRepo(mockRepo.id);
      setPrCount(prs.filter((p) => p.status === "open").length);
    }
    setLoading(false);
  }, [owner, repoName]);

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
        <IssueList issues={issues} owner={owner} repo={repoName} repoId={repo.id} />
      </main>
    </div>
  );
}
