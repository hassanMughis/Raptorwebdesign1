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
                {"Get Professional Web Design Services Starting at "}
                <span>$199</span>
              </h1>
              <p>
                At Web Design Torque, we specialize in creating powerful
                websites that boost your business. Our services include
                e-commerce platforms, custom designs, CMS solutions, and portals
                to enhance your brand’s digital footprint.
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
                  Activate Your Discount
                </a>
                <a href="#" data-chat="" className="btn btn-outline chat">
                  Chat with our expert
                </a>
              </div>
              <div className="logo-banner">
                <h4>Technologies we work with</h4>
                <img src="/assets/images/banner-brands.png" alt="" />
              </div>
            </div>
          </div>
          <div className="col-lg-5 col-12">
            <div className="mainfrm">
              <div className="form-wrap">
                <h2>
                  Submit Your Inquiry &amp; Grab An{" "}
                  <span>Exclusive Discount</span>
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
                        placeholder="Enter Name"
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
                        placeholder="Enter Your Email"
                        className="required"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="bnr-inpfild brn-numberfild">
                      <input
                        type="text"
                        name="phone_number"
                        id="phone-coun"
                        className="phone-country masking contact phoneNum"
                        placeholder="Phone*"
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <div className="bnr-inpfild">
                      <textarea
                        name="message"
                        placeholder="To help us understand better, enter a brief description about your project."
                      ></textarea>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <div className="bnr-inpfild">
                      <input
                        type="submit"
                        defaultValue="Let&#x27;s get Started"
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
