"use client";

import type { ReactNode } from "react";
import type { Tab } from "@shared/config/tabs";
import { SECTIONS } from "@shared/config/sections";
import Colophon from "./Colophon";
import { Burst } from "./Doodles";
import Masthead from "./Masthead";

type SectionShellProps = {
  title: string;
  activeTab: Tab;
  onNavigate: (tab: Tab | null) => void;
  children: ReactNode;
};

/** A section page: masthead, a poster-style title, then the section's own content. */
export default function SectionShell({ title, activeTab, onNavigate, children }: SectionShellProps) {
  const section = SECTIONS.find((s) => s.tab === activeTab);

  return (
    <div className="issue">
      <Masthead activeTab={activeTab} onNavigate={onNavigate} />

      <header className="opener">
        <a className="opener__back" href="/" onClick={(e) => { e.preventDefault(); onNavigate(null); }}>
          ← Back to cover
        </a>
        <h1 className="opener__title">
          {section?.label ?? title}
          {section && <span className="opener__jp" lang="ja">{section.jp}</span>}
        </h1>
        {section && <p className="opener__dek">{section.dek}</p>}
        {section && (
          <span className="opener__sticker" aria-hidden="true">
            <Burst className="poster__burst" spikes={11} inner={66} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/collage/chibi.webp" width={737} height={715} alt="" />
          </span>
        )}
      </header>

      <main className="tab-panel" key={activeTab}>{children}</main>

      <Colophon />
    </div>
  );
}
