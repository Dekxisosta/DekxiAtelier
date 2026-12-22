"use client";

import { useEffect, useMemo, useState } from "react";
import { Pin, Search } from "lucide-react";
import { PROJECTS, type Project } from "@entities/project";

import type { PinnedRepo } from "@shared/api/github-pinned";

type Pinned = Project & { repo: string; images: string[]; icon: string | null };

const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");
const toPinned = (r: PinnedRepo): Pinned => ({
  name: r.name,
  description: r.description,
  language: r.language ?? undefined,
  year: r.year,
  site: r.homepage ?? undefined,
  repo: r.url,
  tags: r.topics,
  images: r.images,
  icon: r.icon,
});

/** Languages, most used first. */
function countLanguages(projects: Project[]) {
  const counts = new Map<string, number>();
  for (const { language } of projects) if (language) counts.set(language, (counts.get(language) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]);
}

function matches(p: Project, query: string) {
  const text = [p.name, p.description, p.language, ...(p.tags ?? [])].join(" ").toLowerCase();
  return query.toLowerCase().split(/\s+/).every((word) => text.includes(word));
}

function Links({ project: p }: { project: Project }) {
  if (!p.site && !p.repo) return null;
  return (
    <p className="project__links">
      {p.site && <a href={p.site} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.name}`}>Visit site</a>}
      {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`Source code of ${p.name}`}>Source</a>}
    </p>
  );
}

/** A pinned repository: large cover, with thumbnails when the repository has more images. */
function PinnedCard({ project: p }: { project: Pinned }) {
  const [current, setCurrent] = useState(0);
  const cover = p.images[current];
  return (
    <li className="pinned">
      <div className="pinned__cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {cover ? <img src={cover} alt={`${p.name}, image ${current + 1} of ${p.images.length}`} /> : p.icon ? <img className="pinned__icon" src={p.icon} alt="" /> : p.name.slice(0, 2).toLowerCase()}
      </div>
      {p.images.length > 1 && (
        <ul className="pinned__thumbs">
          {p.images.map((src, i) => (
            <li key={src}>
              <button type="button" aria-label={`Show image ${i + 1} of ${p.name}`} aria-pressed={i === current} onClick={() => setCurrent(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="pinned__body">
        <h3 className="project__name">{p.name}</h3>
        <p className="project__meta">{[p.language, p.year].filter(Boolean).join(", ")}</p>
        {p.description && <p className="project__text">{p.description}</p>}
        <Links project={p} />
      </div>
    </li>
  );
}

function Row({ project: p }: { project: Project }) {
  return (
    <li className="project">
      <div className="project__tile" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {p.image ? <img src={p.image} alt="" loading="lazy" /> : p.name.slice(0, 2).toLowerCase()}
      </div>
      <div className="project__body">
        <h3 className="project__name">{p.name}</h3>
        <p className="project__meta">{[p.language, p.year].filter(Boolean).join(", ")}</p>
        {p.description && <p className="project__text">{p.description}</p>}
        <Links project={p} />
      </div>
    </li>
  );
}

/** The Projects section: repositories pinned on GitHub, then the fixed list from entities/project. */
export default function Projects() {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const [liveOnly, setLiveOnly] = useState(false);
  // null while loading; stays empty when GitHub can't be reached, leaving just the fixed list
  const [pinned, setPinned] = useState<Pinned[] | null>(null);

  useEffect(() => {
    const abort = new AbortController();
    fetch("/api/github/pinned", { signal: abort.signal })
      .then((res) => (res.ok ? res.json() : []))
      .then((repos: PinnedRepo[]) => setPinned(repos.map(toPinned)))
      .catch(() => { if (!abort.signal.aborted) setPinned([]); });
    return () => abort.abort();
  }, []);

  const rest = useMemo(() => {
    const names = new Set(pinned?.map((p) => slug(p.name)));
    const urls = new Set(pinned?.map((p) => p.repo));
    return PROJECTS.filter((p) => !names.has(slug(p.name)) && !(p.repo && urls.has(p.repo)));
  }, [pinned]);
  const all = useMemo(() => [...(pinned ?? []), ...rest], [pinned, rest]);
  const languages = useMemo(() => countLanguages(all), [all]);

  const keep = (p: Project) => (!language || p.language === language) && (!liveOnly || Boolean(p.site)) && matches(p, query.trim());
  const shownPinned = (pinned ?? []).filter(keep);
  const shownRest = rest.filter(keep);
  const total = shownPinned.length + shownRest.length;
  const reset = () => { setQuery(""); setLanguage(""); setLiveOnly(false); };

  return (
    <section>
      <div className="toolbar">
        <label className="toolbar__search">
          <Search size={20} aria-hidden="true" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects" aria-label="Search projects" />
        </label>
        <select value={language} onChange={(e) => setLanguage(e.target.value)} aria-label="Language">
          <option value="">All languages</option>
          {languages.map(([name, n]) => <option key={name} value={name}>{name} ({n})</option>)}
        </select>
        <label className="toolbar__check">
          <input type="checkbox" checked={liveOnly} onChange={(e) => setLiveOnly(e.target.checked)} />
          Has a live site
        </label>
        <p className="toolbar__count" aria-live="polite">{total} of {all.length}</p>
      </div>

      {(pinned === null || shownPinned.length > 0) && (
        <>
          <h2 className="projects__heading"><Pin size={22} aria-hidden="true" /> Pinned</h2>
          <ul className="pinned-list" aria-busy={pinned === null}>
            {pinned === null
              ? Array.from({ length: 6 }, (_, i) => <li className="pinned pinned--loading" key={i} aria-hidden="true" />)
              : shownPinned.map((p) => <PinnedCard key={p.name} project={p} />)}
          </ul>
        </>
      )}
      {shownRest.length > 0 && (
        <>
          {(pinned === null || shownPinned.length > 0) && <h2 className="projects__heading">Everything else</h2>}
          <ul className="projects">{shownRest.map((p) => <Row key={p.name} project={p} />)}</ul>
        </>
      )}
      {pinned !== null && total === 0 && (
        <div className="empty">
          <p>No projects match that.</p>
          <button type="button" className="button" onClick={reset}>Clear filters</button>
        </div>
      )}
    </section>
  );
}
