"use client";

import { useState } from "react";
import EnquiryModal from "./EnquiryModal";
import AuthModal from "./AuthModal";

type EnquiryHeaderProps = {
  variant?: "overlay" | "static";
};

const NAV = [
  { href: "/the-grix", label: "Home" },
  { href: "/the-grix/map", label: "Map" },
  { href: "/the-grix/polls", label: "Polls" },
  { href: "/the-grix/marketplace", label: "Marketplace", soon: true },
] as const;

export default function EnquiryHeader({ variant = "overlay" }: EnquiryHeaderProps) {
  const [open, setOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  return (
    <>
      <header
        className={[
          variant === "overlay"
            ? "absolute left-0 right-0 top-0 z-10 px-4 pt-6 sm:px-6 lg:px-8"
            : "sticky top-0 z-20 border-b border-zinc-200/70 bg-white/80 px-4 py-4 backdrop-blur dark:border-white/10 dark:bg-black/60 sm:px-6 lg:px-8",
        ].join(" ")}
      >
        <div
          className={[
            "mx-auto flex w-full max-w-6xl items-center gap-4 rounded-2xl px-4 py-3 ring-1",
            variant === "overlay"
              ? "bg-black/65 backdrop-blur-lg shadow-lg shadow-black/30 ring-white/15"
              : "bg-white shadow-sm ring-zinc-200 dark:bg-zinc-950 dark:ring-white/10",
          ].join(" ")}
        >
          <a
            href="/the-grix"
            className={[
              "text-lg font-semibold tracking-wide",
              variant === "overlay"
                ? "text-white/95 hover:text-white"
                : "text-zinc-950 hover:text-zinc-900 dark:text-zinc-50 dark:hover:text-white",
            ].join(" ")}
            aria-label="THE GRIX - Home"
          >
            THE GRIX
          </a>

          <nav className="hidden flex-1 items-center justify-center gap-6 md:flex" aria-label="Product navigation">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={[
                  "text-sm font-semibold transition",
                  variant === "overlay"
                    ? "text-white/85 hover:text-white"
                    : "text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white",
                ].join(" ")}
              >
                {item.label}
                {"soon" in item && item.soon ? (
                  <span
                    className={[
                      "ml-2 rounded-full px-2 py-0.5 text-[10px] font-semibold align-middle ring-1",
                      variant === "overlay"
                        ? "bg-white/10 text-white ring-white/20"
                        : "bg-zinc-50 text-zinc-700 ring-zinc-200 dark:bg-white/5 dark:text-zinc-200 dark:ring-white/10",
                    ].join(" ")}
                  >
                    Soon
                  </span>
                ) : null}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setAuthOpen(true)}
            className={[
              "inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-semibold shadow-sm ring-1 transition",
              variant === "overlay"
                ? "bg-white/10 text-white ring-white/20 hover:bg-white/15"
                : "bg-zinc-50 text-zinc-900 ring-zinc-200 hover:bg-zinc-100 dark:bg-white/5 dark:text-zinc-50 dark:ring-white/10 dark:hover:bg-white/10",
            ].join(" ")}
          >
            Login / Sign up
          </button>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className={[
              "inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-semibold shadow-sm ring-1 transition",
              variant === "overlay"
                ? "bg-white text-zinc-950 ring-black/5 hover:bg-zinc-100"
                : "bg-zinc-950 text-white ring-zinc-950 hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:ring-white dark:hover:bg-zinc-200",
            ].join(" ")}
          >
            Enquire now
          </button>
        </div>

        <nav className="mx-auto mt-3 flex w-full max-w-6xl gap-2 overflow-x-auto px-1 pb-1 md:hidden" aria-label="Product navigation">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 rounded-full bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-700 ring-1 ring-zinc-200 hover:bg-zinc-100 dark:bg-white/5 dark:text-zinc-200 dark:ring-white/10 dark:hover:bg-white/10"
            >
              {item.label}
              {"soon" in item && item.soon ? <span className="ml-1 text-[10px]">(Soon)</span> : null}
            </a>
          ))}
        </nav>
      </header>

      <EnquiryModal open={open} onClose={() => setOpen(false)} />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}

