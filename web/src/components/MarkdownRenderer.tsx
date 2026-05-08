"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  if (!content) return null;

  return (
    <div className="markdown-body prose prose-invert max-w-none">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code(props) {
            const { children, className, node, ...rest } = props;
            void node;
            const match = /language-(\w+)/.exec(className || "");
            return match ? (
              <pre
                className="bg-github-code-bg border border-github rounded-md p-4 overflow-x-auto my-4"
                {...(rest as Record<string, unknown>)}
              >
                <code className="font-mono text-sm text-[#c9d1d9]">{children}</code>
              </pre>
            ) : (
              <code className="bg-github-code-bg px-1.5 py-0.5 rounded text-sm font-mono" {...rest}>
                {children}
              </code>
            );
          },
          h1({ children }) {
            return <h1 className="text-2xl font-bold border-b border-github pb-2 mb-4">{children}</h1>;
          },
          h2({ children }) {
            return <h2 className="text-xl font-bold border-b border-github pb-2 mb-3 mt-6">{children}</h2>;
          },
          h3({ children }) {
            return <h3 className="text-lg font-bold mb-2 mt-4">{children}</h3>;
          },
          p({ children }) {
            return <p className="mb-4 leading-relaxed">{children}</p>;
          },
          ul({ children }) {
            return <ul className="list-disc pl-6 mb-4 space-y-1">{children}</ul>;
          },
          ol({ children }) {
            return <ol className="list-decimal pl-6 mb-4 space-y-1">{children}</ol>;
          },
          li({ children }) {
            return <li className="text-github-text">{children}</li>;
          },
          a({ children, href }) {
            return (
              <a href={href} className="text-github-accent hover:underline" target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            );
          },
          blockquote({ children }) {
            return (
              <blockquote className="border-l-4 border-github-muted pl-4 py-1 my-4 text-github-muted italic">
                {children}
              </blockquote>
            );
          },
          table({ children }) {
            return (
              <div className="overflow-x-auto mb-4">
                <table className="github-table">{children}</table>
              </div>
            );
          },
          thead({ children }) {
            return <thead>{children}</thead>;
          },
          tbody({ children }) {
            return <tbody>{children}</tbody>;
          },
          tr({ children }) {
            return <tr>{children}</tr>;
          },
          th({ children }) {
            return <th className="text-left px-3 py-2 border-b border-github bg-github-bg font-semibold text-xs uppercase tracking-wider text-github-muted">{children}</th>;
          },
          td({ children }) {
            return <td className="px-3 py-2 border-b border-github">{children}</td>;
          },
          hr() {
            return <hr className="border-github my-4" />;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
