import ContactOptions from "./ContactOptions";

export default function CallToAction() {
  return (
    <section className="our-cta">
      <div className="container">
        <div className="row">
          <div className="col-md-8">
            <div className="info-cta">
              <h6 className="subhead">
                Digital Solutions Built Around Your Business
              </h6>
              <h2 className="heading">
                Give Your Business a Digital Presence That Reflects Its True
                Potential
              </h2>
              <p>Our team is available 24/7 to discuss your next project.</p>
              <ContactOptions />
              <a
                href="#popupform"
                className="btn btn-blue various"
                data-fancybox=""
                name="199"
                data-src="#popupform"
              >
                Claim Your Discount
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
