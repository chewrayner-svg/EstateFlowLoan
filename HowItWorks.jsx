const HowItWorks = () => {
  const steps = [
    {
      n: "01",
      icon: "file-text",
      title: "Apply online",
      body: "A short application. Tell us about the estate and the executor. We carry out KYC and a soft search — no impact on your credit file."
    },
    {
      n: "02",
      icon: "landmark",
      title: "We pay HMRC",
      body: "Once approved and the deed is signed, we wire the IHT figure directly to HMRC. Probate can now be granted — typically within one working day of signed paperwork."
    },
    {
      n: "03",
      icon: "scroll-text",
      title: "Repaid from the estate",
      body: "When the estate releases — property sale, share sale, or release of bank funds — the loan and fee are settled from the estate. No monthly payments. No personal liability."
    }
  ];

  return (
    <section className="ef-how" id="how">
      <div className="ef-section-head">
        <span className="ef-eyebrow">How it works</span>
        <h2 className="ef-h2">Three steps, one working day.</h2>
      </div>
      <ol className="ef-how-grid">
        {steps.map((s) => (
          <li key={s.n} className="ef-how-card">
            <div className="ef-how-card-top">
              <span className="ef-how-n">{s.n}</span>
              <span className="ef-how-icon"><Icon name={s.icon} size={20} stroke={1.5} /></span>
            </div>
            <h3 className="ef-how-title">{s.title}</h3>
            <p className="ef-how-body">{s.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

window.HowItWorks = HowItWorks;
