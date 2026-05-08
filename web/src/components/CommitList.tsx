"use client";

import Link from "next/link";
import { GitCommit, Copy, Check } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";
import type { ApiCommit } from "@/lib/api";

interface CommitListProps {
  commits: ApiCommit[];
  owner: string;
  repo: string;
}

export function CommitList({ commits, owner, repo }: CommitListProps) {
  return (
    <div className="github-card">
      {commits.map((commit, idx) => (
        <CommitRow
          key={commit.sha}
          commit={commit}
          owner={owner}
          repo={repo}
          isLast={idx === commits.length - 1}
        />
      ))}
    </div>
  );
}

function CommitRow({
  commit,
  owner,
  repo,
  isLast,
}: {
  commit: ApiCommit;
  owner: string;
  repo: string;
  isLast: boolean;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(commit.sha);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = commit.sha;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`flex items-center gap-3 px-4 py-3 hover:bg-github-bg-secondary transition-colors ${
        !isLast ? "border-b border-github" : ""
      }`}
    >
      {/* Avatar */}
      <img
        src={commit.authorAvatar || `https://avatars.githubusercontent.com/${commit.author}?s=40`}
        alt={commit.author}
        className="w-8 h-8 rounded-full flex-shrink-0"
      />

      {/* Message */}
      <div className="flex-1 min-w-0">
        <Link
          href={`/${owner}/${repo}/commit/${commit.sha}`}
          className="text-sm font-medium text-github-text hover:text-github-accent hover:underline truncate block"
        >
          {commit.message.split("\n")[0]}
        </Link>
        {commit.message.includes("\n") && (
          <p className="text-xs text-github-muted truncate mt-0.5">
            {commit.message.split("\n").slice(1).join(" ").trim()}
          </p>
        )}
      </div>

      {/* Author & Date */}
      <div className="hidden sm:flex items-center gap-3 text-xs text-github-muted flex-shrink-0">
        <span>{commit.author}</span>
        <span>{formatDistanceToNow(new Date(commit.date), { addSuffix: true })}</span>
      </div>

      {/* SHA */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <Link
          href={`/${owner}/${repo}/commit/${commit.sha}`}
          className="font-mono text-xs text-github-muted hover:text-github-accent"
        >
          {commit.sha.slice(0, 7)}
        </Link>
        <button
          onClick={handleCopy}
          className="p-1 rounded hover:bg-github-bg-tertiary transition-colors"
          title="Copy SHA"
        >
          {copied ? (
            <Check className="w-3 h-3 text-green-500" />
          ) : (
            <Copy className="w-3 h-3 text-github-muted" />
          )}
        </button>
      </div>
    </div>
  );
}
