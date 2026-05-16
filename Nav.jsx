const Nav = ({ onJoinWaitlist }) => {
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={"ef-nav " + (scrolled ? "scrolled" : "")}>
      <div className="ef-nav-inner">
        <a className="ef-nav-brand" href="#top">
          <img src="./assets/lock-icon-gold.png" alt="" className="ef-nav-lock" />
          <span className="ef-nav-wordmark">
            Estate<span style={{ fontStyle: "italic" }}>Flow</span>
          </span>
        </a>
        <ul className="ef-nav-links">
          <li><a href="#how">How it'll work</a></li>
          <li><a href="#calc">Estimate</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>
        <div className="ef-nav-cta">
          <span className="ef-nav-status">
            <span className="ef-nav-status-dot" /> Pre-launch
          </span>
          <button className="ef-btn ef-btn-primary ef-btn-sm" onClick={onJoinWaitlist}>
            Join waitlist
          </button>
        </div>
      </div>
    </nav>
  );
};

window.Nav = Nav;
