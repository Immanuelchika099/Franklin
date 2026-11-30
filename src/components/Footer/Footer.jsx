import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="section-inner footer__grid">
        <strong>FRANKLIN</strong>
        <span>FRONTEND DEVELOPER</span>
        <span>WEBSITES · DIGITAL EXPERIENCES</span>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}

export default Footer;
