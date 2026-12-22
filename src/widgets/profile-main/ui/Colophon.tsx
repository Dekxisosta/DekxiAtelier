"use client";

import { ArrowUp } from "lucide-react";
import { PROFILE_LINKS } from "@entities/profile";
import Keychain from "./Keychain";
import { Burst } from "./Doodles";

/** Back page: where to find me as a rail of keychains, a way back up, and a fair warning. */
export default function Colophon() {
  function backToTop() {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  }

  return (
    <footer className="colophon">
      <div className="colophon__main">
        <h2 className="colophon__title">come say hi! <span lang="ja">またね</span></h2>
        <ul className="keychains" aria-label="Find me on">
          {PROFILE_LINKS.map((link) => {
            const isMail = link.href.startsWith("mailto:");
            return (
              <li key={link.label}>
                <a className="keychains__link" href={link.href} {...(isMail ? {} : { target: "_blank", rel: "noopener noreferrer" })}>
                  <Keychain label={link.label} icon={link.icon} />
                  <span className="keychains__label">{link.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <button type="button" className="colophon__top" onClick={backToTop}>
        <span className="colophon__bubble">back to the top? <ArrowUp size={18} strokeWidth={3} aria-hidden="true" /></span>
        <Burst className="colophon__burst" />
        <img src="/assets/collage/chibi.webp" width={737} height={715} alt="" loading="lazy" />
      </button>

      <p className="colophon__copy">
        <span>© {new Date().getFullYear()} Dekxi.</span>
        <span>dis bish is busy af. if he ignores you, he&apos;s ignoring 30+ others too</span>
      </p>
    </footer>
  );
}
