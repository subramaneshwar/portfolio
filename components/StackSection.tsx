import { RESUME_DATA } from '@/lib/resume';

const CATEGORIES = [
  { label: 'FRONTEND', items: RESUME_DATA.stack.frontend, num: '/ 01' },
  { label: 'BACKEND', items: RESUME_DATA.stack.backend, num: '/ 02' },
  { label: 'LANGUAGES', items: RESUME_DATA.stack.languages, num: '/ 03' },
  { label: 'TOOLS', items: RESUME_DATA.stack.tools, num: '/ 04' },
];

export default function StackSection() {
  return (
    <section className="section" id="stack">
      <div className="section-head">
        <div className="section-num">/ 03 — STACK</div>
        <h2 className="section-title">The <span className="accent">tools</span>.</h2>
      </div>
      <div className="stack-grid">
        {CATEGORIES.map((cat) => (
          <div className="stack-cat" data-hover="" key={cat.label}>
            <div>
              <div className="stack-cat-label">{cat.label}</div>
              <div className="stack-cat-list">
                {cat.items.map((item) => (
                  <span className="stack-chip" key={item}>{item}</span>
                ))}
              </div>
            </div>
            <div className="stack-cat-num">{cat.num}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
