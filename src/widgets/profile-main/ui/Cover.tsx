"use client";

import type { ReactNode } from "react";
import type { Tab } from "@shared/config/tabs";
import { SECTIONS } from "@shared/config/sections";
import type { Friend } from "@entities/friend";
import AboutMe from "./AboutMe";
import ClockWidget from "./ClockWidget";
import Colophon from "./Colophon";
import CompanionRoster from "./CompanionRoster";
import ContactSwap from "./ContactSwap";
import { Burst, MarkerArrow, Pop, Squiggle, StarStamp } from "./Doodles";
import Favorites from "./Favorites";
import DiscordAnnouncement from "./DiscordAnnouncement";
import GameAnnouncement from "./GameAnnouncement";
import ShopAnnouncement from "./ShopAnnouncement";
import GithubActivity from "./GithubActivity";
import InterestsSection from "./InterestsSection";
import Masthead from "./Masthead";
import QuickLinks from "./QuickLinks";
import SpotifyWidget from "./SpotifyWidget";
import StackLedger from "./StackLedger";
import SteamWidget from "./SteamWidget";

type CoverProps = {
  friends: Friend[];
  onNavigate: (tab: Tab | null) => void;
};

/** Picture on each section's card; Projects has none and is set in type instead. */
const CARD_ART: Partial<Record<Tab, string>> = {
  commissions: "/assets/collage/commissions.webp",
  gallery: "/assets/collage/gallery.webp",
};

/** One panel of the lower page: a black title tag, then its content. */
function Column({ title, jp, size, children }: { title: string; jp?: string; size?: "wide" | "full"; children: ReactNode }) {
  return (
    <article className={"column" + (size ? ` column--${size}` : "")}>
      <header className="column__head">
        <h3 className="column__title">{title}</h3>
        {jp && <span className="column__jp" lang="ja">{jp}</span>}
      </header>
      <div className="column__body">{children}</div>
    </article>
  );
}

/* eslint-disable @next/next/no-img-element */

/** The home page: a collage poster, then a sheet of panels. */
export default function Cover({ friends, onNavigate }: CoverProps) {
  return (
    <div className="issue">
      <Masthead onNavigate={onNavigate} />

      <main>
        <section className="poster" aria-label="Cover">
          <div className="poster__head">
            <p className="poster__meta"><span>[ Illustration ]</span><span>[ Games &amp; websites ]</span></p>
            <h1 className="poster__title">
              <span className="poster__line">a coder by contract<i>,</i></span>{" "}
              <span className="poster__line poster__line--pink">an artist by ego<StarStamp className="poster__stamp" /></span>
            </h1>
            <p className="poster__tag">Dekxi —</p>
            <MarkerArrow className="poster__arrow" />
            <p className="poster__jp" lang="ja">「 デクシのアトリエ 」</p>
          </div>

          <div className="poster__stage">
            <span className="poster__script" aria-hidden="true">Dekxi</span>
            <span className="poster__halftone" aria-hidden="true" />

            <div className="poster__figure" aria-hidden="true">
              <img className="poster__girl" src="/assets/collage/figure.webp" width={1036} height={1283} alt="" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="poster__qr" src="/assets/collage/qr.svg" width={31} height={31} alt="QR code" />
              <span className="poster__sticker">
                <Burst className="poster__burst" />
                <img src="/assets/collage/doodle.webp" width={781} height={817} alt="" />
                <b>nya<br />hallo~</b>
              </span>
              <Squiggle className="poster__squiggle" />
            </div>

            <nav className="cards" aria-label="Contents">
              {SECTIONS.map(({ tab, label, dek }) => (
                <a
                  key={tab}
                  className={`card card--${tab}`}
                  href={`/?tab=${tab}`}
                  onClick={(e) => { e.preventDefault(); onNavigate(tab); }}
                >
                  <span className="card__art" aria-hidden="true">
                    {CARD_ART[tab] ? <img src={CARD_ART[tab]} width={720} height={480} alt="" /> : "</>"}
                  </span>
                  <span className="card__label">{label}</span>
                  <span className="card__dek">{dek}</span>
                </a>
              ))}
            </nav>
          </div>

          <div className="poster__foot">
            <div className="poster__intro">
              <p className="poster__motto" lang="ja" aria-hidden="true">絵と、コードと、少しの眠気。</p>
              <p className="poster__dek">
                Nyahallo, dear reader. I&apos;m Dekxi: I draw, I build games and websites, and I currently owe
                most of my sleep to Roblox Studio. This is where the work lives.
              </p>
            </div>
            <div className="poster__chibi" aria-hidden="true">
              <Burst className="poster__burst" spikes={11} inner={66} />
              <Pop className="poster__pop" />
              <img src="/assets/collage/chibi.webp" width={737} height={715} alt="" />
            </div>
          </div>
        </section>

        <ShopAnnouncement />

        <GameAnnouncement />

        <DiscordAnnouncement />

        <GithubActivity />

        <section className="columns" aria-labelledby="columns-title">
          <h2 className="section-rule" id="columns-title">About me <span lang="ja">自己紹介</span></h2>
          <div className="columns__grid">
            <Column title="Contact" jp="連絡">
              <ContactSwap />
              <ClockWidget />
            </Column>
            <Column title="Before you follow" jp="注意"><AboutMe /></Column>
            <Column title="Now playing" jp="音楽"><SpotifyWidget /></Column>
            <Column title="Titles" jp="称号" size="full"><InterestsSection /></Column>
            <Column title="Arsenal" jp="道具" size="full"><StackLedger /></Column>
            <Column title="Favorites" jp="好き" size="wide"><Favorites /></Column>
            <Column title="On Steam" jp="遊び"><SteamWidget /></Column>
            {friends.length > 0 && (
              <Column title="Companions" jp="仲間" size="full"><CompanionRoster friends={friends} /></Column>
            )}
            <Column title="Bookmarks" jp="栞" size="full"><QuickLinks /></Column>
          </div>
        </section>
      </main>

      <Colophon />
    </div>
  );
}
