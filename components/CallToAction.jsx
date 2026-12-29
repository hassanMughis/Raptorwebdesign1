export default function CallToAction() {
  return (
    <section className="our-cta">
      <div className="container">
        <div className="row">
          <div className="col-md-8">
            <div className="info-cta">
              <h6 className="subhead">
                Comprehensive Digital Solutions for Every Client
              </h6>
              <h2 className="heading">
                Raptor Web Design helps advance your business through expert
                design
              </h2>
              <p>
                Our consultants are available 24/7. Contact us anytime for
                support.
              </p>
              <ul>
                <li>
                  <span>
                    Speak with us{" "}
                    <a href="tel:(877) 514-4860" className="">
                      (877) 514-4860
                    </a>
                  </span>
                </li>{" "}
                <li>
                  <span>
                    Want to discuss?{" "}
                    <a href="#" data-chat="" className="">
                      Live Chat Now
                    </a>
                  </span>
                </li>
              </ul>
              <a
                href="#popupform"
                className="btn btn-blue various"
                data-fancybox=""
                name="199"
                data-src="#popupform"
              >
                Activate Your Discount
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
