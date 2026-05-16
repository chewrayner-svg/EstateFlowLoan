// Editorial manifesto block — magazine pull-quote treatment.
// Replaces the fabricated testimonial.
const Manifesto = () => (
  <section className="ef-manifesto">
    <div className="ef-manifesto-inner">
      <div className="ef-manifesto-rail">
        <span className="ef-eyebrow">Why we're building this</span>
        <div className="ef-rule-gold" />
        <p>
          Six months. That's how long an executor in England &amp; Wales
          typically waits between a death and the estate releasing.
        </p>
        <p>
          HMRC, meanwhile, expects the Inheritance Tax bill within six —
          payable by the executor, in cash, before probate is granted.
          The system, as it stands, asks bereaved families to find six
          figures from somewhere.
        </p>
      </div>
      <blockquote className="ef-manifesto-quote">
        <span className="ef-manifesto-mark" aria-hidden>&ldquo;</span>
        <p>
          We're building the institution that pays HMRC <em>tomorrow</em>,
          and takes its repayment from the estate when it clears — so the
          family can grieve, not negotiate.
        </p>
        <footer>The EstateFlow team</footer>
      </blockquote>
    </div>
  </section>
);

window.Manifesto = Manifesto;
