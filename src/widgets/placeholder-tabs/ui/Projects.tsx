"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PROJECTS, type Project } from "@entities/project";

/** Languages, most used first. */
const LANGUAGES = [...PROJECTS.reduce((m, p) => (p.language ? m.set(p.language, (m.get(p.language) ?? 0) + 1) : m), new Map<string, number>())]
  .sort((a, b) => b[1] - a[1]);

function matches(p: Project, query: string) {
  const text = [p.name, p.description, p.language, ...(p.tags ?? [])].join(" ").toLowerCase();
  return query.toLowerCase().split(/\s+/).every((word) => text.includes(word));
}

function Row({ project: p }: { project: Project }) {
  return (
    <li className="project">
      <div className="project__tile" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {p.image ? <img src={p.image} alt="" loading="lazy" /> : p.name.slice(0, 2).toLowerCase()}
      </div>
      <div className="project__body">
        <h2 className="project__name">{p.name}</h2>
        <p className="project__meta">{[p.language, p.year].filter(Boolean).join(", ")}</p>
        {p.description && <p className="project__text">{p.description}</p>}
        {(p.site || p.repo) && (
          <p className="project__links">
            {p.site && <a href={p.site} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${p.name}`}>Visit site</a>}
            {p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`Source code of ${p.name}`}>Source</a>}
          </p>
        )}
      </div>
    </li>
  );
}

/** The Projects section: a fixed list from entities/project that can be searched and filtered. */
export default function Projects() {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("");
  const [liveOnly, setLiveOnly] = useState(false);

  const shown = useMemo(
    () => PROJECTS.filter((p) => (!language || p.language === language) && (!liveOnly || p.site) && matches(p, query.trim())),
    [query, language, liveOnly],
  );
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
          {LANGUAGES.map(([name, n]) => <option key={name} value={name}>{name} ({n})</option>)}
        </select>
        <label className="toolbar__check">
          <input type="checkbox" checked={liveOnly} onChange={(e) => setLiveOnly(e.target.checked)} />
          Has a live site
        </label>
        <p className="toolbar__count" aria-live="polite">{shown.length} of {PROJECTS.length}</p>
      </div>

      {shown.length > 0 ? (
        <ul className="projects">{shown.map((p) => <Row key={p.name} project={p} />)}</ul>
      ) : (
        <div className="empty">
          <p>No projects match that.</p>
          <button type="button" className="button" onClick={reset}>Clear filters</button>
        </div>
      )}
    </section>
  );
}
