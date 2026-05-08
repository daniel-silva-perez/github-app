const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4001";

export interface ApiUser {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  bio?: string;
  createdAt?: string;
}

export interface ApiRepo {
  id: string;
  name: string;
  description: string | null;
  isPrivate: boolean;
  ownerId: string;
  defaultBranch: string;
  language: string | null;
  stars: number;
  forks: number;
  createdAt: string;
  updatedAt: string;
  owner?: ApiUser;
}

export interface ApiIssue {
  id: string;
  number: number;
  title: string;
  body: string | null;
  status: "open" | "closed";
  labels: string[];
  repoId: string;
  authorId: string;
  createdAt: string;
  updatedAt: string;
  author?: ApiUser;
  comments?: ApiComment[];
}

export interface ApiComment {
  id: string;
  body: string;
  authorId: string;
  createdAt: string;
  author?: ApiUser;
}

export interface ApiPR {
  id: string;
  number: number;
  title: string;
  body: string | null;
  status: "open" | "merged" | "closed";
  headBranch: string;
  baseBranch: string;
  repoId: string;
  authorId: string;
  createdAt: string;
  updatedAt: string;
  author?: ApiUser;
  comments?: ApiComment[];
}

export interface ApiCommit {
  sha: string;
  message: string;
  author: string;
  authorAvatar?: string;
  date: string;
  parents: string[];
}

export interface ApiFile {
  name: string;
  type: "file" | "dir";
  path: string;
  size?: number;
  lastCommit?: string;
  lastUpdated?: string;
}

export interface AuthResponse {
  user: ApiUser;
  token: string;
}

class ApiClient {
  private token: string | null = null;

  constructor() {
    if (typeof window !== "undefined") {
      this.token = localStorage.getItem("github_token");
    }
  }

  setToken(token: string) {
    this.token = token;
    if (typeof window !== "undefined") {
      localStorage.setItem("github_token", token);
    }
  }

  clearToken() {
    this.token = null;
    if (typeof window !== "undefined") {
      localStorage.removeItem("github_token");
    }
  }

  private async fetch(path: string, options: RequestInit = {}): Promise<unknown> {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...((options.headers as Record<string, string>) || {}),
    };

    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`;
    }

    try {
      const response = await fetch(`${API_BASE}/api${path}`, {
        ...options,
        headers,
      });

      if (!response.ok) {
        if (response.status === 401) {
          this.clearToken();
          if (typeof window !== "undefined") {
            window.location.href = "/login";
          }
        }
        const error = await response.json().catch(() => ({}));
        throw new Error(error.message || `API error: ${response.status}`);
      }

      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        return response.json();
      }
      return response.text();
    } catch (err) {
      console.warn("API call failed, returning mock data fallback", err);
      throw err;
    }
  }

  async register(username: string, email: string, password: string): Promise<AuthResponse> {
    return this.fetch("/auth/register", {
      method: "POST",
      body: JSON.stringify({ username, email, password }),
    }) as Promise<AuthResponse>;
  }

  async login(username: string, password: string): Promise<AuthResponse> {
    return this.fetch("/auth/login", {
      method: "POST",
      body: JSON.stringify({ username, password }),
    }) as Promise<AuthResponse>;
  }

  async me(): Promise<ApiUser> {
    return this.fetch("/auth/me") as Promise<ApiUser>;
  }

  async getRepos(): Promise<ApiRepo[]> {
    return this.fetch("/repos") as Promise<ApiRepo[]>;
  }

  async createRepo(name: string, description: string, isPrivate: boolean): Promise<ApiRepo> {
    return this.fetch("/repos", {
      method: "POST",
      body: JSON.stringify({ name, description, isPrivate }),
    }) as Promise<ApiRepo>;
  }

  async getRepo(owner: string, name: string): Promise<ApiRepo> {
    return this.fetch(`/repos/${owner}/${name}`) as Promise<ApiRepo>;
  }

  async getTree(owner: string, repo: string, ref?: string, path?: string): Promise<ApiFile[]> {
    const params = new URLSearchParams();
    if (ref) params.append("ref", ref);
    if (path) params.append("path", path);
    const query = params.toString() ? `?${params.toString()}` : "";
    return this.fetch(`/repos/${owner}/${repo}/tree${query}`) as Promise<ApiFile[]>;
  }

  async getBlob(owner: string, repo: string, ref: string, path: string): Promise<{ content: string; size: number }> {
    return this.fetch(`/repos/${owner}/${repo}/blob/${ref}/${path}`) as Promise<{ content: string; size: number }>;
  }

  async getCommits(owner: string, repo: string, branch?: string): Promise<ApiCommit[]> {
    const query = branch ? `?branch=${branch}` : "";
    return this.fetch(`/repos/${owner}/${repo}/commits${query}`) as Promise<ApiCommit[]>;
  }

  async getCommit(owner: string, repo: string, sha: string): Promise<{ commit: ApiCommit; files: ApiFile[]; diff: string }> {
    return this.fetch(`/repos/${owner}/${repo}/commit/${sha}`) as Promise<{ commit: ApiCommit; files: ApiFile[]; diff: string }>;
  }

  async getIssues(owner: string, repo: string, status?: string): Promise<ApiIssue[]> {
    const query = status ? `?status=${status}` : "";
    return this.fetch(`/repos/${owner}/${repo}/issues${query}`) as Promise<ApiIssue[]>;
  }

  async getIssue(id: string): Promise<ApiIssue> {
    return this.fetch(`/issues/${id}`) as Promise<ApiIssue>;
  }

  async createIssue(repoId: string, title: string, body: string, labels: string[]): Promise<ApiIssue> {
    return this.fetch(`/repos/${repoId}/issues`, {
      method: "POST",
      body: JSON.stringify({ title, body, labels }),
    }) as Promise<ApiIssue>;
  }

  async updateIssue(id: string, status: "open" | "closed"): Promise<ApiIssue> {
    return this.fetch(`/issues/${id}`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    }) as Promise<ApiIssue>;
  }

  async addIssueComment(issueId: string, body: string): Promise<ApiComment> {
    return this.fetch(`/issues/${issueId}/comments`, {
      method: "POST",
      body: JSON.stringify({ body }),
    }) as Promise<ApiComment>;
  }

  async getPRs(owner: string, repo: string, status?: string): Promise<ApiPR[]> {
    const query = status ? `?status=${status}` : "";
    return this.fetch(`/repos/${owner}/${repo}/pulls${query}`) as Promise<ApiPR[]>;
  }

  async getPR(id: string): Promise<ApiPR> {
    return this.fetch(`/pulls/${id}`) as Promise<ApiPR>;
  }

  async createPR(repoId: string, title: string, body: string, headBranch: string, baseBranch: string): Promise<ApiPR> {
    return this.fetch(`/repos/${repoId}/pulls`, {
      method: "POST",
      body: JSON.stringify({ title, body, headBranch, baseBranch }),
    }) as Promise<ApiPR>;
  }

  async mergePR(id: string): Promise<ApiPR> {
    return this.fetch(`/pulls/${id}/merge`, {
      method: "POST",
    }) as Promise<ApiPR>;
  }

  async addPRComment(prId: string, body: string): Promise<ApiComment> {
    return this.fetch(`/pulls/${prId}/comments`, {
      method: "POST",
      body: JSON.stringify({ body }),
    }) as Promise<ApiComment>;
  }

  async getUser(username: string): Promise<ApiUser & { repos?: ApiRepo[] }> {
    return this.fetch(`/users/${username}`) as Promise<ApiUser & { repos?: ApiRepo[] }>;
  }

  async starRepo(repoId: string, star: boolean): Promise<void> {
    await this.fetch(`/repos/${repoId}/star`, {
      method: star ? "POST" : "DELETE",
    });
  }

  async exploreRepos(): Promise<ApiRepo[]> {
    return this.fetch("/repos/explore") as Promise<ApiRepo[]>;
  }
}

export const api = new ApiClient();

export function getLanguageColor(language: string): string {
  const colors: Record<string, string> = {
    TypeScript: "#3178c6",
    JavaScript: "#f1e05a",
    Python: "#3572A5",
    Java: "#b07219",
    Go: "#00ADD8",
    Rust: "#dea584",
    "C++": "#f34b7d",
    C: "#555555",
    Ruby: "#701516",
    PHP: "#4F5D95",
    Swift: "#ffac45",
    Kotlin: "#A97BFF",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Markdown: "#083fa1",
    Shell: "#89e051",
    Vue: "#41b883",
  };
  return colors[language] || "#8b949e";
}
