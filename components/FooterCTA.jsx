import "./FooterCTA.css";

export default function FooterCTA() {
  return (
    <section className="footer-cta-band">
      <img
        src="/assets/images/raptor-mark.svg"
        alt=""
        aria-hidden="true"
        className="footer-cta-mark"
      />
      <div className="footer-cta-inner">
        <div className="footer-cta-copy">
          <span className="footer-cta-eyebrow">
            Digital Solutions Built Around Your Business
          </span>
          <h2>
            Your Next Business Milestone{" "}
            <span>Starts Here</span>
          </h2>
          <p>
            Tell us where you want to go, and we’ll help you get there.
          </p>
          <div className="footer-cta-actions">
            <a
              href="#popupform"
              className="footer-cta-btn various"
              name="199"
              data-fancybox=""
              data-src="#popupform"
            >
              Claim Your Discount
            </a>
            <a href="tel:(877) 514-4860" className="footer-cta-phone">
              <i className="fa-solid fa-phone"></i>
              Give Us a Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
