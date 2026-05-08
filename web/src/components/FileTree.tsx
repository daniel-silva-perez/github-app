"use client";

import Link from "next/link";
import { FileText, Folder, FolderOpen, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { ApiFile } from "@/lib/api";

interface FileTreeProps {
  files: ApiFile[];
  owner: string;
  repo: string;
  branch: string;
  currentPath?: string;
}

function formatFileSize(bytes?: number): string {
  if (bytes === undefined || bytes === 0) return "-";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileIcon(type: "file" | "dir") {
  if (type === "dir") return <Folder className="w-4 h-4 text-github-accent flex-shrink-0" />;
  return <FileText className="w-4 h-4 text-github-muted flex-shrink-0" />;
}

export function FileTree({ files, owner, repo, branch, currentPath = "" }: FileTreeProps) {
  // Sort: directories first, then files alphabetically
  const sorted = [...files].sort((a, b) => {
    if (a.type === b.type) return a.name.localeCompare(b.name);
    return a.type === "dir" ? -1 : 1;
  });

  return (
    <div className="github-card">
      <div className="github-card-header flex items-center gap-2 text-sm">
        <FolderOpen className="w-4 h-4 text-github-muted" />
        <span className="font-semibold text-github-muted">
          {files.filter((f) => f.type === "dir").length} directories, {files.filter((f) => f.type === "file").length} files
        </span>
      </div>

      <div className="divide-y divide-github">
        {currentPath && (
          <Link
            href={
              currentPath.includes("/")
                ? `/${owner}/${repo}/tree/${branch}/${currentPath.split("/").slice(0, -1).join("/")}`
                : `/${owner}/${repo}/tree/${branch}`
            }
            className="flex items-center gap-3 px-4 py-2 text-sm text-github-accent hover:bg-github-bg-secondary transition-colors"
          >
            <span className="w-4 flex-shrink-0">..</span>
            <span>Parent directory</span>
          </Link>
        )}

        {sorted.map((file) => (
          <Link
            key={file.path}
            href={
              file.type === "dir"
                ? `/${owner}/${repo}/tree/${branch}/${file.path}`
                : `/${owner}/${repo}/blob/${branch}/${file.path}`
            }
            className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-github-bg-secondary transition-colors group"
          >
            {getFileIcon(file.type)}
            <span className="text-github-accent flex-1 truncate group-hover:underline">
              {file.name}
            </span>
            <span className="text-github-muted text-xs flex-shrink-0 hidden md:block max-w-[50%] truncate">
              {file.lastCommit || "Latest commit"}
            </span>
            <span className="text-github-muted text-xs flex-shrink-0 flex items-center gap-1 w-24 justify-end">
              <Clock className="w-3 h-3 hidden sm:inline" />
              {file.lastUpdated
                ? formatDistanceToNow(new Date(file.lastUpdated), { addSuffix: true })
                : "-"}
            </span>
            <span className="text-github-muted text-xs flex-shrink-0 w-16 text-right hidden lg:block">
              {formatFileSize(file.size)}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
