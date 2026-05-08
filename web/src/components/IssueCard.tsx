"use client";

import Link from "next/link";
import { CircleDot, CheckCircle2, MessageSquare, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import { LabelBadge } from "./LabelBadge";
import type { ApiIssue } from "@/lib/api";

interface IssueCardProps {
  issue: ApiIssue;
  owner: string;
  repo: string;
}

export function IssueCard({ issue, owner, repo }: IssueCardProps) {
  const isOpen = issue.status === "open";

  return (
    <div className="flex items-start gap-3 px-4 py-3 hover:bg-github-bg-secondary transition-colors border-b border-github last:border-b-0">
      {/* Status icon */}
      <div className="mt-0.5 flex-shrink-0">
        {isOpen ? (
          <CircleDot className="w-5 h-5 text-green-500" />
        ) : (
          <CheckCircle2 className="w-5 h-5 text-purple-500" />
        )}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href={`/${owner}/${repo}/issues/${issue.number}`}
            className="text-github-accent font-semibold text-sm hover:underline truncate"
          >
            {issue.title}
          </Link>
          <div className="flex items-center gap-1 flex-wrap">
            {issue.labels.map((label) => (
              <LabelBadge key={label} name={label} />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 mt-1 text-xs text-github-muted">
          <span>#{issue.number}</span>
          <span>
            opened {formatDistanceToNow(new Date(issue.createdAt), { addSuffix: true })}
          </span>
          {issue.author && (
            <span>by {issue.author.username}</span>
          )}
          {issue.comments && issue.comments.length > 0 && (
            <span className="flex items-center gap-1">
              <MessageSquare className="w-3 h-3" />
              {issue.comments.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
