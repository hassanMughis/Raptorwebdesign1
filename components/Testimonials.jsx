export default function Testimonials() {
  return (
    <section className="our-testimonial">
      <div className="container">
        <div className="head">
          <h6 className="subhead">Testimonials</h6>
          <h2 className="heading">What Our Customers Have to Say</h2>
        </div>
        <div className="owl-testimonial owl-carousel owl-theme">
          <div className="item active">
            <div className="info-test">
              <p>
                The web portal developed by Raptor Web Design has revolutionized
                our audience engagement. Their innovative features and intuitive
                design have greatly improved user interaction and retention.
                Their dedication to our vision ensured a smooth and enjoyable
                process. We’re extremely pleased with the results!
              </p>
              <h4>Daniel Seno, CEO, InnovateTech Solutions</h4>
              <i className="fa-solid fa-quote-right"></i>
              <img
                className="test-bg"
                src="/assets/images/bg-test.png"
                alt=""
              />
            </div>
          </div>
          <div className="item">
            <div className="info-test">
              <p>
                Opting for the Pro E-commerce Website Package from Web Design
                Torque has transformed our online store. The cutting-edge
                features and easy-to-navigate interface have streamlined our
                operations and elevated our customer’s shopping experience. We
                highly recommend their expertise for anyone aiming for
                e-commerce excellence.
              </p>
              <h4>Sarah Johnson, Founder, Chic Trends Boutique</h4>
              <i className="fa-solid fa-quote-right"></i>
              <img
                className="test-bg"
                src="/assets/images/bg-test2.png"
                alt=""
              />
            </div>
          </div>
          <div className="item">
            <div className="info-test">
              <p>
                Raptor Web Design went above and beyond! They crafted a visually
                impressive website that perfectly reflects our brand identity.
                The seamless user experience has significantly enhanced our
                online visibility. We’re delighted with the results and highly
                recommend their services.
              </p>
              <h4>
                Michael Rodriguez, Marketing Director, Global Nonprofit Network
              </h4>
              <i className="fa-solid fa-quote-right"></i>
              <img
                className="test-bg"
                src="/assets/images/bg-test3.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
