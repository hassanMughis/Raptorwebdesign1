import QuoteForm from "./QuoteForm";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="row">
          <div className="col-lg-6 offset-lg-1 col-12">
            <h2 className="heading">
              Take your business to <br /> new heights!
            </h2>
            <h6 className="subhead">
              Our expert team delivers tailored strategies designed to drive
              growth and achieve success.
            </h6>
            <ul className="foot-cont">
              <li>
                Speak with us{" "}
                <a href="tel:(877) 514-4860" className="">
                  (877) 514-4860
                </a>
              </li>{" "}
              <span className="text-center"> or </span>{" "}
              <li>
                Want to discuss?{" "}
                <a href="#" data-chat="" className="">
                  Live Chat Now
                </a>
              </li>
            </ul>
            <ul className="foot-cont foot-address">
              <li>
                Address{" "}
                <a>2445 Augustine Dr , Santa Clara, CA 95054, United States</a>
              </li>
            </ul>
            <div className="links_pr">
              <img src="/assets/images/copy-brand.png" alt="" />
            </div>
          </div>
          <div className="col-lg-4 col-12">
            <QuoteForm className="ftr-form form-get-quote">
              <input
                type="text"
                className="required form-control"
                required
                name="first_name"
                aria-required="true"
                placeholder="Name"
              />
              <input
                type="email"
                className="required email form-control"
                required
                name="email"
                aria-required="true"
                placeholder="Email"
              />
              <input
                type="text"
                className="required number form-control phoneNum"
                minLength="10"
                required
                name="phone_number"
                aria-required="true"
                placeholder="Phone"
              />
              <textarea
                name="message"
                className="required form-control"
                required
                aria-required="true"
                placeholder="To help us understand better, enter a brief description about your project."
              ></textarea>
              <button type="submit" className="btn btn-blue various">
                Activate Your Discount
              </button>
            </QuoteForm>
          </div>
        </div>
      </div>
      <div className="copy">
        <div className="container">
          <div className="row">
            <div className="col-md-3 offset-md-1">
              <img src="/assets/images/pay.png" alt="" />
            </div>
            <div className="col-md-8">
              <p className="text-md-right text-center">
                Copyright © 2026 Web Design Torque. All rights reserved
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
