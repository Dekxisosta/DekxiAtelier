"use client";

import { useEffect, useState } from "react";
import type { GithubContributionData } from "@shared/api/github";

let request: Promise<GithubContributionData> | null = null;

function load(): Promise<GithubContributionData> {
  request ??= fetch("/api/github")
    .then((res) => (res.ok ? (res.json() as Promise<GithubContributionData>) : Promise.reject(new Error("contributions unavailable"))))
    .catch((e) => {
      request = null; // let the next visit try again
      throw e;
    });
  return request;
}

/** The last year of GitHub contributions; null while loading, "error" when GitHub can't be reached. */
export function useGithubContributions(): GithubContributionData | null | "error" {
  const [data, setData] = useState<GithubContributionData | null | "error">(null);
  useEffect(() => {
    let cancelled = false;
    load()
      .then((d) => { if (!cancelled) setData(d); })
      .catch(() => { if (!cancelled) setData("error"); });
    return () => { cancelled = true; };
  }, []);
  return data;
}
