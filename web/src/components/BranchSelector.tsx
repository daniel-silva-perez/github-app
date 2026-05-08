"use client";

import { useState, useRef, useEffect } from "react";
import { GitBranch, ChevronDown } from "lucide-react";

interface BranchSelectorProps {
  branches: string[];
  current: string;
  onChange: (branch: string) => void;
}

export function BranchSelector({ branches, current, onChange }: BranchSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="github-btn flex items-center gap-2"
      >
        <GitBranch className="w-4 h-4" />
        <span className="font-medium">{current}</span>
        <ChevronDown className="w-3.5 h-3.5" />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-56 bg-github-bg-secondary border border-github rounded-lg shadow-xl z-50 py-1">
          <div className="px-3 py-2 text-xs font-semibold text-github-muted border-b border-github">
            Switch branches
          </div>
          {branches.map((branch) => (
            <button
              key={branch}
              onClick={() => {
                onChange(branch);
                setIsOpen(false);
              }}
              className={`w-full text-left px-3 py-2 text-sm hover:bg-github-bg-tertiary transition-colors ${
                branch === current ? "text-github-accent font-medium" : "text-github-text"
              }`}
            >
              <div className="flex items-center gap-2">
                <GitBranch className="w-3.5 h-3.5 flex-shrink-0" />
                {branch}
                {branch === current && (
                  <span className="ml-auto text-xs text-github-muted">default</span>
                )}
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
