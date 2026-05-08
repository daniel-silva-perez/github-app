"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-1 text-sm flex-wrap">
      {items.map((item, index) => (
        <span key={item.href} className="flex items-center gap-1">
          {index > 0 && <ChevronRight className="w-3.5 h-3.5 text-github-muted flex-shrink-0" />}
          {index === items.length - 1 ? (
            <span className="font-semibold text-github-text">{item.label}</span>
          ) : (
            <Link
              href={item.href}
              className="text-github-accent hover:underline"
            >
              {item.label}
            </Link>
          )}
        </span>
      ))}
    </nav>
  );
}
