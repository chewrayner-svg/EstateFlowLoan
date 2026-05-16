const Hero = ({ onJoinWaitlist }) => {
  return (
    <section className="ef-hero" id="top">
      <div className="ef-hero-vignette" aria-hidden />
      <div className="ef-hero-grain" aria-hidden />

      <div className="ef-hero-inner">
        <div className="ef-hero-meta">
          <span className="ef-hero-status"><span className="ef-hero-status-dot" /> Coming 2026 · Joining the waitlist now</span>
        </div>

        <h1 className="ef-display">
          The estate, accessible in <em>24 hours</em>.
        </h1>

        <div className="ef-hero-cols">
          <p className="ef-lead ef-hero-lead">
            EstateFlow is building a probate finance service that pays the
            Inheritance Tax bill directly to HMRC, so probate can be granted
            and the family isn't forced to sell, borrow, or wait six months
            for the estate to release.
          </p>
          <div className="ef-hero-aside">
            <span className="ef-hero-aside-label">A standard UK estate waits</span>
            <span className="ef-hero-aside-figure">9–12<span>months</span></span>
            <span className="ef-hero-aside-cap">to release funds. We're working to shrink that to one working day.</span>
          </div>
        </div>

        <div className="ef-hero-cta">
          <button className="ef-btn ef-btn-accent ef-btn-glow" onClick={onJoinWaitlist}>
            Join the waitlist
            <Icon name="arrow-right" size={16} />
          </button>
          <a className="ef-btn ef-btn-on-brand-secondary" href="#how">
            How it'll work
          </a>
        </div>
      </div>
    </section>
  );
};

window.Hero = Hero;
