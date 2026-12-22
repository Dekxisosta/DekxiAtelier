"use client";

import { GITHUB_USERNAME } from "@shared/api/github";
import type { ContributionDay } from "@shared/api/github";
import { useGithubContributions } from "./useGithubContributions";
import { useGithubStats } from "./useGithubStats";

const FIGURES = [
  { key: "repos", label: "Repositories" },
  { key: "commits", label: "Commits, all time" },
  { key: "pullRequests", label: "Pull requests" },
  { key: "followers", label: "Followers" },
] as const;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** 0 for no contributions, then 1-4 by quarters of the busiest day. */
function level(count: number, max: number) {
  if (count === 0 || max === 0) return 0;
  return Math.min(4, Math.ceil((count / max) * 4));
}

function ContributionGraph({ weeks, total }: { weeks: ContributionDay[][]; total: number }) {
  const max = Math.max(...weeks.flat().map((d) => d.count));
  // a month label sits over the first week that starts in that month
  const labels = weeks.map((week, i) => {
    const month = new Date(week[0].date).getUTCMonth();
    const prev = i > 0 ? new Date(weeks[i - 1][0].date).getUTCMonth() : -1;
    return month !== prev && i < weeks.length - 2 ? MONTHS[month] : "";
  });

  return (
    <figure className="contrib">
      <div className="contrib__scroll">
        <div className="contrib__months" aria-hidden="true" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
          {labels.map((m, i) => <span key={i}>{m}</span>)}
        </div>
        <div
          className="contrib__grid"
          role="img"
          aria-label={`${total.toLocaleString("en-US")} contributions on GitHub in the last year`}
          style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
        >
          {weeks.map((week, w) =>
            week.map((day) => (
              <span
                key={day.date}
                className="contrib__day"
                data-level={level(day.count, max)}
                // the first week may start mid-week: place each day on its weekday row
                style={{ gridColumn: w + 1, gridRow: new Date(day.date).getUTCDay() + 1 }}
                title={`${day.count} on ${day.date}`}
              />
            )),
          )}
        </div>
      </div>
      <figcaption className="contrib__caption">
        <span>
          <strong>{total.toLocaleString("en-US")}</strong> contributions in the last year
        </span>
        <span className="contrib__legend" aria-hidden="true">
          Less {[0, 1, 2, 3, 4].map((l) => <i key={l} className="contrib__day" data-level={l} />)} More
        </span>
      </figcaption>
    </figure>
  );
}

/** "On GitHub": totals set as large figures, then the contribution calendar. Hidden while GitHub can't be reached. */
export default function GithubActivity() {
  const stats = useGithubStats();
  const contributions = useGithubContributions();
  const calendar = contributions && contributions !== "error" ? contributions : null;
  if (!stats && !calendar) return null;

  return (
    <section className="figures" aria-labelledby="github-title">
      <header className="figures__head">
        <h2 className="kicker" id="github-title">On GitHub</h2>
        <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer">@{GITHUB_USERNAME}</a>
      </header>
      {stats && (
        <dl className="figures__list">
          {FIGURES.map(({ key, label }) => (
            <div key={key} className="figures__item">
              <dt>{label}</dt>
              <dd>{stats[key].toLocaleString("en-US")}</dd>
            </div>
          ))}
        </dl>
      )}
      {calendar && <ContributionGraph weeks={calendar.weeks} total={calendar.totalContributions} />}
    </section>
  );
}
