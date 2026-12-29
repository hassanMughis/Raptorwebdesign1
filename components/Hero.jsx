import QuoteForm from "./QuoteForm";

export default function Hero() {
  return (
    <section className="main-banner">
      <div className="container">
        <div className="row">
          <div className="col-lg-7 col-12">
            <div className="info-banner">
              <h5>Get Online</h5>
              <h1>
                {"Custom Websites Built Around Your Business From "}
                <span>$199</span>
              </h1>
              <p>
                Your business deserves a website that works as hard as you do.
                We build online stores, custom websites, content management
                systems, and web portals with your customers and business goals
                in mind.
              </p>
              <div className="d-flex gap10 flex-wrap smcenter">
                <a
                  id="asdasd"
                  href="#popupform"
                  className="btn btn-blue various"
                  name="199"
                  data-fancybox=""
                  data-src="#popupform"
                >
                  Claim Your Special Offer
                </a>
                <a href="#" data-chat="" className="btn btn-outline chat">
                  Talk to a Specialist
                </a>
              </div>
              <div className="logo-banner">
                <img src="/assets/images/banner-brands.png" alt="" />
              </div>
            </div>
          </div>
          <div className="col-lg-5 col-12">
            <div className="mainfrm">
              <div className="form-wrap">
                <h2>
                  Get a Quote for{" "}
                  <span>Your Website</span>
                </h2>
                <QuoteForm
                  data-noinfo="true"
                  data-customcallback="querycallback"
                  className="CrudForm cmxform form-get-quote"
                  id="package_form"
                >
                  <div
                    className="alert alert-danger error"
                    style={{ display: "none" }}
                  ></div>
                  <div className="col-md-12">
                    <div className="bnr-inpfild">
                      <input
                        type="text"
                        name="first_name"
                        aria-label="Your name"
                        placeholder="Your name"
                        autoComplete="name"
                        className="required"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="bnr-inpfild">
                      <input
                        type="email"
                        name="email"
                        aria-label="Email address"
                        placeholder="Your email address"
                        autoComplete="email"
                        className="required"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="bnr-inpfild brn-numberfild">
                      <input
                        type="tel"
                        name="phone_number"
                        id="phone-coun"
                        className="phone-country masking contact phoneNum"
                        aria-label="Phone number"
                        placeholder="Best number to reach you"
                        autoComplete="tel"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="bnr-inpfild">
                      <textarea
                        name="message"
                        aria-label="Website goals (optional)"
                        placeholder="What do you need on your site, like online booking or a store? (Optional)"
                      ></textarea>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="bnr-inpfild">
                      <input
                        type="submit"
                        value="Request My Quote"
                      />
                    </div>
                  </div>
                </QuoteForm>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
