"use client";

import { useState } from "react";
import { FileDiff, ChevronDown, ChevronRight } from "lucide-react";

interface DiffLine {
  type: "context" | "add" | "del";
  content: string;
  oldNum?: number;
  newNum?: number;
}

interface DiffFile {
  path: string;
  additions: number;
  deletions: number;
  hunks: {
    oldStart: number;
    newStart: number;
    lines: DiffLine[];
  }[];
}

interface DiffViewerProps {
  files: DiffFile[];
}

export function DiffViewer({ files }: DiffViewerProps) {
  return (
    <div className="space-y-4">
      {files.map((file) => (
        <DiffFileView key={file.path} file={file} />
      ))}
    </div>
  );
}

function DiffFileView({ file }: { file: DiffFile }) {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="github-card overflow-hidden">
      {/* File header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full github-card-header flex items-center justify-between text-left hover:bg-github-bg-tertiary transition-colors"
      >
        <div className="flex items-center gap-2">
          {expanded ? (
            <ChevronDown className="w-4 h-4 text-github-muted" />
          ) : (
            <ChevronRight className="w-4 h-4 text-github-muted" />
          )}
          <FileDiff className="w-4 h-4 text-github-muted" />
          <span className="text-sm font-medium text-github-text">{file.path}</span>
        </div>
        <div className="flex items-center gap-3 text-xs">
          {file.additions > 0 && (
            <span className="text-green-400 font-medium">+{file.additions}</span>
          )}
          {file.deletions > 0 && (
            <span className="text-red-400 font-medium">-{file.deletions}</span>
          )}
        </div>
      </button>

      {/* Diff content */}
      {expanded && (
        <div className="overflow-x-auto">
          <table className="w-full text-sm font-mono">
            <tbody>
              {file.hunks.map((hunk, hunkIdx) => (
                <HunkRows key={hunkIdx} hunk={hunk} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function HunkRows({ hunk }: { hunk: { oldStart: number; newStart: number; lines: DiffLine[] } }) {
  return (
    <>
      {/* Hunk header */}
      <tr className="bg-github-accent-muted">
        <td className="px-2 py-1 text-github-muted text-xs select-none w-12 text-right border-r border-github">
          ...
        </td>
        <td className="px-2 py-1 text-github-muted text-xs select-none w-12 text-right border-r border-github">
          ...
        </td>
        <td className="px-4 py-1 text-github-muted text-xs select-none">
          @@ -{hunk.oldStart} +{hunk.newStart} @@
        </td>
      </tr>

      {/* Hunk lines */}
      {hunk.lines.map((line, idx) => (
        <tr
          key={idx}
          className={
            line.type === "add"
              ? "diff-line-add"
              : line.type === "del"
              ? "diff-line-del"
              : "diff-line-context hover:bg-github-bg-secondary"
          }
        >
          <td className="px-2 py-0.5 text-github-muted text-xs select-none w-12 text-right border-r border-github tabular-nums">
            {line.oldNum || ""}
          </td>
          <td className="px-2 py-0.5 text-github-muted text-xs select-none w-12 text-right border-r border-github tabular-nums">
            {line.newNum || ""}
          </td>
          <td className="px-4 py-0.5 whitespace-pre">
            <span
              className={
                line.type === "add"
                  ? "text-green-400"
                  : line.type === "del"
                  ? "text-red-400"
                  : "text-github-text"
              }
            >
              {line.type === "add" ? "+" : line.type === "del" ? "-" : " "}
              {line.content}
            </span>
          </td>
        </tr>
      ))}
    </>
  );
}

export type { DiffFile };
