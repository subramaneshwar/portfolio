export default function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="section-head">
        <div className="section-num">/ 01 — WHO</div>
        <h2 className="section-title">A craftsman who <span className="accent">ships</span> end-to-end.</h2>
      </div>
      <div className="about-grid">
        <div className="col-1">
          <div className="eyebrow">Coordinates</div>
          <p>Mumbai, India<br />+91 93985 33025<br />subramaneshwar.reddy<br />@gmail.com</p>
          <div className="eyebrow" style={{ marginTop: '28px' }}>Credentials</div>
          <p>B.E. Electronics &amp; Communication<br />Sri Venkateshwara College of Engineering, 2023</p>
        </div>
        <div className="col-2">
          <p className="about-lede">Two years in, three products shipped — from <strong>design phase</strong> to <strong>backend architecture</strong> to <strong>production deploy</strong>. I thrive where speed, ownership, and user impact matter.</p>
        </div>
        <div className="col-3">
          <p className="about-detail">At fitpage, an endurance-first fitness tech startup, I work across the entire stack — ideating with design, architecting APIs in NestJS, writing SSR Next.js for SEO, and tuning Core Web Vitals to sub-2s loads.</p>
          <p className="about-detail">Specializes in high-performance, SEO-optimized interfaces with strong full-stack depth. Proficient with Claude Code for AI-assisted development. The kind of engineer who can own a feature from &ldquo;what if&rdquo; to &ldquo;it&rsquo;s live.&rdquo;</p>
        </div>
      </div>
    </section>
  );
}
