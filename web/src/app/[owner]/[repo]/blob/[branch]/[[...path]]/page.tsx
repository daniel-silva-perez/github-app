"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { RepoHeader } from "@/components/RepoHeader";
import { CodeViewer } from "@/components/CodeViewer";
import { Breadcrumb } from "@/components/Breadcrumb";
import type { ApiRepo } from "@/lib/api";
import {
  getRepoByOwnerAndName,
  getFileContent,
  getIssuesByRepo,
  getPRsByRepo,
} from "@/lib/mock-data";

export default function BlobPage() {
  const params = useParams();
  const owner = (params?.owner as string) || "";
  const repoName = (params?.repo as string) || "";
  const branch = (params?.branch as string) || "main";
  const pathSegments = (params?.path as string[]) || [];
  const filePath = pathSegments.join("/");

  const [repo, setRepo] = useState<ApiRepo | null>(null);
  const [content, setContent] = useState<string>("");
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

      setContent(getFileContent(owner, repoName, filePath));

      const issues = getIssuesByRepo(mockRepo.id);
      setIssueCount(issues.filter((i) => i.status === "open").length);

      const prs = getPRsByRepo(mockRepo.id);
      setPrCount(prs.filter((p) => p.status === "open").length);
    }
    setLoading(false);
  }, [owner, repoName, branch, filePath]);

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

  const filename = filePath.split("/").pop() || filePath;

  const breadcrumbItems = [
    { label: repoName, href: `/${owner}/${repoName}` },
    ...pathSegments.slice(0, -1).map((segment, idx, arr) => ({
      label: segment,
      href: `/${owner}/${repoName}/tree/${branch}/${arr.slice(0, idx + 1).join("/")}`,
    })),
    { label: filename, href: `/${owner}/${repoName}/blob/${branch}/${filePath}` },
  ];

  return (
    <div className="min-h-screen bg-github-bg">
      <RepoHeader
        repo={repo}
        owner={owner}
        repoName={repoName}
        issueCount={issueCount}
        prCount={prCount}
      />

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="mb-4">
          <Breadcrumb items={breadcrumbItems} />
        </div>

        <CodeViewer
          content={content}
          language="typescript"
          filename={filename}
        />
      </main>
    </div>
  );
}
