"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { GitBranch, ArrowRight, GitPullRequest } from "lucide-react";
import Link from "next/link";

export default function ComparePage() {
  const params = useParams();
  const owner = (params?.owner as string) || "";
  const repoName = (params?.repo as string) || "";

  const [baseBranch, setBaseBranch] = useState("main");
  const [compareBranch, setCompareBranch] = useState("develop");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const branches = ["main", "master", "develop", "feature/new-ui", "bugfix/critical"];

  const handleCreatePR = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would create the PR via API
    alert(`Pull request "${title}" would be created from ${compareBranch} to ${baseBranch}`);
  };

  return (
    <div className="min-h-screen bg-github-bg">
      <header className="border-b border-github bg-github-bg-secondary">
        <div className="max-w-5xl mx-auto px-4 py-3">
          <h1 className="text-lg font-semibold">Compare changes</h1>
          <p className="text-sm text-github-muted">
            Compare two branches to see what changed or to start a new pull request.
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-6">
        {/* Branch selector */}
        <div className="github-card p-4 mb-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex-1 w-full">
              <label className="block text-xs text-github-muted mb-1">base</label>
              <select
                value={baseBranch}
                onChange={(e) => setBaseBranch(e.target.value)}
                className="github-input w-full"
              >
                {branches.map((b) => (
                  <option key={b} value={b}>
                    {owner}:{b}
                  </option>
                ))}
              </select>
            </div>

            <ArrowRight className="w-5 h-5 text-github-muted hidden sm:block" />

            <div className="flex-1 w-full">
              <label className="block text-xs text-github-muted mb-1">compare</label>
              <select
                value={compareBranch}
                onChange={(e) => setCompareBranch(e.target.value)}
                className="github-input w-full"
              >
                {branches.map((b) => (
                  <option key={b} value={b}>
                    {owner}:{b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 p-3 bg-github-bg rounded-md border border-github">
            <p className="text-sm text-github-muted">
              There are <span className="text-github-text font-medium">3 commits</span> and{" "}
              <span className="text-github-text font-medium">2 files changed</span> between{" "}
              <span className="font-mono">{baseBranch}</span> and{" "}
              <span className="font-mono">{compareBranch}</span>.
            </p>
          </div>
        </div>

        {/* Create PR form */}
        <div className="github-card">
          <div className="github-card-header">
            <h2 className="text-sm font-semibold">Open a pull request</h2>
          </div>
          <form onSubmit={handleCreatePR} className="p-4 space-y-4">
            <div>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="github-input"
                placeholder="Title"
                required
              />
            </div>
            <div>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="github-input w-full h-48 resize-y font-mono text-sm"
                placeholder="Leave a comment..."
              />
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xs text-github-muted">
                Remember, contributions to this repository should follow its contributing guidelines.
              </p>
              <div className="flex items-center gap-2">
                <Link
                  href={`/${owner}/${repoName}/pulls`}
                  className="github-btn"
                >
                  Cancel
                </Link>
                <button type="submit" className="github-btn github-btn-primary">
                  <GitPullRequest className="w-4 h-4" />
                  Create pull request
                </button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
