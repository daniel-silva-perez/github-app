"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { RepoHeader } from "@/components/RepoHeader";
import { FileTree } from "@/components/FileTree";
import { BranchSelector } from "@/components/BranchSelector";
import { Breadcrumb } from "@/components/Breadcrumb";
import type { ApiRepo, ApiFile } from "@/lib/api";
import {
  getRepoByOwnerAndName,
  getRepoFileTree,
  getIssuesByRepo,
  getPRsByRepo,
} from "@/lib/mock-data";

export default function TreePage() {
  const params = useParams();
  const owner = (params?.owner as string) || "";
  const repoName = (params?.repo as string) || "";
  const branch = (params?.branch as string) || "main";
  const pathSegments = (params?.path as string[]) || [];
  const currentPath = pathSegments.join("/");

  const [repo, setRepo] = useState<ApiRepo | null>(null);
  const [files, setFiles] = useState<ApiFile[]>([]);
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

      const tree = getRepoFileTree(owner, repoName, currentPath);
      setFiles(
        tree.map((f) => ({
          name: f.name,
          type: f.type as "file" | "dir",
          path: f.path,
          size: f.size,
          lastCommit: f.lastCommit,
          lastUpdated: f.lastUpdated,
        }))
      );

      const issues = getIssuesByRepo(mockRepo.id);
      setIssueCount(issues.filter((i) => i.status === "open").length);

      const prs = getPRsByRepo(mockRepo.id);
      setPrCount(prs.filter((p) => p.status === "open").length);
    }
    setLoading(false);
  }, [owner, repoName, branch, currentPath]);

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
        <div className="text-center">
          <h1 className="text-xl font-bold">Repository not found</h1>
        </div>
      </div>
    );
  }

  const branches = [repo.defaultBranch, "develop", "feature/new-ui"];

  const breadcrumbItems = [
    { label: repoName, href: `/${owner}/${repoName}` },
    ...(currentPath ? currentPath.split("/").map((segment, idx, arr) => ({
      label: segment,
      href: `/${owner}/${repoName}/tree/${branch}/${arr.slice(0, idx + 1).join("/")}`,
    })) : []),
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
        <div className="flex items-center justify-between mb-4">
          <BranchSelector
            branches={branches}
            current={branch}
            onChange={() => {}}
          />
        </div>

        <div className="mb-4">
          <Breadcrumb items={breadcrumbItems} />
        </div>

        <FileTree
          files={files}
          owner={owner}
          repo={repoName}
          branch={branch}
          currentPath={currentPath}
        />
      </main>
    </div>
  );
}
