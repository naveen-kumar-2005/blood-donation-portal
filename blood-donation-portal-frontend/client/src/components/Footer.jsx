const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <p className="footer__brand">
          <span className="navbar__brand-mark" aria-hidden="true"></span>
          LifeLine
        </p>
        <p className="footer__copy">
          &copy; {year} LifeLine Blood Donation Portal. Every unit given keeps a vital sign going.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
