"use client";

import { useState, useCallback } from "react";
import { Copy, Check, FileCode } from "lucide-react";

interface CodeViewerProps {
  content: string;
  language: string;
  filename: string;
  fileSize?: number;
}

function formatSize(bytes?: number): string {
  if (!bytes) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function CodeViewer({ content, filename, fileSize }: CodeViewerProps) {
  const [copied, setCopied] = useState(false);
  const lines = content.split("\n");

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = content;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [content]);

  return (
    <div className="github-card overflow-hidden">
      {/* File header */}
      <div className="github-card-header flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileCode className="w-4 h-4 text-github-muted" />
          <span className="text-sm font-medium">{filename}</span>
          {fileSize ? (
            <span className="text-xs text-github-muted ml-2">{formatSize(fileSize)}</span>
          ) : (
            <span className="text-xs text-github-muted ml-2">{lines.length} lines</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleCopy} className="github-btn text-xs">
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-500" />
                <span className="text-green-500">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
          <a
            href={`data:text/plain;charset=utf-8,${encodeURIComponent(content)}`}
            download={filename}
            className="github-btn text-xs"
          >
            Raw
          </a>
        </div>
      </div>

      {/* Code with line numbers */}
      <div className="overflow-x-auto bg-[#161b22]">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx} className="hover:bg-[#1c2128] transition-colors">
                <td className="text-right select-none px-4 py-0 text-[#484f58] text-xs w-12 tabular-nums border-r border-[#30363d]">
                  {idx + 1}
                </td>
                <td className="px-4 py-0 whitespace-pre font-mono text-[13px] leading-5 text-[#c9d1d9]">
                  {line || " "}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
