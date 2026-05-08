"use client";

import Link from "next/link";
import { GitPullRequest, GitMerge, GitPullRequestClosed, MessageSquare } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { ApiPR } from "@/lib/api";

interface PRCardProps {
  pr: ApiPR;
  owner: string;
  repo: string;
}

export function PRCard({ pr, owner, repo }: PRCardProps) {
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

  return (
    <div className="flex items-start gap-3 px-4 py-3 hover:bg-github-bg-secondary transition-colors border-b border-github last:border-b-0">
      {/* Status icon */}
      <div className={`mt-0.5 flex-shrink-0 p-0.5 rounded-full ${statusBg}`}>
        <StatusIcon className={`w-5 h-5 ${statusColor}`} />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href={`/${owner}/${repo}/pull/${pr.number}`}
            className="text-github-accent font-semibold text-sm hover:underline truncate"
          >
            {pr.title}
          </Link>
        </div>

        <div className="flex items-center gap-2 mt-1 text-xs text-github-muted">
          <span>#{pr.number}</span>
          <span className={`capitalize font-medium ${statusColor}`}>{pr.status}</span>
          <span>
            {formatDistanceToNow(new Date(pr.createdAt), { addSuffix: true })}
          </span>
          {pr.author && <span>by {pr.author.username}</span>}
          {pr.comments && pr.comments.length > 0 && (
            <span className="flex items-center gap-1">
              <MessageSquare className="w-3 h-3" />
              {pr.comments.length}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 mt-1 text-xs text-github-muted">
          <span className="font-mono">{pr.headBranch}</span>
          <span>→</span>
          <span className="font-mono">{pr.baseBranch}</span>
        </div>
      </div>
    </div>
  );
}
