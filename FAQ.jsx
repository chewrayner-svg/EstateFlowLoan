const FAQ_ITEMS = [
  {
    q: "Is EstateFlow operating yet?",
    a: "Not yet. We're a pre-launch company. We're admitting users to a closed beta in waves through 2026 — join the waitlist above to be considered."
  },
  {
    q: "Are you regulated by the FCA?",
    a: "We're working towards FCA authorisation as part of preparing to launch. We'll only begin advancing funds to estates once we hold the relevant permissions. Joining the waitlist places no obligation on you and is not an application for finance."
  },
  {
    q: "Who'll be liable for the loan?",
    a: "Our intent is that the estate is liable — not the executor personally. We won't ask for personal guarantees from executors. Final terms will be confirmed in writing before any agreement is signed, once we're live."
  },
  {
    q: "How will it differ from a bridging loan?",
    a: "A bridging loan is typically secured against a single asset, with monthly interest payments and often a personal guarantee. Our model is built around a single arrangement fee, no monthly servicing, and settlement when the estate clears."
  },
  {
    q: "What will it cost?",
    a: "We'll publish full pricing at launch. Our working model is an arrangement fee on the loan amount plus a monthly rate on the outstanding balance, with no early-repayment penalties. We'll always quote the total cost in writing before you sign."
  },
  {
    q: "Will solicitors be able to refer clients?",
    a: "Yes — most probate finance starts with the family solicitor, and we plan to support direct referrals with a dedicated portal. Reach out via the waitlist if you'd like to be involved early."
  }
];

const FAQ = () => {
  const [open, setOpen] = React.useState(0);
  return (
    <section className="ef-faq" id="faq">
      <div className="ef-section-head">
        <span className="ef-eyebrow">Frequently asked</span>
        <h2 className="ef-h2">Plain answers, no asterisks.</h2>
      </div>
      <ul className="ef-faq-list">
        {FAQ_ITEMS.map((it, i) => (
          <li key={i} className={"ef-faq-item " + (open === i ? "open" : "")}>
            <button className="ef-faq-q" onClick={() => setOpen(open === i ? -1 : i)}>
              <span>{it.q}</span>
              <Icon name={open === i ? "minus" : "plus"} size={18} stroke={1.5} />
            </button>
            <div className="ef-faq-a"><p>{it.a}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
};

window.FAQ = FAQ;
