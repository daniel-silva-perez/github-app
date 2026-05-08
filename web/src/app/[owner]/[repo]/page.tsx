"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Book, FileText, GitBranch } from "lucide-react";
import { RepoHeader } from "@/components/RepoHeader";
import { FileTree } from "@/components/FileTree";
import { BranchSelector } from "@/components/BranchSelector";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import type { ApiRepo, ApiFile } from "@/lib/api";
import {
  getRepoByOwnerAndName,
  getRepoFileTree,
  getFileContent,
  getIssuesByRepo,
  getPRsByRepo,
} from "@/lib/mock-data";

export default function RepoPage({
  params,
}: {
  params: { owner: string; repo: string };
}) {
  const owner = params.owner;
  const repoName = params.repo;
  const [repo, setRepo] = useState<ApiRepo | null>(null);
  const [files, setFiles] = useState<ApiFile[]>([]);
  const [branch, setBranch] = useState("main");
  const [readme, setReadme] = useState<string | null>(null);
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
      setBranch(mockRepo.defaultBranch);

      const tree = getRepoFileTree(owner, repoName, "");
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

      // Find README
      const readmeFile = tree.find((f) => f.name.toLowerCase().startsWith("readme"));
      if (readmeFile) {
        setReadme(getFileContent(owner, repoName, readmeFile.path));
      }

      const issues = getIssuesByRepo(mockRepo.id);
      setIssueCount(issues.filter((i) => i.status === "open").length);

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
        <div className="text-center">
          <Book className="w-16 h-16 text-github-muted mx-auto mb-4" />
          <h1 className="text-xl font-bold">Repository not found</h1>
          <p className="text-github-muted mt-2">
            The repository {owner}/{repoName} does not exist.
          </p>
          <Link href="/" className="text-github-accent hover:underline mt-4 inline-block">
            Go home
          </Link>
        </div>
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

      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main content */}
          <div className="lg:col-span-3 space-y-4">
            {/* Branch selector + file tree */}
            <div className="flex items-center justify-between mb-2">
              <BranchSelector
                branches={branches}
                current={branch}
                onChange={setBranch}
              />
              <div className="flex items-center gap-2">
                <Link
                  href={`/${owner}/${repoName}/commits/${branch}`}
                  className="github-btn text-sm"
                >
                  <GitBranch className="w-4 h-4" />
                  <span className="hidden sm:inline">12 commits</span>
                </Link>
              </div>
            </div>

            <FileTree
              files={files}
              owner={owner}
              repo={repoName}
              branch={branch}
            />

            {/* README */}
            {readme && (
              <div className="github-card">
                <div className="github-card-header flex items-center gap-2">
                  <FileText className="w-4 h-4 text-github-muted" />
                  <span className="font-semibold text-sm">README.md</span>
                </div>
                <div className="p-6">
                  <MarkdownRenderer content={readme} />
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {repo.language && (
              <div>
                <h3 className="text-sm font-semibold mb-2">Languages</h3>
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{
                      backgroundColor:
                        repo.language === "TypeScript"
                          ? "#3178c6"
                          : repo.language === "JavaScript"
                          ? "#f1e05a"
                          : repo.language === "C"
                          ? "#555555"
                          : "#8b949e",
                    }}
                  />
                  <span className="text-sm">{repo.language}</span>
                </div>
              </div>
            )}

            <div className="border-t border-github pt-4">
              <h3 className="text-sm font-semibold mb-2">About</h3>
              <p className="text-sm text-github-muted">
                {repo.description || "No description provided."}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
