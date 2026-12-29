import QuoteForm from "./QuoteForm";

export default function FloatingContact() {
  return (
    <div className="floatbutton">
      <div className="btns_wrap">
        <a href="#" data-chat="" className="chat_wrap">
          <span className="icoo">
            <i className="fa-solid fa-comment"></i>
          </span>
          <span>Chat With Us</span>
        </a>
        <a href="tel:(877) 514-4860 " className="call_wrap">
          <span className="icoo">
            <i className="fa-solid fa-phone"></i>
          </span>
          <span>(877) 514-4860</span>
        </a>
      </div>
      <div className="clickbutton">
        <div className="crossplus"> GET FREE CONSULTANCY</div>
      </div>
      <div className="banner-form">
        <h3>
          Sign Up Now &amp; <br />
          <strong>Let’s Get Started</strong>
        </h3>
        <div className="banform">
          <div className="container">
            <div className="row">
              <div className="ban-form">
                <QuoteForm
                  className="cmxform form-get-quote"
                  id="bannerform"
                  method="POST"
                  action="#"
                >
                  <div className="row">
                    <div className="col-lg-12">
                      <div className="fldset">
                        <input
                          type="text"
                          name="first_name"
                          defaultValue=""
                          size="40"
                          className="input"
                          placeholder="Name"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="fldset">
                        <input
                          type="text"
                          name="email"
                          defaultValue=""
                          size="40"
                          placeholder="Email"
                          className="input"
                          required
                        />
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="fldset">
                        <div className="intl-tel-input allow-dropdown separate-dial-code iti-sdc-3">
                          <input
                            type="text"
                            name="phone_number"
                            placeholder="Number"
                            className="input phoneNum"
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="fldset">
                        <textarea
                          name="message"
                          cols="40"
                          rows="1"
                          className="textarea"
                          placeholder="message"
                          required
                        ></textarea>
                      </div>
                    </div>
                    <div className="col-lg-12">
                      <div className="fldset">
                        <input
                          type="submit"
                          name="sideformsubmit"
                          defaultValue="Get Free Consultancy"
                        />
                      </div>
                    </div>
                  </div>
                </QuoteForm>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
