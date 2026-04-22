import type { Product } from '@/lib/resume';

const STACK_MAP: Record<string, string[]> = {
  'India Running': ['Next.js', 'NestJS', 'PostgreSQL', 'Razorpay'],
  'Spolo': ['Next.js SSR', 'NestJS', 'Redis', 'Bull'],
  'Fitcoach & Fitpage': ['React', 'Node.js', 'HLS', 'CMS'],
};

const IDX_MAP: Record<string, string> = {
  'India Running': '→ 01 / FITPAGE',
  'Spolo': '→ 02 / FITPAGE',
  'Fitcoach & Fitpage': '→ 03 / FITPAGE',
};

const ROLE_MAP: Record<string, string> = {
  'India Running': 'Race event platform · 1L+ runners',
  'Spolo': 'Two-sided SaaS · 50+ venues',
  'Fitcoach & Fitpage': 'Coaching platform + video feed',
};

export default function WorkSection({ products }: { products: Product[] }) {
  return (
    <section className="section" id="work">
      <div className="section-head">
        <div className="section-num">/ 02 — WORK</div>
        <h2 className="section-title">Shipped <span className="accent">production</span>,<br />not prototypes.</h2>
      </div>
      <div className="work-list">
        {products.map((p) => (
          <article className="work-item" data-hover="" key={p.name}>
            <div className="work-idx">{IDX_MAP[p.name]}</div>
            <div>
              <div className="work-name">{p.name}</div>
              <div className="work-role">{ROLE_MAP[p.name]}</div>
            </div>
            <div className="work-desc">
              <ul>
                {p.points.map((pt, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: pt }} />
                ))}
              </ul>
            </div>
            <div className="work-stack">
              {(STACK_MAP[p.name] ?? []).map((s) => <span key={s}>{s}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
