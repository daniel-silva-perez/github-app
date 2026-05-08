export interface MockUser {
  id: string;
  username: string;
  email: string;
  avatar: string;
  bio: string;
  createdAt: string;
}

export interface MockRepo {
  id: string;
  name: string;
  description: string;
  isPrivate: boolean;
  ownerId: string;
  defaultBranch: string;
  language: string;
  stars: number;
  forks: number;
  createdAt: string;
  updatedAt: string;
}

export interface MockFile {
  name: string;
  type: "file" | "dir";
  path: string;
  size?: number;
  lastCommit: string;
  lastUpdated: string;
}

export interface MockCommit {
  sha: string;
  message: string;
  author: string;
  authorAvatar: string;
  date: string;
  parents: string[];
}

export interface MockIssue {
  id: string;
  number: number;
  title: string;
  body: string;
  status: "open" | "closed";
  labels: string[];
  repoId: string;
  authorId: string;
  createdAt: string;
  updatedAt: string;
  comments: MockComment[];
}

export interface MockPR {
  id: string;
  number: number;
  title: string;
  body: string;
  status: "open" | "merged" | "closed";
  headBranch: string;
  baseBranch: string;
  repoId: string;
  authorId: string;
  createdAt: string;
  updatedAt: string;
  comments: MockComment[];
  diff: MockDiffFile[];
}

export interface MockComment {
  id: string;
  body: string;
  authorId: string;
  createdAt: string;
}

export interface MockDiffFile {
  path: string;
  additions: number;
  deletions: number;
  hunks: MockDiffHunk[];
}

export interface MockDiffHunk {
  oldStart: number;
  newStart: number;
  lines: { type: "context" | "add" | "del"; content: string; oldNum?: number; newNum?: number }[];
}

export interface MockLabel {
  name: string;
  color: string;
}

export const mockUsers: MockUser[] = [
  {
    id: "u1",
    username: "octocat",
    email: "octocat@github.com",
    avatar: "https://avatars.githubusercontent.com/u/1?v=4",
    bio: "GitHub mascot. Loves coding and open source.",
    createdAt: "2020-01-15T00:00:00Z",
  },
  {
    id: "u2",
    username: "torvalds",
    email: "torvalds@linux-foundation.org",
    avatar: "https://avatars.githubusercontent.com/u/1024025?v=4",
    bio: "Creator of Linux and Git.",
    createdAt: "2011-05-12T00:00:00Z",
  },
  {
    id: "u3",
    username: "gaearon",
    email: "dan@example.com",
    avatar: "https://avatars.githubusercontent.com/u/810438?v=4",
    bio: "Working on React at Meta.",
    createdAt: "2013-06-20T00:00:00Z",
  },
  {
    id: "u4",
    username: "sindresorhus",
    email: "sindre@example.com",
    avatar: "https://avatars.githubusercontent.com/u/170270?v=4",
    bio: "Full-stack open sourcerer.",
    createdAt: "2012-03-08T00:00:00Z",
  },
  {
    id: "u5",
    username: "yyx990803",
    email: "evan@vuejs.org",
    avatar: "https://avatars.githubusercontent.com/u/499550?v=4",
    bio: "Creator of Vue.js.",
    createdAt: "2013-04-15T00:00:00Z",
  },
];

export const mockRepos: MockRepo[] = [
  {
    id: "r1",
    name: "linux",
    description: "Linux kernel source tree",
    isPrivate: false,
    ownerId: "u2",
    defaultBranch: "master",
    language: "C",
    stars: 176000,
    forks: 52000,
    createdAt: "2011-09-04T00:00:00Z",
    updatedAt: "2024-01-20T00:00:00Z",
  },
  {
    id: "r2",
    name: "react",
    description: "A declarative, efficient, and flexible JavaScript library for building user interfaces.",
    isPrivate: false,
    ownerId: "u3",
    defaultBranch: "main",
    language: "TypeScript",
    stars: 224000,
    forks: 45700,
    createdAt: "2013-05-24T00:00:00Z",
    updatedAt: "2024-01-22T00:00:00Z",
  },
  {
    id: "r3",
    name: "vue",
    description: "An incremental, decremental and battering JavaScript framework",
    isPrivate: false,
    ownerId: "u5",
    defaultBranch: "main",
    language: "TypeScript",
    stars: 207000,
    forks: 33600,
    createdAt: "2013-07-29T00:00:00Z",
    updatedAt: "2024-01-21T00:00:00Z",
  },
  {
    id: "r4",
    name: "Spoon-Knife",
    description: "This repo is for demonstration purposes only.",
    isPrivate: false,
    ownerId: "u1",
    defaultBranch: "main",
    language: "HTML",
    stars: 12000,
    forks: 145000,
    createdAt: "2011-01-27T00:00:00Z",
    updatedAt: "2024-01-18T00:00:00Z",
  },
  {
    id: "r5",
    name: "awesome",
    description: "Awesome lists about all kinds of interesting topics",
    isPrivate: false,
    ownerId: "u4",
    defaultBranch: "main",
    language: "Markdown",
    stars: 314000,
    forks: 28000,
    createdAt: "2014-07-11T00:00:00Z",
    updatedAt: "2024-01-23T00:00:00Z",
  },
  {
    id: "r6",
    name: "electron",
    description: "Build cross-platform desktop apps with JavaScript, HTML, and CSS",
    isPrivate: false,
    ownerId: "u1",
    defaultBranch: "main",
    language: "C++",
    stars: 112000,
    forks: 15200,
    createdAt: "2013-04-12T00:00:00Z",
    updatedAt: "2024-01-19T00:00:00Z",
  },
  {
    id: "r7",
    name: "oss-gate",
    description: "A comfortable entrance for OSS newcomers",
    isPrivate: false,
    ownerId: "u1",
    defaultBranch: "main",
    language: "Ruby",
    stars: 800,
    forks: 230,
    createdAt: "2016-08-01T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z",
  },
  {
    id: "r8",
    name: "kotlin",
    description: "The Kotlin Programming Language",
    isPrivate: false,
    ownerId: "u1",
    defaultBranch: "master",
    language: "Kotlin",
    stars: 48400,
    forks: 5600,
    createdAt: "2012-02-17T00:00:00Z",
    updatedAt: "2024-01-22T00:00:00Z",
  },
];

export const mockLabels: MockLabel[] = [
  { name: "bug", color: "d73a4a" },
  { name: "enhancement", color: "a2eeef" },
  { name: "help wanted", color: "008672" },
  { name: "good first issue", color: "7057ff" },
  { name: "documentation", color: "0075ca" },
  { name: "duplicate", color: "cfd3d7" },
  { name: "question", color: "d876e3" },
  { name: "wontfix", color: "ffffff" },
];

export const mockIssues: MockIssue[] = [
  {
    id: "i1",
    number: 1,
    title: "Bug: Component state not updating on prop change",
    body: "When passing new props to the component, the internal state doesn't update accordingly.\n\n## Steps to reproduce\n1. Render component with prop A\n2. Update to prop B\n3. Observe state remains from A\n\n## Expected behavior\nState should sync with new props.",
    status: "open",
    labels: ["bug", "help wanted"],
    repoId: "r2",
    authorId: "u4",
    createdAt: "2024-01-10T10:00:00Z",
    updatedAt: "2024-01-15T14:30:00Z",
    comments: [
      { id: "c1", body: "I can reproduce this. Looking into it now.", authorId: "u3", createdAt: "2024-01-10T12:00:00Z" },
      { id: "c2", body: "Thanks for the report! Fixed in #23456.", authorId: "u5", createdAt: "2024-01-15T14:30:00Z" },
    ],
  },
  {
    id: "i2",
    number: 2,
    title: "Feature request: Add dark mode toggle",
    body: "It would be great to have a toggle for dark/light mode in the settings panel.",
    status: "open",
    labels: ["enhancement", "good first issue"],
    repoId: "r2",
    authorId: "u5",
    createdAt: "2024-01-08T09:00:00Z",
    updatedAt: "2024-01-12T16:00:00Z",
    comments: [],
  },
  {
    id: "i3",
    number: 3,
    title: "Docs: Missing API reference for useCallback",
    body: "The documentation for `useCallback` hook is incomplete. Several parameters are not documented.",
    status: "open",
    labels: ["documentation", "good first issue"],
    repoId: "r2",
    authorId: "u1",
    createdAt: "2024-01-05T11:00:00Z",
    updatedAt: "2024-01-09T10:00:00Z",
    comments: [
      { id: "c3", body: "I'd like to work on this!", authorId: "u4", createdAt: "2024-01-09T10:00:00Z" },
    ],
  },
  {
    id: "i4",
    number: 4,
    title: "Performance: Slow rendering with large lists",
    body: "Rendering lists with 1000+ items causes noticeable lag. Virtualization might help.",
    status: "open",
    labels: ["enhancement"],
    repoId: "r2",
    authorId: "u2",
    createdAt: "2024-01-03T08:00:00Z",
    updatedAt: "2024-01-07T13:00:00Z",
    comments: [],
  },
  {
    id: "i5",
    number: 5,
    title: "Build failure on Windows with Node 20",
    body: "The build script fails on Windows when using Node.js 20+. Error log attached.",
    status: "closed",
    labels: ["bug"],
    repoId: "r3",
    authorId: "u1",
    createdAt: "2023-12-28T07:00:00Z",
    updatedAt: "2024-01-05T09:00:00Z",
    comments: [
      { id: "c4", body: "Can you share the full error log?", authorId: "u5", createdAt: "2023-12-28T14:00:00Z" },
      { id: "c5", body: "Fixed in v3.4.2. Please upgrade.", authorId: "u5", createdAt: "2024-01-05T09:00:00Z" },
    ],
  },
  {
    id: "i6",
    number: 6,
    title: "Add TypeScript strict mode support",
    body: "Enable `strict: true` in tsconfig and fix all resulting type errors.",
    status: "open",
    labels: ["enhancement"],
    repoId: "r3",
    authorId: "u3",
    createdAt: "2023-12-25T06:00:00Z",
    updatedAt: "2024-01-02T11:00:00Z",
    comments: [],
  },
  {
    id: "i7",
    number: 7,
    title: "Update README with new installation steps",
    body: "The current README still references the old package name.",
    status: "open",
    labels: ["documentation"],
    repoId: "r4",
    authorId: "u2",
    createdAt: "2023-12-20T05:00:00Z",
    updatedAt: "2023-12-28T08:00:00Z",
    comments: [],
  },
  {
    id: "i8",
    number: 8,
    title: "Fix memory leak in event listeners",
    body: "Event listeners are not properly cleaned up in the cleanup function.",
    status: "closed",
    labels: ["bug"],
    repoId: "r5",
    authorId: "u3",
    createdAt: "2023-12-18T04:00:00Z",
    updatedAt: "2023-12-22T07:00:00Z",
    comments: [
      { id: "c6", body: "Good catch! Fixed.", authorId: "u4", createdAt: "2023-12-22T07:00:00Z" },
    ],
  },
  {
    id: "i9",
    number: 9,
    title: "Add support for CSS nesting",
    body: "CSS nesting is now supported in all major browsers. Let's add support.",
    status: "open",
    labels: ["enhancement"],
    repoId: "r6",
    authorId: "u5",
    createdAt: "2023-12-15T03:00:00Z",
    updatedAt: "2023-12-20T06:00:00Z",
    comments: [],
  },
  {
    id: "i10",
    number: 10,
    title: "Security: Update dependencies with known vulnerabilities",
    body: "Several dependencies have known CVEs. Need to update them.",
    status: "open",
    labels: ["bug"],
    repoId: "r6",
    authorId: "u2",
    createdAt: "2023-12-12T02:00:00Z",
    updatedAt: "2023-12-18T05:00:00Z",
    comments: [
      { id: "c7", body: "Dependabot already opened PRs for most of these.", authorId: "u1", createdAt: "2023-12-14T10:00:00Z" },
    ],
  },
  {
    id: "i11",
    number: 11,
    title: "Add i18n support for Japanese",
    body: "We need Japanese translations for the UI.",
    status: "open",
    labels: ["enhancement", "help wanted"],
    repoId: "r3",
    authorId: "u1",
    createdAt: "2023-12-10T01:00:00Z",
    updatedAt: "2023-12-15T04:00:00Z",
    comments: [],
  },
  {
    id: "i12",
    number: 12,
    title: "Refactor: Extract common utility functions",
    body: "Several components have duplicated utility functions. Extract to a shared module.",
    status: "closed",
    labels: ["enhancement"],
    repoId: "r2",
    authorId: "u2",
    createdAt: "2023-12-08T00:00:00Z",
    updatedAt: "2023-12-12T03:00:00Z",
    comments: [],
  },
  {
    id: "i13",
    number: 13,
    title: "CLI: Add --watch flag for development",
    body: "Add a watch mode to rebuild on file changes during development.",
    status: "open",
    labels: ["enhancement", "good first issue"],
    repoId: "r7",
    authorId: "u4",
    createdAt: "2023-12-05T00:00:00Z",
    updatedAt: "2023-12-10T02:00:00Z",
    comments: [],
  },
  {
    id: "i14",
    number: 14,
    title: "Compiler: Fix null pointer dereference in codegen",
    body: "The codegen phase crashes when encountering null type annotations.",
    status: "open",
    labels: ["bug"],
    repoId: "r8",
    authorId: "u3",
    createdAt: "2023-12-01T00:00:00Z",
    updatedAt: "2023-12-08T01:00:00Z",
    comments: [
      { id: "c8", body: "Can you provide a minimal reproduction?", authorId: "u2", createdAt: "2023-12-03T10:00:00Z" },
    ],
  },
  {
    id: "i15",
    number: 15,
    title: "Add benchmarks for virtual DOM diffing",
    body: "We need benchmarks to measure virtual DOM diff performance over time.",
    status: "open",
    labels: ["enhancement"],
    repoId: "r2",
    authorId: "u5",
    createdAt: "2023-11-28T00:00:00Z",
    updatedAt: "2023-12-05T00:00:00Z",
    comments: [],
  },
];

export const mockPRs: MockPR[] = [
  {
    id: "p1",
    number: 1,
    title: "Fix: Resolve race condition in useEffect cleanup",
    body: "This PR fixes a race condition that occurs when the component unmounts during an async operation.\n\n## Changes\n- Added abort controller to cancel pending requests\n- Updated cleanup function to handle edge cases\n\n## Testing\n- Added unit tests for the cleanup path\n- Verified with the reproduction from #1",
    status: "open",
    headBranch: "fix-race-condition",
    baseBranch: "main",
    repoId: "r2",
    authorId: "u4",
    createdAt: "2024-01-18T09:00:00Z",
    updatedAt: "2024-01-22T15:00:00Z",
    comments: [
      { id: "pc1", body: "LGTM! Great fix.", authorId: "u3", createdAt: "2024-01-20T10:00:00Z" },
    ],
    diff: [
      {
        path: "packages/react/src/ReactHooks.js",
        additions: 12,
        deletions: 3,
        hunks: [
          {
            oldStart: 45,
            newStart: 45,
            lines: [
              { type: "context", content: "  useEffect(() => {", oldNum: 45, newNum: 45 },
              { type: "context", content: "    let cancelled = false;", oldNum: 46, newNum: 46 },
              { type: "add", content: "    const controller = new AbortController();", newNum: 47 },
              { type: "context", content: "    async function fetchData() {", oldNum: 47, newNum: 48 },
              { type: "context", content: "      try {", oldNum: 48, newNum: 49 },
              { type: "add", content: "        const response = await fetch(url, { signal: controller.signal });", newNum: 50 },
              { type: "del", content: "        const response = await fetch(url);", oldNum: 49 },
              { type: "context", content: "        if (!cancelled) {", oldNum: 50, newNum: 51 },
              { type: "context", content: "          setData(response);", oldNum: 51, newNum: 52 },
              { type: "context", content: "        }", oldNum: 52, newNum: 53 },
              { type: "context", content: "      } catch (error) {", oldNum: 53, newNum: 54 },
              { type: "context", content: "        if (!cancelled) setError(error);", oldNum: 54, newNum: 55 },
              { type: "context", content: "      }", oldNum: 55, newNum: 56 },
              { type: "context", content: "    }", oldNum: 56, newNum: 57 },
              { type: "context", content: "    fetchData();", oldNum: 57, newNum: 58 },
              { type: "add", content: "    return () => controller.abort();", newNum: 59 },
              { type: "del", content: "    return () => { cancelled = true; };", oldNum: 58 },
              { type: "context", content: "  }, [url]);", oldNum: 59, newNum: 60 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "p2",
    number: 2,
    title: "Feature: Add Server Components support for data fetching",
    body: "Implements RFC for Server Components with built-in data fetching capabilities.\n\n## What's new\n- `use()` hook for unwrapping promises\n- Automatic deduplication of requests\n- Streaming SSR support\n\n## Breaking changes\nNone - all changes are additive.",
    status: "merged",
    headBranch: "feature/server-components",
    baseBranch: "main",
    repoId: "r2",
    authorId: "u3",
    createdAt: "2024-01-12T08:00:00Z",
    updatedAt: "2024-01-20T12:00:00Z",
    comments: [
      { id: "pc2", body: "This is a great addition! Merged.", authorId: "u3", createdAt: "2024-01-20T12:00:00Z" },
    ],
    diff: [
      {
        path: "packages/react-server/src/ReactServer.js",
        additions: 89,
        deletions: 5,
        hunks: [
          {
            oldStart: 1,
            newStart: 1,
            lines: [
              { type: "context", content: "import React from 'react';", oldNum: 1, newNum: 1 },
              { type: "add", content: "import { createRequest } from './ReactServerRequest';", newNum: 2 },
              { type: "add", content: "import { preload } from './ReactServerPreload';", newNum: 3 },
              { type: "context", content: "", oldNum: 2, newNum: 4 },
              { type: "context", content: "export function renderToStream(component) {", oldNum: 3, newNum: 5 },
              { type: "context", content: "  return new Promise((resolve) => {", oldNum: 4, newNum: 6 },
              { type: "add", content: "    const request = createRequest(component);", newNum: 7 },
              { type: "context", content: "    const stream = new ReadableStream({", oldNum: 5, newNum: 8 },
              { type: "context", content: "      start(controller) {", oldNum: 6, newNum: 9 },
              { type: "context", content: "        controller.enqueue('<!DOCTYPE html>');", oldNum: 7, newNum: 10 },
              { type: "context", content: "      }", oldNum: 8, newNum: 11 },
              { type: "context", content: "    });", oldNum: 9, newNum: 12 },
              { type: "add", content: "    request.then(() => resolve(stream));", newNum: 13 },
              { type: "context", content: "    resolve(stream);", oldNum: 10, newNum: 14 },
              { type: "context", content: "  });", oldNum: 11, newNum: 15 },
              { type: "context", content: "}", oldNum: 12, newNum: 16 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "p3",
    number: 3,
    title: "Docs: Update contribution guidelines",
    body: "Updates the CONTRIBUTING.md with clearer instructions for first-time contributors.",
    status: "open",
    headBranch: "docs/contributing",
    baseBranch: "main",
    repoId: "r3",
    authorId: "u1",
    createdAt: "2024-01-15T07:00:00Z",
    updatedAt: "2024-01-18T11:00:00Z",
    comments: [],
    diff: [
      {
        path: "CONTRIBUTING.md",
        additions: 25,
        deletions: 5,
        hunks: [
          {
            oldStart: 1,
            newStart: 1,
            lines: [
              { type: "context", content: "# Contributing to Vue", oldNum: 1, newNum: 1 },
              { type: "context", content: "", oldNum: 2, newNum: 2 },
              { type: "del", content: "We welcome all contributions!", oldNum: 3 },
              { type: "add", content: "We welcome all contributions! Whether you're fixing a typo or adding a major feature, we're happy to have your help.", newNum: 3 },
              { type: "context", content: "", oldNum: 4, newNum: 4 },
              { type: "context", content: "## Getting Started", oldNum: 5, newNum: 5 },
              { type: "context", content: "", oldNum: 6, newNum: 6 },
              { type: "context", content: "1. Fork the repository", oldNum: 7, newNum: 7 },
              { type: "context", content: "2. Clone your fork", oldNum: 8, newNum: 8 },
              { type: "add", content: "3. Install dependencies with `pnpm install`", newNum: 9 },
              { type: "add", content: "4. Create a new branch: `git checkout -b feature/my-feature`", newNum: 10 },
              { type: "context", content: "3. Make your changes", oldNum: 9, newNum: 11 },
              { type: "context", content: "4. Submit a PR", oldNum: 10, newNum: 12 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "p4",
    number: 4,
    title: "Fix: Correct typo in error message",
    body: "Fixes a typo in the compilation error message shown when a component is not found.",
    status: "merged",
    headBranch: "fix/typo",
    baseBranch: "main",
    repoId: "r5",
    authorId: "u2",
    createdAt: "2024-01-08T06:00:00Z",
    updatedAt: "2024-01-10T09:00:00Z",
    comments: [
      { id: "pc3", body: "Thanks for the fix!", authorId: "u4", createdAt: "2024-01-10T09:00:00Z" },
    ],
    diff: [
      {
        path: "src/compiler/error.ts",
        additions: 1,
        deletions: 1,
        hunks: [
          {
            oldStart: 23,
            newStart: 23,
            lines: [
              { type: "context", content: "  throw new CompilerError(", oldNum: 23, newNum: 23 },
              { type: "del", content: `    'Componnet not found: ' + name`, oldNum: 24 },
              { type: "add", content: `    'Component not found: ' + name`, newNum: 24 },
              { type: "context", content: "  );", oldNum: 25, newNum: 25 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "p5",
    number: 5,
    title: "Add GitHub Actions workflow for CI",
    body: "Adds a comprehensive CI workflow with linting, testing, and type checking.",
    status: "open",
    headBranch: "feature/ci-workflow",
    baseBranch: "main",
    repoId: "r6",
    authorId: "u5",
    createdAt: "2024-01-05T05:00:00Z",
    updatedAt: "2024-01-14T10:00:00Z",
    comments: [
      { id: "pc4", body: "Could we also add a build step?", authorId: "u1", createdAt: "2024-01-12T08:00:00Z" },
      { id: "pc5", body: "Good idea, added.", authorId: "u5", createdAt: "2024-01-14T10:00:00Z" },
    ],
    diff: [
      {
        path: ".github/workflows/ci.yml",
        additions: 42,
        deletions: 0,
        hunks: [
          {
            oldStart: 0,
            newStart: 1,
            lines: [
              { type: "add", content: "name: CI", newNum: 1 },
              { type: "add", content: "", newNum: 2 },
              { type: "add", content: "on:", newNum: 3 },
              { type: "add", content: "  push:", newNum: 4 },
              { type: "add", content: "    branches: [main]", newNum: 5 },
              { type: "add", content: "  pull_request:", newNum: 6 },
              { type: "add", content: "    branches: [main]", newNum: 7 },
              { type: "add", content: "", newNum: 8 },
              { type: "add", content: "jobs:", newNum: 9 },
              { type: "add", content: "  build:", newNum: 10 },
              { type: "add", content: "    runs-on: ubuntu-latest", newNum: 11 },
              { type: "add", content: "    steps:", newNum: 12 },
              { type: "add", content: "      - uses: actions/checkout@v4", newNum: 13 },
              { type: "add", content: "      - uses: actions/setup-node@v4", newNum: 14 },
              { type: "add", content: '        with:', newNum: 15 },
              { type: "add", content: '          node-version: "20"', newNum: 16 },
              { type: "add", content: "      - run: npm ci", newNum: 17 },
              { type: "add", content: "      - run: npm run lint", newNum: 18 },
              { type: "add", content: "      - run: npm run test", newNum: 19 },
              { type: "add", content: "      - run: npm run build", newNum: 20 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "p6",
    number: 6,
    title: "Remove deprecated APIs for v4.0",
    body: "Removes APIs that were deprecated in v3.x in preparation for the v4.0 release.",
    status: "closed",
    headBranch: "cleanup/v4",
    baseBranch: "main",
    repoId: "r3",
    authorId: "u5",
    createdAt: "2023-12-20T04:00:00Z",
    updatedAt: "2023-12-28T06:00:00Z",
    comments: [
      { id: "pc6", body: "We should hold off on this until after the holidays.", authorId: "u3", createdAt: "2023-12-22T08:00:00Z" },
    ],
    diff: [
      {
        path: "src/compat/deprecated.ts",
        additions: 0,
        deletions: 120,
        hunks: [
          {
            oldStart: 1,
            newStart: 0,
            lines: [
              { type: "del", content: "// Deprecated APIs removed in v4.0", oldNum: 1 },
              { type: "del", content: "export function globalMount() {", oldNum: 2 },
              { type: "del", content: "  console.warn('globalMount is deprecated');", oldNum: 3 },
              { type: "del", content: "}", oldNum: 4 },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "p7",
    number: 7,
    title: "Optimize bundle size by tree-shaking lodash",
    body: "Replace full lodash imports with per-function imports to enable better tree-shaking.",
    status: "open",
    headBranch: "feature/tree-shake-lodash",
    baseBranch: "master",
    repoId: "r8",
    authorId: "u4",
    createdAt: "2024-01-02T03:00:00Z",
    updatedAt: "2024-01-16T08:00:00Z",
    comments: [],
    diff: [
      {
        path: "compiler/frontend/src/utils.ts",
        additions: 5,
        deletions: 2,
        hunks: [
          {
            oldStart: 1,
            newStart: 1,
            lines: [
              { type: "del", content: "import * as _ from 'lodash';", oldNum: 1 },
              { type: "add", content: "import debounce from 'lodash/debounce';", newNum: 1 },
              { type: "add", content: "import cloneDeep from 'lodash/cloneDeep';", newNum: 2 },
              { type: "context", content: "", oldNum: 2, newNum: 3 },
              { type: "context", content: "export function optimize() {", oldNum: 3, newNum: 4 },
              { type: "context", content: "  return cloneDeep({ optimized: true });", oldNum: 4, newNum: 5 },
              { type: "context", content: "}", oldNum: 5, newNum: 6 },
            ],
          },
        ],
      },
    ],
  },
];

export const mockCommits: MockCommit[] = [
  { sha: "a1b2c3d", message: "Initial commit: Project setup", author: "torvalds", authorAvatar: "https://avatars.githubusercontent.com/u/1024025?v=4", date: "2023-01-15T10:00:00Z", parents: [] },
  { sha: "e4f5g6h", message: "Add core functionality and basic routing", author: "octocat", authorAvatar: "https://avatars.githubusercontent.com/u/1?v=4", date: "2023-01-16T14:00:00Z", parents: ["a1b2c3d"] },
  { sha: "i7j8k9l", message: "Implement user authentication system", author: "gaearon", authorAvatar: "https://avatars.githubusercontent.com/u/810438?v=4", date: "2023-01-18T09:00:00Z", parents: ["e4f5g6h"] },
  { sha: "m0n1o2p", message: "Add responsive design for mobile", author: "sindresorhus", authorAvatar: "https://avatars.githubusercontent.com/u/170270?v=4", date: "2023-01-20T16:00:00Z", parents: ["i7j8k9l"] },
  { sha: "q3r4s5t", message: "Fix: Handle null values in form validation", author: "yyx990803", authorAvatar: "https://avatars.githubusercontent.com/u/499550?v=4", date: "2023-01-22T11:00:00Z", parents: ["m0n1o2p"] },
  { sha: "u6v7w8x", message: "Update dependencies to latest versions", author: "octocat", authorAvatar: "https://avatars.githubusercontent.com/u/1?v=4", date: "2023-01-25T08:00:00Z", parents: ["q3r4s5t"] },
  { sha: "y9z0a1b", message: "Add unit tests for utility functions", author: "torvalds", authorAvatar: "https://avatars.githubusercontent.com/u/1024025?v=4", date: "2023-01-28T13:00:00Z", parents: ["u6v7w8x"] },
  { sha: "c2d3e4f", message: "Refactor: Extract shared components", author: "gaearon", authorAvatar: "https://avatars.githubusercontent.com/u/810438?v=4", date: "2023-02-01T15:00:00Z", parents: ["y9z0a1b"] },
  { sha: "g5h6i7j", message: "Feature: Add dark mode support", author: "sindresorhus", authorAvatar: "https://avatars.githubusercontent.com/u/170270?v=4", date: "2023-02-05T10:00:00Z", parents: ["c2d3e4f"] },
  { sha: "k8l9m0n", message: "Performance: Optimize bundle size", author: "yyx990803", authorAvatar: "https://avatars.githubusercontent.com/u/499550?v=4", date: "2023-02-10T12:00:00Z", parents: ["g5h6i7j"] },
  { sha: "o1p2q3r", message: "Docs: Update API documentation", author: "octocat", authorAvatar: "https://avatars.githubusercontent.com/u/1?v=4", date: "2023-02-15T09:00:00Z", parents: ["k8l9m0n"] },
  { sha: "s4t5u6v", message: "Fix: Memory leak in event listeners", author: "torvalds", authorAvatar: "https://avatars.githubusercontent.com/u/1024025?v=4", date: "2023-02-20T14:00:00Z", parents: ["o1p2q3r"] },
];

export function getRepoFileTree(_owner: string, repo: string, path: string = ""): MockFile[] {
  const trees: Record<string, MockFile[]> = {
    "": [
      { name: "src", type: "dir", path: "src", size: 0, lastCommit: "Add core functionality and basic routing", lastUpdated: "2023-01-16T14:00:00Z" },
      { name: "tests", type: "dir", path: "tests", size: 0, lastCommit: "Add unit tests for utility functions", lastUpdated: "2023-01-28T13:00:00Z" },
      { name: "docs", type: "dir", path: "docs", size: 0, lastCommit: "Docs: Update API documentation", lastUpdated: "2023-02-15T09:00:00Z" },
      { name: "README.md", type: "file", path: "README.md", size: 3450, lastCommit: "Initial commit: Project setup", lastUpdated: "2023-01-15T10:00:00Z" },
      { name: "package.json", type: "file", path: "package.json", size: 1200, lastCommit: "Update dependencies to latest versions", lastUpdated: "2023-01-25T08:00:00Z" },
      { name: "tsconfig.json", type: "file", path: "tsconfig.json", size: 650, lastCommit: "Initial commit: Project setup", lastUpdated: "2023-01-15T10:00:00Z" },
      { name: ".gitignore", type: "file", path: ".gitignore", size: 320, lastCommit: "Initial commit: Project setup", lastUpdated: "2023-01-15T10:00:00Z" },
      { name: "LICENSE", type: "file", path: "LICENSE", size: 1100, lastCommit: "Initial commit: Project setup", lastUpdated: "2023-01-15T10:00:00Z" },
      { name: "CONTRIBUTING.md", type: "file", path: "CONTRIBUTING.md", size: 2400, lastCommit: "Docs: Update contribution guidelines", lastUpdated: "2024-01-18T11:00:00Z" },
    ],
    "src": [
      { name: "components", type: "dir", path: "src/components", size: 0, lastCommit: "Refactor: Extract shared components", lastUpdated: "2023-02-01T15:00:00Z" },
      { name: "lib", type: "dir", path: "src/lib", size: 0, lastCommit: "Add core functionality and basic routing", lastUpdated: "2023-01-16T14:00:00Z" },
      { name: "app", type: "dir", path: "src/app", size: 0, lastCommit: "Add core functionality and basic routing", lastUpdated: "2023-01-16T14:00:00Z" },
      { name: "index.ts", type: "file", path: "src/index.ts", size: 890, lastCommit: "Add core functionality and basic routing", lastUpdated: "2023-01-16T14:00:00Z" },
      { name: "types.ts", type: "file", path: "src/types.ts", size: 1200, lastCommit: "Implement user authentication system", lastUpdated: "2023-01-18T09:00:00Z" },
      { name: "utils.ts", type: "file", path: "src/utils.ts", size: 2100, lastCommit: "Performance: Optimize bundle size", lastUpdated: "2023-02-10T12:00:00Z" },
    ],
    "src/components": [
      { name: "Button.tsx", type: "file", path: "src/components/Button.tsx", size: 1450, lastCommit: "Refactor: Extract shared components", lastUpdated: "2023-02-01T15:00:00Z" },
      { name: "Card.tsx", type: "file", path: "src/components/Card.tsx", size: 980, lastCommit: "Refactor: Extract shared components", lastUpdated: "2023-02-01T15:00:00Z" },
      { name: "Input.tsx", type: "file", path: "src/components/Input.tsx", size: 1120, lastCommit: "Refactor: Extract shared components", lastUpdated: "2023-02-01T15:00:00Z" },
      { name: "Modal.tsx", type: "file", path: "src/components/Modal.tsx", size: 1560, lastCommit: "Refactor: Extract shared components", lastUpdated: "2023-02-01T15:00:00Z" },
    ],
    "src/lib": [
      { name: "api.ts", type: "file", path: "src/lib/api.ts", size: 2340, lastCommit: "Add core functionality and basic routing", lastUpdated: "2023-01-16T14:00:00Z" },
      { name: "auth.ts", type: "file", path: "src/lib/auth.ts", size: 1890, lastCommit: "Implement user authentication system", lastUpdated: "2023-01-18T09:00:00Z" },
      { name: "db.ts", type: "file", path: "src/lib/db.ts", size: 1450, lastCommit: "Add core functionality and basic routing", lastUpdated: "2023-01-16T14:00:00Z" },
    ],
    "src/app": [
      { name: "layout.tsx", type: "file", path: "src/app/layout.tsx", size: 890, lastCommit: "Add core functionality and basic routing", lastUpdated: "2023-01-16T14:00:00Z" },
      { name: "page.tsx", type: "file", path: "src/app/page.tsx", size: 1200, lastCommit: "Feature: Add dark mode support", lastUpdated: "2023-02-05T10:00:00Z" },
      { name: "globals.css", type: "file", path: "src/app/globals.css", size: 650, lastCommit: "Feature: Add dark mode support", lastUpdated: "2023-02-05T10:00:00Z" },
    ],
    "tests": [
      { name: "unit", type: "dir", path: "tests/unit", size: 0, lastCommit: "Add unit tests for utility functions", lastUpdated: "2023-01-28T13:00:00Z" },
      { name: "integration", type: "dir", path: "tests/integration", size: 0, lastCommit: "Add core functionality and basic routing", lastUpdated: "2023-01-16T14:00:00Z" },
      { name: "setup.ts", type: "file", path: "tests/setup.ts", size: 450, lastCommit: "Add unit tests for utility functions", lastUpdated: "2023-01-28T13:00:00Z" },
    ],
    "tests/unit": [
      { name: "utils.test.ts", type: "file", path: "tests/unit/utils.test.ts", size: 2340, lastCommit: "Add unit tests for utility functions", lastUpdated: "2023-01-28T13:00:00Z" },
      { name: "components.test.tsx", type: "file", path: "tests/unit/components.test.tsx", size: 1890, lastCommit: "Add unit tests for utility functions", lastUpdated: "2023-01-28T13:00:00Z" },
    ],
    "tests/integration": [
      { name: "api.test.ts", type: "file", path: "tests/integration/api.test.ts", size: 1560, lastCommit: "Add core functionality and basic routing", lastUpdated: "2023-01-16T14:00:00Z" },
    ],
    "docs": [
      { name: "README.md", type: "file", path: "docs/README.md", size: 8900, lastCommit: "Docs: Update API documentation", lastUpdated: "2023-02-15T09:00:00Z" },
      { name: "API.md", type: "file", path: "docs/API.md", size: 12300, lastCommit: "Docs: Update API documentation", lastUpdated: "2023-02-15T09:00:00Z" },
    ],
  };

  return trees[path] || [
    { name: "README.md", type: "file", path: `${path}/README.md`, size: 1200, lastCommit: "Initial commit", lastUpdated: "2023-01-15T10:00:00Z" },
  ];
}

export function getFileContent(_owner: string, repoName: string, path: string): string {
  const contents: Record<string, string> = {
    "README.md": `# ${ capitalize(repoName) }\n\nThis is an amazing open source project.\n\n## Features\n\n- Fast and lightweight\n- Type-safe with TypeScript\n- Comprehensive test coverage\n- Great documentation\n\n## Installation\n\n\`\`\`bash\nnpm install ${repoName}\n\`\`\`\n\n## Usage\n\n\`\`\`typescript\nimport { main } from '${repoName}';\n\nmain();\n\`\`\`\n\n## Contributing\n\nSee [CONTRIBUTING.md](./CONTRIBUTING.md) for details.\n\n## License\n\nMIT\n`,
    "package.json": `{\n  "name": "${repoName}",\n  "version": "1.0.0",\n  "description": "An amazing project",\n  "main": "dist/index.js",\n  "scripts": {\n    "build": "tsc",\n    "test": "jest",\n    "lint": "eslint src/"\n  },\n  "dependencies": {},\n  "devDependencies": {\n    "typescript": "^5.0.0",\n    "jest": "^29.0.0"\n  }\n}`,
    "tsconfig.json": `{\n  "compilerOptions": {\n    "target": "ES2022",\n    "module": "commonjs",\n    "strict": true,\n    "esModuleInterop": true,\n    "skipLibCheck": true,\n    "forceConsistentCasingInFileNames": true,\n    "outDir": "./dist"\n  },\n  "include": ["src/**/*"]\n}`,
    ".gitignore": `node_modules/\ndist/\n.env\n*.log\n.DS_Store\ncoverage/\n`,
    "LICENSE": `MIT License\n\nCopyright (c) 2024\n\nPermission is hereby granted...`,
    "src/index.ts": `export function greet(name: string): string {\n  return \`Hello, \${name}!\`;\n}\n\nexport async function main() {\n  console.log(greet("World"));\n}\n`,
    "src/types.ts": `export interface User {\n  id: string;\n  name: string;\n  email: string;\n}\n\nexport interface Config {\n  port: number;\n  debug: boolean;\n}\n`,
    "src/utils.ts": `export function debounce<T extends (...args: unknown[]) => unknown>(\n  fn: T,\n  delay: number\n): T {\n  let timer: ReturnType<typeof setTimeout>;\n  return ((...args: unknown[]) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  }) as T;\n}\n\nexport function capitalize(s: string): string {\n  return s.charAt(0).toUpperCase() + s.slice(1);\n}\n`,
    "src/lib/api.ts": `import axios from 'axios';\n\nconst api = axios.create({\n  baseURL: process.env.API_URL,\n});\n\nexport default api;\n`,
    "src/lib/auth.ts": `export function isAuthenticated(): boolean {\n  return !!localStorage.getItem('token');\n}\n\nexport function logout(): void {\n  localStorage.removeItem('token');\n}\n`,
    "src/components/Button.tsx": `import React from 'react';\n\ninterface ButtonProps {\n  children: React.ReactNode;\n  onClick?: () => void;\n  variant?: 'primary' | 'secondary';\n}\n\nexport function Button({ children, onClick, variant = 'primary' }: ButtonProps) {\n  return (\n    <button className={\`btn btn-\${variant}\`} onClick={onClick}>\n      {children}\n    </button>\n  );\n}\n`,
    "CONTRIBUTING.md": `# Contributing\n\nWe welcome all contributions!\n\n## Getting Started\n\n1. Fork the repository\n2. Clone your fork\n3. Create a new branch\n4. Make your changes\n5. Submit a PR\n`,
  };

  const content = contents[path];
  if (content) return content;
  
  // Generate generic content based on file extension
  if (path.endsWith('.ts') || path.endsWith('.tsx')) {
    return `// ${path}\nexport {};\n`;
  }
  if (path.endsWith('.css')) {
    return `/* ${path} */\nbody { margin: 0; }\n`;
  }
  if (path.endsWith('.md')) {
    return `# ${path}\n\nDocumentation content.\n`;
  }
  return `// ${path}\n`;
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function getUserByUsername(username: string): MockUser | undefined {
  return mockUsers.find((u) => u.username === username);
}

export function getRepoByOwnerAndName(owner: string, name: string): MockRepo | undefined {
  const user = mockUsers.find((u) => u.username === owner);
  if (!user) return undefined;
  return mockRepos.find((r) => r.ownerId === user.id && r.name === name);
}

export function getReposByOwner(owner: string): MockRepo[] {
  const user = mockUsers.find((u) => u.username === owner);
  if (!user) return [];
  return mockRepos.filter((r) => r.ownerId === user.id);
}

export function getIssuesByRepo(repoId: string): MockIssue[] {
  return mockIssues.filter((i) => i.repoId === repoId);
}

export function getPRsByRepo(repoId: string): MockPR[] {
  return mockPRs.filter((p) => p.repoId === repoId);
}

export function getCommitsForRepo(_repoId: string): MockCommit[] {
  return mockCommits;
}

export function getCommitsForBranch(_repoId: string, _branch: string): MockCommit[] {
  return mockCommits;
}

export function getPublicRepos(): MockRepo[] {
  return mockRepos.filter((r) => !r.isPrivate);
}
