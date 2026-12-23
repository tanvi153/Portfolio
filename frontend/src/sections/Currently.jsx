import { CURRENTLY_ITEMS, CURRENTLY_META } from "../data/currently.js";
import "./Currently.css";

export default function Currently() {
  return (
    <section className="currently" aria-label="What I am currently working on">
      <div className="container">
        <div className="currently-meta">
          <span className="currently-live-dot" aria-hidden="true" />
          <span className="eyebrow">Currently</span>
          <span className="currently-updated">Updated {CURRENTLY_META.lastUpdated}</span>
        </div>

        <div className="currently-grid">
          {CURRENTLY_ITEMS.map((item) => (
            <div key={item.label} className="currently-item">
              <span className="currently-label">{item.label}</span>
              <h3 className="currently-title">{item.title}</h3>
              <p className="currently-detail">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
