// Tally-embedded waitlist signup with editorial framing.
const Waitlist = React.forwardRef((props, ref) => {
  return (
    <section className="ef-waitlist" id="waitlist" ref={ref}>
      <div className="ef-waitlist-inner">
        <div className="ef-waitlist-left">
          <span className="ef-eyebrow">Early access · 2026</span>
          <h2 className="ef-h2 ef-h2-on-brand">
            Be the first to <em>access</em> the estate.
          </h2>
          <p className="ef-lead ef-lead-on-brand">
            We're admitting executors and family solicitors to the closed
            beta in waves through 2026. Leave your email and we'll be in
            touch when your application can be processed.
          </p>

          <ul className="ef-waitlist-promise">
            <li><Icon name="check" size={14} stroke={2.5} /> No marketing emails — only your invitation</li>
            <li><Icon name="check" size={14} stroke={2.5} /> Solicitors: priority lane for client cases</li>
            <li><Icon name="check" size={14} stroke={2.5} /> Unsubscribe in one click, any time</li>
          </ul>
        </div>

        <div className="ef-waitlist-form-wrap">
          <div className="ef-waitlist-form-card">
            <div className="ef-waitlist-form-head">
              <span className="ef-waitlist-form-eyebrow">Join the waitlist</span>
              <span className="ef-waitlist-form-meta">Takes 20 seconds</span>
            </div>
            <iframe
              src="https://tally.so/embed/9qvdPG?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
              loading="lazy"
              width="100%"
              height="360"
              frameBorder="0"
              marginHeight="0"
              marginWidth="0"
              title="EstateFlow waitlist"
            />
          </div>
        </div>
      </div>
    </section>
  );
});

window.Waitlist = Waitlist;
