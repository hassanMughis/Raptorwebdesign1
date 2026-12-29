import QuoteForm from "./QuoteForm";

export default function CouponPopup() {
  return (
    <div style={{ display: "none" }} className="popupform" id="apopupform">
      <div className="modal-body">
        <div className="popup-content">
          <h2>
            Unlock Your <span>70% off</span> <br /> Coupon Now
          </h2>
          <p>
            We are here to give you the perfect solution for your business at
            unmatchable prices.
          </p>
          <QuoteForm className="autopopupform form-get-quote">
            <input type="hidden" name="quote[url]" defaultValue="/" />
            <input
              type="hidden"
              name="quote[package]"
              defaultValue="Starter Package ($199)"
            />
            <div className="row">
              <div className="col-md-6">
                <input
                  type="text"
                  className="required"
                  required
                  name="first_name"
                  placeholder="Your Name"
                />
                <input
                  type="email"
                  className="required email"
                  id="email"
                  required
                  name="email"
                  placeholder="Your Email"
                />
                <input
                  type="text"
                  className="required number ftpn"
                  required
                  name="phone_number"
                  placeholder="Your Phone"
                />
              </div>
              <div className="col-md-6">
                <textarea
                  autoComplete="nope"
                  name="message"
                  className="required"
                  id="comment"
                  required
                  placeholder="To help us understand better, enter a brief description about your project."
                ></textarea>
              </div>
              <div className="col-md-12 text-center">
                <input type="submit" defaultValue="Activate Coupon" />
              </div>
            </div>
          </QuoteForm>
        </div>
      </div>
    </div>
  );
}
