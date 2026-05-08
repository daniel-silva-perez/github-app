"use client";

import { useState } from "react";
import { Search, Plus, CircleDot, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { IssueCard } from "./IssueCard";
import type { ApiIssue } from "@/lib/api";
import { mockLabels } from "@/lib/mock-data";

interface IssueListProps {
  issues: ApiIssue[];
  owner: string;
  repo: string;
  repoId: string;
}

export function IssueList({ issues, owner, repo }: IssueListProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"open" | "closed" | "all">("open");
  const [labelFilter, setLabelFilter] = useState<string>("");

  const openCount = issues.filter((i) => i.status === "open").length;
  const closedCount = issues.filter((i) => i.status === "closed").length;

  const filtered = issues.filter((issue) => {
    if (statusFilter !== "all" && issue.status !== statusFilter) return false;
    if (labelFilter && !issue.labels.includes(labelFilter)) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        issue.title.toLowerCase().includes(q) ||
        issue.number.toString().includes(q) ||
        issue.labels.some((l) => l.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="github-card">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 p-4">
          {/* Status tabs */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => setStatusFilter("open")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                statusFilter === "open"
                  ? "bg-github-bg-tertiary text-github-text"
                  : "text-github-muted hover:text-github-text"
              }`}
            >
              <CircleDot className="w-4 h-4" />
              Open
              <span className="text-github-muted ml-1">{openCount}</span>
            </button>
            <button
              onClick={() => setStatusFilter("closed")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                statusFilter === "closed"
                  ? "bg-github-bg-tertiary text-github-text"
                  : "text-github-muted hover:text-github-text"
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              Closed
              <span className="text-github-muted ml-1">{closedCount}</span>
            </button>
            <button
              onClick={() => setStatusFilter("all")}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                statusFilter === "all"
                  ? "bg-github-bg-tertiary text-github-text"
                  : "text-github-muted hover:text-github-text"
              }`}
            >
              All
            </button>
          </div>

          {/* Search */}
          <div className="flex-1 w-full sm:w-auto">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-github-muted" />
              <input
                type="text"
                placeholder="Search issues..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="github-input pl-9 w-full"
              />
            </div>
          </div>

          {/* Label filter */}
          <select
            value={labelFilter}
            onChange={(e) => setLabelFilter(e.target.value)}
            className="github-input w-full sm:w-auto"
          >
            <option value="">All labels</option>
            {mockLabels.map((label) => (
              <option key={label.name} value={label.name}>
                {label.name}
              </option>
            ))}
          </select>

          {/* New issue button */}
          <Link
            href={`/${owner}/${repo}/issues/new`}
            className="github-btn github-btn-primary flex-shrink-0"
          >
            <Plus className="w-4 h-4" />
            New issue
          </Link>
        </div>
      </div>

      {/* Issue list */}
      <div className="github-card">
        {filtered.length === 0 ? (
          <div className="px-4 py-12 text-center">
            <CircleDot className="w-12 h-12 text-github-muted mx-auto mb-3" />
            <p className="text-github-muted text-lg font-medium">No issues found</p>
            <p className="text-github-muted text-sm mt-1">
              Try adjusting your filters or search query.
            </p>
          </div>
        ) : (
          filtered.map((issue) => (
            <IssueCard key={issue.id} issue={issue} owner={owner} repo={repo} />
          ))
        )}
      </div>
    </div>
  );
}
