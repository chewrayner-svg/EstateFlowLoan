const fmt = (n) => "£" + Math.round(n).toLocaleString("en-GB");

const Calculator = ({ onJoinWaitlist }) => {
  const [estate, setEstate] = React.useState(845000);
  const [debts, setDebts] = React.useState(15000);
  const [hasResidence, setHasResidence] = React.useState(true);

  // Simplified UK IHT: NRB £325k, RNRB £175k if residence, 40% over.
  const nrb = 325000 + (hasResidence ? 175000 : 0);
  const taxable = Math.max(0, estate - debts - nrb);
  const iht = Math.round(taxable * 0.4);

  return (
    <section className="ef-calc" id="calc">
      <div className="ef-section-head">
        <span className="ef-eyebrow">Indicative figure</span>
        <h2 className="ef-h2">See what HMRC would expect.</h2>
        <p className="ef-lead" style={{ maxWidth: 580 }}>
          Two figures, no personal details. Uses the standard UK nil-rate
          bands to estimate the Inheritance Tax due on the estate — the
          amount we'd advance to HMRC when we launch.
        </p>
      </div>

      <div className="ef-calc-grid">
        <div className="ef-calc-form">
          <div className="ef-field">
            <label>Estimated estate value</label>
            <div className="ef-prefix-input">
              <span>£</span>
              <input
                type="text"
                value={estate.toLocaleString("en-GB")}
                onChange={(e) => setEstate(Number(e.target.value.replace(/[^0-9]/g, "")) || 0)}
              />
            </div>
            <input
              className="ef-range"
              type="range"
              min={300000} max={3000000} step={5000}
              value={estate}
              onChange={(e) => setEstate(Number(e.target.value))}
            />
            <small>Approximate market value before liabilities</small>
          </div>

          <div className="ef-field">
            <label>Estimated debts &amp; funeral costs</label>
            <div className="ef-prefix-input">
              <span>£</span>
              <input
                type="text"
                value={debts.toLocaleString("en-GB")}
                onChange={(e) => setDebts(Number(e.target.value.replace(/[^0-9]/g, "")) || 0)}
              />
            </div>
          </div>

          <div className="ef-field">
            <label className="ef-check">
              <input type="checkbox" checked={hasResidence} onChange={(e) => setHasResidence(e.target.checked)} />
              <span>Estate includes the deceased's main residence,<br />passed to direct descendants</span>
            </label>
            <small>Applies the £175,000 residence nil-rate band</small>
          </div>
        </div>

        <div className="ef-calc-result">
          <span className="ef-eyebrow ef-eyebrow-on-card">Estimated IHT to HMRC</span>
          <div className="ef-rule-gold" />
          <div className="ef-calc-amount-label">The amount we'd advance</div>
          <div className="ef-calc-amount">{fmt(iht)}</div>
          <div className="ef-calc-meta">repaid from the estate at probate · no monthly payments</div>

          <dl className="ef-calc-breakdown">
            <div><dt>Gross estate</dt><dd>{fmt(estate)}</dd></div>
            <div><dt>Less debts</dt><dd>−{fmt(debts)}</dd></div>
            <div><dt>Less nil-rate bands</dt><dd>−{fmt(nrb)}</dd></div>
            <div className="total"><dt>Taxable estate</dt><dd>{fmt(Math.max(0, estate - debts - nrb))}</dd></div>
          </dl>

          <button className="ef-btn ef-btn-primary ef-btn-block" onClick={onJoinWaitlist}>
            Join the waitlist
            <Icon name="arrow-right" size={16} />
          </button>
          <p className="ef-fineprint">
            Illustrative only, using current UK nil-rate bands.
            Not financial advice. Final terms confirmed at launch.
          </p>
        </div>
      </div>
    </section>
  );
};

window.Calculator = Calculator;
