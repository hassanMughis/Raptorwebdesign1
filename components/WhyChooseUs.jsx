export default function WhyChooseUs() {
  return (
    <section className="our-choice pb-0 pt-0">
      <div className="container">
        <div className="row">
          <div className="col-md-5">
            <div className="img-choice">
              <img src="/assets/images/novapro-showcase.png" alt="NovaPro Creative Dashboard Showcase" />
            </div>
          </div>
          <div className="col-md-6 offset-md-1">
            <div className="info-textchoice">
              <h2 className="heading">
                Give Your Business the Attention It Deserves
              </h2>
              <h6 className="subhead">
                Have a project in mind? Our design team is here around the clock
                to help you get started.
              </h6>
              <ul>
                <li>
                  <span>
                    Talk to Our Team:{" "}
                    <a href="tel:(877) 514-4860" className="">
                      (877) 514-4860
                    </a>
                  </span>
                </li>
              </ul>
              <a
                href="#popupform"
                className="btn btn-blue various"
                name="199"
                data-fancybox=""
                data-src="#popupform"
              >
                Claim Your Discount
              </a>
            </div>
          </div>
        </div>
        <div className="choice-pat">
          <img src="/assets/images/bg-pattern2.png" alt="" />
        </div>
      </div>
    </section>
  );
}
