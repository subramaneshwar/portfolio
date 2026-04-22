export default function ContactSection() {
  return (
    <section className="contact" id="contact">
      <div className="section-num" style={{ marginBottom: '20px' }}>/ 04 — CONTACT</div>
      <h2 className="contact-huge">Let&apos;s build<br />something <span className="accent">real</span>.</h2>
      <div className="contact-row">
        <div className="contact-links">
          <a className="contact-link" href="mailto:subramaneshwar.reddy@gmail.com" data-hover="">
            <span>Email</span><span className="arrow">→</span>
          </a>
          <a className="contact-link" href="https://linkedin.com/in/subramaneshwar-reddy" target="_blank" rel="noreferrer" data-hover="">
            <span>LinkedIn</span><span className="arrow">→</span>
          </a>
          <a className="contact-link" href="https://github.com/subramaneshwar" target="_blank" rel="noreferrer" data-hover="">
            <span>GitHub</span><span className="arrow">→</span>
          </a>
          <a className="contact-link" href="tel:+919398533025" data-hover="">
            <span>+91 93985 33025</span><span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
