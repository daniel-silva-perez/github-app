"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Github, Eye, EyeOff, Lock, User } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await login(username, password);
      router.push("/");
    } catch {
      setError("Invalid username or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-github-bg flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <Github className="w-12 h-12 text-github-text mx-auto mb-4" />
          <h1 className="text-2xl font-semibold text-github-text">Sign in to GitHub</h1>
          <p className="text-github-muted text-sm mt-1">Clone</p>
        </div>

        {/* Form */}
        <div className="github-card p-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-3 bg-github-danger/10 border border-github-danger/30 rounded-md text-sm text-github-danger">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-github-text mb-1">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-github-muted" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="github-input pl-9"
                  placeholder="octocat"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-github-text mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-github-muted" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="github-input pl-9 pr-9"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-github-muted hover:text-github-text"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full github-btn github-btn-primary py-2 justify-center font-medium"
            >
              {isLoading ? "Signing in..." : "Sign in"}
            </button>
          </form>
        </div>

        {/* Links */}
        <div className="mt-4 github-card p-4 text-center">
          <p className="text-sm text-github-muted">
            New here?{" "}
            <Link href="/register" className="text-github-accent hover:underline">
              Create an account
            </Link>
          </p>
        </div>

        {/* Demo credentials hint */}
        <div className="mt-4 text-center">
          <p className="text-xs text-github-muted">
            Try any mock username: <span className="font-mono">octocat</span>,{" "}
            <span className="font-mono">torvalds</span>,{" "}
            <span className="font-mono">gaearon</span>
          </p>
          <p className="text-xs text-github-muted mt-1">Any password will work</p>
        </div>
      </div>
    </div>
  );
}
