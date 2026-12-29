import "./FooterCTA.css";

export default function FooterCTA() {
  return (
    <section className="footer-cta-band">
      <img
        src="/assets/images/raptor-mark.png"
        alt=""
        aria-hidden="true"
        className="footer-cta-mark"
      />
      <div className="footer-cta-inner">
        <div className="footer-cta-copy">
          <span className="footer-cta-eyebrow">Start Your Project</span>
          <h2>
            Ready to build a website that drives{" "}
            <span>stunning results?</span>
          </h2>
          <p>
            Partner with Raptor Web Design to launch a fast, custom-crafted
            website designed to capture attention and convert more customers.
          </p>
          <div className="footer-cta-actions">
            <a
              href="#popupform"
              className="footer-cta-btn various"
              name="199"
              data-fancybox=""
              data-src="#popupform"
            >
              Activate Your Discount
            </a>
            <a href="tel:(877) 514-4860" className="footer-cta-phone">
              <i className="fa-solid fa-phone"></i>
              (877) 514-4860
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
