"use client";

import { useEffect, useState } from "react";
import type { GithubStats } from "@shared/api/github";

/** One request per page load, shared by the lobby and every screen header. */
let request: Promise<GithubStats> | null = null;

function loadStats(): Promise<GithubStats> {
  request ??= fetch("/api/github/stats")
    .then((res) => (res.ok ? (res.json() as Promise<GithubStats>) : Promise.reject(new Error("stats unavailable"))))
    .catch((e) => {
      request = null; // let the next mount try again
      throw e;
    });
  return request;
}

/** GitHub totals, or null while loading / when GitHub is unavailable. */
export function useGithubStats(): GithubStats | null {
  const [stats, setStats] = useState<GithubStats | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadStats()
      .then((d) => { if (!cancelled) setStats(d); })
      .catch(() => { /* the plates keep their placeholders */ });
    return () => { cancelled = true; };
  }, []);

  return stats;
}
