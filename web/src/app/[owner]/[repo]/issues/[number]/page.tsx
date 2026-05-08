"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { CircleDot, CheckCircle2, MessageSquare, Lock, ArrowLeft } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { RepoHeader } from "@/components/RepoHeader";
import { LabelBadge } from "@/components/LabelBadge";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import type { ApiRepo, ApiIssue, ApiComment } from "@/lib/api";
import {
  getRepoByOwnerAndName,
  getIssuesByRepo,
  getPRsByRepo,
  mockIssues,
  mockUsers,
} from "@/lib/mock-data";

export default function IssueDetailPage() {
  const params = useParams();
  const owner = (params?.owner as string) || "";
  const repoName = (params?.repo as string) || "";
  const number = parseInt((params?.number as string) || "0");

  const [repo, setRepo] = useState<ApiRepo | null>(null);
  const [issue, setIssue] = useState<ApiIssue | null>(null);
  const [comments, setComments] = useState<ApiComment[]>([]);
  const [newComment, setNewComment] = useState("");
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
      const foundIssue = repoIssues.find((i) => i.number === number);

      if (foundIssue) {
        const mappedIssue: ApiIssue = {
          id: foundIssue.id,
          number: foundIssue.number,
          title: foundIssue.title,
          body: foundIssue.body,
          status: foundIssue.status as "open" | "closed",
          labels: foundIssue.labels,
          repoId: foundIssue.repoId,
          authorId: foundIssue.authorId,
          createdAt: foundIssue.createdAt,
          updatedAt: foundIssue.updatedAt,
          author: mockUsers.find((u) => u.id === foundIssue.authorId),
          comments: foundIssue.comments.map((c) => ({
            ...c,
            author: mockUsers.find((u) => u.id === c.authorId),
          })),
        };
        setIssue(mappedIssue);
        setComments(mappedIssue.comments || []);
      }

      setIssueCount(repoIssues.filter((i) => i.status === "open").length);

      const prs = getPRsByRepo(mockRepo.id);
      setPrCount(prs.filter((p) => p.status === "open").length);
    }
    setLoading(false);
  }, [owner, repoName, number]);

  const handleCloseReopen = () => {
    if (!issue) return;
    const newStatus = issue.status === "open" ? "closed" : "open";
    setIssue({ ...issue, status: newStatus });
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !issue) return;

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

  if (!repo || !issue) {
    return (
      <div className="min-h-screen bg-github-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-bold">Issue not found</h1>
          <p className="text-github-muted mt-2">
            Issue #{number} does not exist in {owner}/{repoName}.
          </p>
          <Link
            href={`/${owner}/${repoName}/issues`}
            className="text-github-accent hover:underline mt-4 inline-block"
          >
            Back to issues
          </Link>
        </div>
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
        {/* Back link */}
        <Link
          href={`/${owner}/${repoName}/issues`}
          className="inline-flex items-center gap-1 text-sm text-github-muted hover:text-github-accent mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to issues
        </Link>

        {/* Issue header */}
        <div className="mb-6">
          <div className="flex items-start justify-between flex-wrap gap-3">
            <div>
              <h1 className="text-xl font-bold">
                {issue.title}{" "}
                <span className="text-github-muted font-normal">#{issue.number}</span>
              </h1>
              <div className="flex items-center gap-2 mt-2 flex-wrap">
                {issue.status === "open" ? (
                  <span className="inline-flex items-center gap-1 github-badge bg-green-500/20 text-green-400 border-green-500/30">
                    <CircleDot className="w-3.5 h-3.5" />
                    Open
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 github-badge bg-purple-500/20 text-purple-400 border-purple-500/30">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Closed
                  </span>
                )}
                <span className="text-sm text-github-muted">
                  {issue.author?.username || "unknown"} opened this issue{" "}
                  {formatDistanceToNow(new Date(issue.createdAt), { addSuffix: true })}
                </span>
              </div>
            </div>
            <button
              onClick={handleCloseReopen}
              className={`github-btn text-sm ${
                issue.status === "open" ? "github-btn-danger" : "github-btn-primary"
              }`}
            >
              {issue.status === "open" ? (
                <>
                  <Lock className="w-4 h-4" />
                  Close issue
                </>
              ) : (
                <>
                  <CircleDot className="w-4 h-4" />
                  Reopen issue
                </>
              )}
            </button>
          </div>

          {/* Labels */}
          {issue.labels.length > 0 && (
            <div className="flex items-center gap-2 mt-3">
              {issue.labels.map((label) => (
                <LabelBadge key={label} name={label} />
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main content */}
          <div className="lg:col-span-3 space-y-4">
            {/* Issue body */}
            <div className="github-card">
              <div className="p-4">
                <div className="flex items-start gap-3">
                  <img
                    src={issue.author?.avatar || "https://avatars.githubusercontent.com/u/0?v=4"}
                    alt={issue.author?.username || "author"}
                    className="w-8 h-8 rounded-full flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="bg-github-bg rounded-md p-3 border border-github">
                      <div className="flex items-center gap-2 mb-2 text-sm">
                        <span className="font-semibold">
                          {issue.author?.username || "unknown"}
                        </span>
                        <span className="text-github-muted">
                          {formatDistanceToNow(new Date(issue.createdAt), { addSuffix: true })}
                        </span>
                      </div>
                      {issue.body ? (
                        <MarkdownRenderer content={issue.body} />
                      ) : (
                        <p className="text-github-muted text-sm italic">
                          No description provided.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Comments */}
            {comments.length > 0 && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <MessageSquare className="w-4 h-4 text-github-muted" />
                  <span className="text-sm font-semibold">{comments.length} comments</span>
                </div>

                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div key={comment.id} className="github-card">
                      <div className="p-4">
                        <div className="flex items-start gap-3">
                          <img
                            src={
                              comment.author?.avatar ||
                              "https://avatars.githubusercontent.com/u/0?v=4"
                            }
                            alt={comment.author?.username || "commenter"}
                            className="w-8 h-8 rounded-full flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="bg-github-bg rounded-md p-3 border border-github">
                              <div className="flex items-center gap-2 mb-2 text-sm">
                                <span className="font-semibold">
                                  {comment.author?.username || "unknown"}
                                </span>
                                <span className="text-github-muted">
                                  {formatDistanceToNow(new Date(comment.createdAt), {
                                    addSuffix: true,
                                  })}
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
              </div>
            )}

            {/* New comment form */}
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
              <h3 className="text-sm font-semibold mb-2">Metadata</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-github-muted">Status</span>
                  <span className={issue.status === "open" ? "text-green-400" : "text-purple-400"}>
                    {issue.status}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-github-muted">Author</span>
                  <span>{issue.author?.username || "unknown"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-github-muted">Created</span>
                  <span>{new Date(issue.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-github-muted">Updated</span>
                  <span>{new Date(issue.updatedAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
