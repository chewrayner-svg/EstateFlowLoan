const Footer = () => (
  <footer className="ef-footer">
    <div className="ef-footer-inner">
      <div className="ef-footer-brand">
        <img src="./assets/wordmark-tagline-gold.png" alt="EstateFlow" />
        <p className="ef-footer-tag">
          We're building the institution that pays HMRC tomorrow,
          and takes repayment from the estate when it clears.
        </p>
        <a className="ef-footer-cta" href="#waitlist">
          Join the waitlist <Icon name="arrow-right" size={12} />
        </a>
      </div>
      <div className="ef-footer-cols">
        <div>
          <h5>Site</h5>
          <a href="#how">How it'll work</a>
          <a href="#calc">Estimate</a>
          <a href="#faq">FAQ</a>
          <a href="#waitlist">Waitlist</a>
        </div>
        <div>
          <h5>Company</h5>
          <a href="#">About</a>
          <a href="#">For solicitors</a>
          <a href="#">Careers</a>
          <a href="#">Press</a>
        </div>
        <div>
          <h5>Get in touch</h5>
          <a href="mailto:hello@estateflow.co.uk">hello@estateflow.co.uk</a>
          <a href="#">LinkedIn</a>
        </div>
      </div>
    </div>
    <div className="ef-footer-legal">
      <div className="ef-footer-legal-inner">
        <span>© 2026 EstateFlow Probate Finance Ltd</span>
        <span>Pre-launch · Not yet authorised to provide regulated finance</span>
      </div>
      <p className="ef-fineprint">
        This site describes a probate-finance service in development. It is
        not an offer of credit, and joining the waitlist does not place an
        obligation on you. Final products, pricing, and any regulatory
        permissions will be communicated at launch. Estate examples and
        figures elsewhere on this site are illustrative.
      </p>
    </div>
  </footer>
);

window.Footer = Footer;
