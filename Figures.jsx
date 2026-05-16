// Editorial figures block — replaces fabricated stats with public-domain
// framing of the IHT problem. No claims about EstateFlow's track record.
const Figures = () => (
  <section className="ef-figures">
    <div className="ef-figures-inner">
      <span className="ef-eyebrow">The problem, in numbers</span>
      <div className="ef-figures-grid">
        <article className="ef-fig">
          <div className="ef-fig-value"><em>£8.2bn</em></div>
          <p>Inheritance Tax receipts collected by HMRC in 2024–25 — a record year.</p>
          <small>HMRC quarterly receipts, May 2025</small>
        </article>
        <article className="ef-fig">
          <div className="ef-fig-value"><em>6 mo</em></div>
          <p>HMRC's deadline to pay IHT after death — typically before probate is granted and before the estate releases.</p>
          <small>HMRC IHT400 guidance</small>
        </article>
        <article className="ef-fig">
          <div className="ef-fig-value"><em>9–12 mo</em></div>
          <p>Average time to grant of probate when property is involved, in England &amp; Wales.</p>
          <small>HMCTS quarterly statistics</small>
        </article>
      </div>
    </div>
  </section>
);

window.Figures = Figures;
