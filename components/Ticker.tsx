const ITEMS =
  '<em>01</em> React &amp; Next.js <em>02</em> NestJS Architecture <em>03</em> PostgreSQL · TypeORM ' +
  '<em>04</em> Redis + Bull Queues <em>05</em> SSR · SEO · Core Web Vitals ' +
  '<em>06</em> Razorpay &amp; Payments <em>07</em> Claude Code Native';

export default function Ticker() {
  return (
    <div className="ticker">
      <div className="ticker-track">
        <span dangerouslySetInnerHTML={{ __html: ITEMS }} />
        <span dangerouslySetInnerHTML={{ __html: ITEMS }} />
      </div>
    </div>
  );
}
