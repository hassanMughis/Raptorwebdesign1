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
                Lead Your Brand on the <br /> Path to Success
              </h2>
              <h6 className="subhead">
                Get in touch with our design experts anytime. We're available
                24/7 to support your needs.
              </h6>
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
                    <a href="#" data-chat="" className="textunderline">
                      Live Chat Now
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
                Activate Your Discount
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
