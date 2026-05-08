"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  GitPullRequest,
  GitMerge,
  GitPullRequestClosed,
  MessageSquare,
  ArrowLeft,
  GitBranch,
} from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { RepoHeader } from "@/components/RepoHeader";
import { DiffViewer } from "@/components/DiffViewer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import type { ApiRepo, ApiPR, ApiComment, DiffFile } from "@/lib/api";
import {
  getRepoByOwnerAndName,
  getPRsByRepo,
  getIssuesByRepo,
  mockPRs,
  mockUsers,
} from "@/lib/mock-data";

export default function PullDetailPage() {
  const params = useParams();
  const owner = (params?.owner as string) || "";
  const repoName = (params?.repo as string) || "";
  const number = parseInt((params?.number as string) || "0");

  const [repo, setRepo] = useState<ApiRepo | null>(null);
  const [pr, setPr] = useState<ApiPR | null>(null);
  const [comments, setComments] = useState<ApiComment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [diffFiles, setDiffFiles] = useState<DiffFile[]>([]);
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
      const foundPR = repoPRs.find((p) => p.number === number);

      if (foundPR) {
        const mappedPR: ApiPR = {
          id: foundPR.id,
          number: foundPR.number,
          title: foundPR.title,
          body: foundPR.body,
          status: foundPR.status as "open" | "merged" | "closed",
          headBranch: foundPR.headBranch,
          baseBranch: foundPR.baseBranch,
          repoId: foundPR.repoId,
          authorId: foundPR.authorId,
          createdAt: foundPR.createdAt,
          updatedAt: foundPR.updatedAt,
          author: mockUsers.find((u) => u.id === foundPR.authorId),
          comments: foundPR.comments.map((c) => ({
            ...c,
            author: mockUsers.find((u) => u.id === c.authorId),
          })),
        };
        setPr(mappedPR);
        setComments(mappedPR.comments || []);

        // Get diff files
        const prData = mockPRs.find((p) => p.id === foundPR.id);
        if (prData) {
          setDiffFiles(prData.diff);
        }
      }

      setIssueCount(getIssuesByRepo(mockRepo.id).filter((i) => i.status === "open").length);
      setPrCount(repoPRs.filter((p) => p.status === "open").length);
    }
    setLoading(false);
  }, [owner, repoName, number]);

  const handleMerge = () => {
    if (!pr) return;
    setPr({ ...pr, status: "merged" });
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !pr) return;

    const comment: ApiComment = {
      id: `c-${Date.now()}`,
      body: newComment,
      authorId: "current-user",
      createdAt: new Date().toISOString(),
      author: { id: "current-user", username: "You", email: "you@example.com" },
    };
    setComments([...comments, comment]);
    setNewComment("");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-github-bg flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-2 border-github-accent border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!repo || !pr) {
    return (
      <div className="min-h-screen bg-github-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-bold">Pull request not found</h1>
          <p className="text-github-muted mt-2">
            PR #{number} does not exist in {owner}/{repoName}.
          </p>
          <Link
            href={`/${owner}/${repoName}/pulls`}
            className="text-github-accent hover:underline mt-4 inline-block"
          >
            Back to pull requests
          </Link>
        </div>
      </div>
    );
  }

  const StatusIcon =
    pr.status === "open"
      ? GitPullRequest
      : pr.status === "merged"
      ? GitMerge
      : GitPullRequestClosed;

  const statusColor =
    pr.status === "open"
      ? "text-green-500"
      : pr.status === "merged"
      ? "text-purple-500"
      : "text-red-500";

  const statusBg =
    pr.status === "open"
      ? "bg-green-500/10"
      : pr.status === "merged"
      ? "bg-purple-500/10"
      : "bg-red-500/10";

  const statusLabel =
    pr.status === "open"
      ? "Open"
      : pr.status === "merged"
      ? "Merged"
      : "Closed";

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
          href={`/${owner}/${repoName}/pulls`}
          className="inline-flex items-center gap-1 text-sm text-github-muted hover:text-github-accent mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to pull requests
        </Link>

        {/* PR header */}
        <div className="mb-6">
          <div className="flex items-start justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-xl font-bold">
                {pr.title}{" "}
                <span className="text-github-muted font-normal">#{pr.number}</span>
              </h1>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                <span className={`inline-flex items-center gap-1 github-badge ${statusBg} ${statusColor} border-transparent`}>
                  <StatusIcon className="w-3.5 h-3.5" />
                  {statusLabel}
                </span>
                <span className="text-sm text-github-muted">
                  {pr.author?.username || "unknown"} wants to merge{" "}
                  <span className="font-mono text-github-text">{pr.headBranch}</span> into{" "}
                  <span className="font-mono text-github-text">{pr.baseBranch}</span>
                </span>
              </div>
            </div>
            {pr.status === "open" && (
              <button
                onClick={handleMerge}
                className="github-btn github-btn-primary text-sm"
              >
                <GitMerge className="w-4 h-4" />
                Merge pull request
              </button>
            )}
          </div>
        </div>

        {/* PR body */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-3 space-y-4">
            {/* Tabs */}
            <div className="border-b border-github flex items-center gap-1">
              <button className="github-tab github-tab-active">
                <MessageSquare className="w-4 h-4" />
                Conversation
                <span className="text-github-muted ml-1">{comments.length + 1}</span>
              </button>
              <button className="github-tab">
                <GitBranch className="w-4 h-4" />
                Commits
              </button>
              <button className="github-tab">
                <GitPullRequest className="w-4 h-4" />
                Files changed
                <span className="text-github-muted ml-1">{diffFiles.length}</span>
              </button>
            </div>

            {/* PR description */}
            <div className="github-card">
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <img
                    src={pr.author?.avatar || "https://avatars.githubusercontent.com/u/0?v=4"}
                    alt={pr.author?.username || "author"}
                    className="w-8 h-8 rounded-full flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="bg-github-bg rounded-md p-3 border border-github">
                      <div className="flex items-center gap-2 mb-2 text-sm">
                        <span className="font-semibold">{pr.author?.username || "unknown"}</span>
                        <span className="text-github-muted">
                          {formatDistanceToNow(new Date(pr.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                      {pr.body ? (
                        <MarkdownRenderer content={pr.body} />
                      ) : (
                        <p className="text-github-muted text-sm italic">No description provided.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Diff */}
            {diffFiles.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold mb-3">Files changed</h3>
                <DiffViewer files={diffFiles} />
              </div>
            )}

            {/* Comments */}
            {comments.length > 0 && (
              <div className="space-y-4">
                {comments.map((comment) => (
                  <div key={comment.id} className="github-card">
                    <div className="p-4">
                      <div className="flex items-start gap-3">
                        <img
                          src={comment.author?.avatar || "https://avatars.githubusercontent.com/u/0?v=4"}
                          alt={comment.author?.username || "commenter"}
                          className="w-8 h-8 rounded-full flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="bg-github-bg rounded-md p-3 border border-github">
                            <div className="flex items-center gap-2 mb-2 text-sm">
                              <span className="font-semibold">{comment.author?.username || "unknown"}</span>
                              <span className="text-github-muted">
                                {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                              </span>
                            </div>
                            <MarkdownRenderer content={comment.body} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* New comment */}
            <div className="github-card">
              <div className="p-4">
                <form onSubmit={handleAddComment}>
                  <div className="flex items-start gap-3">
                    <img
                      src="https://avatars.githubusercontent.com/u/0?v=4"
                      alt="You"
                      className="w-8 h-8 rounded-full flex-shrink-0"
                    />
                    <div className="flex-1">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="github-input w-full h-32 resize-y font-mono text-sm"
                        placeholder="Leave a comment..."
                      />
                      <div className="flex justify-end mt-2">
                        <button
                          type="submit"
                          disabled={!newComment.trim()}
                          className="github-btn github-btn-primary disabled:opacity-50"
                        >
                          Comment
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="border-t border-github pt-4">
              <h3 className="text-sm font-semibold mb-2">Reviewers</h3>
              <p className="text-sm text-github-muted">No reviewers assigned</p>
            </div>
            <div className="border-t border-github pt-4">
              <h3 className="text-sm font-semibold mb-2">Metadata</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-github-muted">Status</span>
                  <span className={statusColor}>{statusLabel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-github-muted">Author</span>
                  <span>{pr.author?.username || "unknown"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-github-muted">Head</span>
                  <span className="font-mono text-xs">{pr.headBranch}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-github-muted">Base</span>
                  <span className="font-mono text-xs">{pr.baseBranch}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
