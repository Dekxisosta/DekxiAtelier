"use client";

import type { MouseEvent } from "react";
import type { Tab } from "@shared/config/tabs";
import { SECTIONS } from "@shared/config/sections";
import AccountButtons from "./AccountButtons";

type MastheadProps = {
  /** Highlights the section being read. */
  activeTab?: Tab | null;
  /** Client-side navigation; without it the links load the page normally. */
  onNavigate?: (tab: Tab | null) => void;
};

/** The printed strip along the top of the poster: a black name plate, then the section index. */
export default function Masthead({ activeTab = null, onNavigate }: MastheadProps) {
  const go = (tab: Tab | null) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(tab);
  };

  return (
    <header className="masthead">
      <a className="masthead__plate" href="/" onClick={go(null)} aria-label="Dekxi Atelier, home">
        <span className="masthead__name">
          <span suppressHydrationWarning>{new Date().getFullYear()}—</span>
          <br />
          Dekxi Atelier
        </span>
        <span className="masthead__mark" aria-hidden="true">©</span>
      </a>

      <nav className="masthead__nav" aria-label="Sections">
        {SECTIONS.map(({ tab, label }) => (
          <a
            key={tab}
            href={`/?tab=${tab}`}
            onClick={go(tab)}
            aria-current={activeTab === tab ? "page" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="masthead__account">
        <AccountButtons onTabChange={(tab) => onNavigate ? onNavigate(tab) : window.location.assign(`/?tab=${tab}`)} />
      </div>
      <span className="swatches" aria-hidden="true" />
    </header>
  );
}
