import { ArrowUpRight } from "lucide-react";
import { LEETCODE } from "../data/leetcode.js";
import "./LeetCode.css";

// Pure SVG donut chart showing Easy / Medium / Hard share out of totalSolved.
function SolvedRing({ total, difficulties }) {
  const size = 168;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;

  return (
    <div className="lc-ring-wrap">
      <svg
        className="lc-ring"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`${total} total LeetCode problems solved`}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--color-border)"
          strokeWidth={strokeWidth}
        />

        {difficulties.map((item) => {
          const fraction = total > 0 ? item.count / total : 0;
          const dashLength = fraction * circumference;
          const dashOffset = -offset;
          offset += dashLength;

          return (
            <circle
              key={item.key}
              className={`lc-ring-seg seg-${item.key}`}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              strokeWidth={strokeWidth}
              strokeDasharray={`${dashLength} ${circumference - dashLength}`}
              strokeDashoffset={dashOffset}
              transform={`rotate(-90 ${size / 2} ${size / 2})`}
            />
          );
        })}
      </svg>

      <div className="lc-ring-center">
        <strong className="lc-ring-total">{total}</strong>
        <span className="lc-ring-label">Total Solved</span>
      </div>
    </div>
  );
}

export default function LeetCode() {
  if (!LEETCODE.enabled) return null;

  return (
    <section id="leetcode" className="section leetcode">
      <div className="container">
        <div className="lc-head">
          <div>
            <span className="eyebrow">LeetCode</span>
            <h2 className="display-heading lc-heading">
              Problem <span className="editorial-italic">solving</span>
            </h2>
          </div>

          <a
            href={LEETCODE.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline lc-profile-btn"
          >
            <span>@{LEETCODE.username}</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="lc-card">
          {/* Left: Exact topics covered grouped by level */}
          <div className="lc-topics-panel">
            <span className="lc-topics-eyebrow">Topics Covered</span>

            <div className="lc-topic-groups">
              {LEETCODE.topicGroups.map((group) => (
                <div key={group.level} className="lc-topic-group">
                  <h3 className="lc-group-title">{group.level}</h3>
                  <ul className="lc-topic-list" aria-label={`${group.level} topics`}>
                    {group.topics.map((topic) => (
                      <li key={topic.name} className="lc-topic-pill">
                        <span>{topic.name}</span>
                        <span className="lc-topic-sep" aria-hidden="true">-</span>
                        <span className="lc-topic-count">{topic.count}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Total solved donut + Easy / Medium / Hard breakdown */}
          <div className="lc-stats-panel">
            <div className="lc-panel-top">
              <span className="lc-meta-tag">Language · {LEETCODE.primaryLanguage}</span>
              <span className="lc-meta-muted">Snapshot {LEETCODE.lastUpdated}</span>
            </div>

            <div className="lc-breakdown">
              <SolvedRing
                total={LEETCODE.totalSolved}
                difficulties={LEETCODE.difficulties}
              />

              <div className="lc-bars">
                {LEETCODE.difficulties.map((item) => {
                  const pct =
                    LEETCODE.totalSolved > 0
                      ? Math.round((item.count / LEETCODE.totalSolved) * 100)
                      : 0;

                  return (
                    <div key={item.key} className="lc-bar-row">
                      <div className="lc-bar-top">
                        <span className={`lc-diff-label diff-${item.key}`}>
                          {item.label}
                        </span>
                        <span className="lc-diff-count">
                          <strong>{item.count}</strong>
                          <span> / {LEETCODE.totalSolved}</span>
                          <span className="lc-diff-pct"> ({pct}%)</span>
                        </span>
                      </div>
                      <div className="lc-bar-track" aria-hidden="true">
                        <div
                          className={`lc-bar-fill fill-${item.key}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
