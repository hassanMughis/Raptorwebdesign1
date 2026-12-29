import QuoteForm from "./QuoteForm";

export default function DiscountPopup() {
  return (
    <div style={{ display: "none" }} className="popupform" id="popupform">
      <div className="modal-body">
        <div className="popup-content">
          <h3>Activate Your Your Discount</h3>
          <h2>
            Everywhere &amp; Every Device, <br /> Your Site Should Flow
            Seamlessly!
          </h2>
          <QuoteForm className="popupform_sc form-get-quote">
            <input type="hidden" name="quote[url]" defaultValue="/" />
            <input
              type="hidden"
              className="packagefield"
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
                  className="required number ftpn phoneNum"
                  required
                  name="phone_number"
                  minLength="7"
                  maxLength="14"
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
