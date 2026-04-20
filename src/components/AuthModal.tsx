"use client";

import { useEffect, useMemo, useState } from "react";

type AuthModalProps = {
  open: boolean;
  onClose: () => void;
};

type Mode = "login" | "signup";

type StoredUser = {
  email: string;
  firstName?: string;
  lastName?: string;
  provider: "manual" | "google";
};

function getGoogleClientId() {
  return process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";
}

function setStoredUser(user: StoredUser) {
  localStorage.setItem("thegrix_user", JSON.stringify(user));
}

function getStoredUser(): StoredUser | null {
  try {
    const raw = localStorage.getItem("thegrix_user");
    if (!raw) return null;
    return JSON.parse(raw) as StoredUser;
  } catch {
    return null;
  }
}

function clearStoredUser() {
  localStorage.removeItem("thegrix_user");
}

function loadGoogleScript() {
  if (document.getElementById("google-identity")) return;
  const s = document.createElement("script");
  s.id = "google-identity";
  s.src = "https://accounts.google.com/gsi/client";
  s.async = true;
  s.defer = true;
  document.head.appendChild(s);
}

export default function AuthModal({ open, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<Mode>("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<StoredUser | null>(null);

  const googleClientId = useMemo(() => getGoogleClientId(), []);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setUser(getStoredUser());
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, open]);

  useEffect(() => {
    if (!open) return;
    if (!googleClientId) return;
    loadGoogleScript();
  }, [googleClientId, open]);

  function manualSubmit() {
    setError(null);
    const e = email.trim().toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(e)) return setError("Enter a valid email.");
    if (password.length < 6) return setError("Password must be at least 6 characters.");
    if (mode === "signup") {
      if (firstName.trim().length < 2) return setError("Enter a valid first name.");
      if (lastName.trim().length < 1) return setError("Enter a valid last name.");
    }

    // Demo-only: store user locally. (We can connect to real auth later.)
    const next: StoredUser = {
      email: e,
      firstName: mode === "signup" ? firstName.trim() : undefined,
      lastName: mode === "signup" ? lastName.trim() : undefined,
      provider: "manual",
    };
    setStoredUser(next);
    setUser(next);
  }

  function googleSignIn() {
    setError(null);
    if (!googleClientId) {
      setError("Google sign-in is not configured. Add NEXT_PUBLIC_GOOGLE_CLIENT_ID.");
      return;
    }

    // Minimal Google sign-in: we’ll show One Tap / popup later.
    // For now, open the Google OAuth consent screen is not possible without backend redirect.
    setError("Google sign-in UI is ready. Next step: add the OAuth flow (we’ll do this when you share the client ID).");
  }

  function logout() {
    clearStoredUser();
    setUser(null);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close login modal"
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
      />

      <div className="relative mx-auto flex min-h-full w-full max-w-xl items-center justify-center p-4">
        <div className="w-full rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-zinc-200 dark:bg-zinc-950 dark:ring-white/10">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-zinc-950 dark:text-zinc-50">Account</p>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Login or create an account to save your activity.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-white/10"
            >
              Close
            </button>
          </div>

          <div className="mt-5 flex rounded-xl bg-zinc-50 p-1 ring-1 ring-zinc-200 dark:bg-white/5 dark:ring-white/10">
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={[
                "h-10 flex-1 rounded-lg text-sm font-semibold transition",
                mode === "signup"
                  ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-950 dark:text-zinc-50"
                  : "text-zinc-700 hover:bg-white/60 dark:text-zinc-200 dark:hover:bg-white/10",
              ].join(" ")}
            >
              Sign up
            </button>
            <button
              type="button"
              onClick={() => setMode("login")}
              className={[
                "h-10 flex-1 rounded-lg text-sm font-semibold transition",
                mode === "login"
                  ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-950 dark:text-zinc-50"
                  : "text-zinc-700 hover:bg-white/60 dark:text-zinc-200 dark:hover:bg-white/10",
              ].join(" ")}
            >
              Login
            </button>
          </div>

          {error ? (
            <div className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700 ring-1 ring-red-200 dark:bg-red-950/30 dark:text-red-200 dark:ring-red-900/40">
              {error}
            </div>
          ) : null}

          {user ? (
            <div className="mt-6 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-900 ring-1 ring-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-200 dark:ring-emerald-900/40">
              Signed in as <span className="font-semibold">{user.email}</span> ({user.provider})
              <button
                type="button"
                onClick={logout}
                className="mt-3 inline-flex h-10 w-full items-center justify-center rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-4">
              {mode === "signup" ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      First name
                    </label>
                    <input
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      className="mt-1 h-11 w-full rounded-xl bg-white px-3 text-sm text-zinc-900 ring-1 ring-zinc-200 outline-none focus:ring-2 focus:ring-zinc-900/20 dark:bg-zinc-950 dark:text-zinc-50 dark:ring-white/10 dark:focus:ring-white/15"
                      placeholder="First name"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                      Last name
                    </label>
                    <input
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      className="mt-1 h-11 w-full rounded-xl bg-white px-3 text-sm text-zinc-900 ring-1 ring-zinc-200 outline-none focus:ring-2 focus:ring-zinc-900/20 dark:bg-zinc-950 dark:text-zinc-50 dark:ring-white/10 dark:focus:ring-white/15"
                      placeholder="Last name"
                    />
                  </div>
                </div>
              ) : null}

              <div>
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Email</label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  inputMode="email"
                  className="mt-1 h-11 w-full rounded-xl bg-white px-3 text-sm text-zinc-900 ring-1 ring-zinc-200 outline-none focus:ring-2 focus:ring-zinc-900/20 dark:bg-zinc-950 dark:text-zinc-50 dark:ring-white/10 dark:focus:ring-white/15"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">Password</label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  className="mt-1 h-11 w-full rounded-xl bg-white px-3 text-sm text-zinc-900 ring-1 ring-zinc-200 outline-none focus:ring-2 focus:ring-zinc-900/20 dark:bg-zinc-950 dark:text-zinc-50 dark:ring-white/10 dark:focus:ring-white/15"
                  placeholder="••••••••"
                />
              </div>

              <button
                type="button"
                onClick={manualSubmit}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-zinc-950 px-4 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                {mode === "signup" ? "Create account" : "Login"}
              </button>

              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-zinc-200 dark:bg-white/10" />
                <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">OR</p>
                <div className="h-px flex-1 bg-zinc-200 dark:bg-white/10" />
              </div>

              <button
                type="button"
                onClick={googleSignIn}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-white px-4 text-sm font-semibold text-zinc-950 ring-1 ring-zinc-200 hover:bg-zinc-50 dark:bg-zinc-950 dark:text-zinc-50 dark:ring-white/10 dark:hover:bg-white/5"
              >
                Continue with Google
              </button>

              <p className="text-xs text-zinc-600 dark:text-zinc-400">
                Google sign-in needs <span className="font-semibold">NEXT_PUBLIC_GOOGLE_CLIENT_ID</span>.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

