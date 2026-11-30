export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong className="footer-brand">Dhaka<span>Flix</span></strong>
          <p>Curated stories, ready to watch.</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <a href="#main">Back to top</a>
          <a href="/?tab=latest">Latest</a>
          <a href="/">Browse</a>
        </nav>
        <small>© 2026 DhakaFlix</small>
      </div>
    </footer>
  );
}
