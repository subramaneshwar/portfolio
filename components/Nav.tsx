export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-logo">
        <span className="dot"></span> SR<span style={{ color: 'var(--amber)' }}>/</span>portfolio
      </div>
      <div className="nav-links">
        <a href="#work" data-hover="">Work</a>
        <a href="#stack" data-hover="">Stack</a>
        <a href="#about" data-hover="">About</a>
        <a href="#contact" data-hover="">Contact</a>
      </div>
    </nav>
  );
}
