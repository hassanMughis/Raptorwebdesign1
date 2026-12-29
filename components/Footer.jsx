import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <a href="/" aria-label="Raptor Web Design home">
              <img
                src="/assets/images/raptor-logo.svg"
                alt="Raptor Web Design"
              />
            </a>
            <p>
              Custom websites, e-commerce platforms, and digital experiences
              crafted to elevate your brand and accelerate growth.
            </p>
          </div>

          <div className="site-footer-col">
            <h4>Explore</h4>
            <ul className="site-footer-links">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/#packages">Packages</a>
              </li>
              <li>
                <a href="/#reviews">Reviews</a>
              </li>
              <li>
                <a
                  href="#popupform"
                  className="various"
                  data-fancybox=""
                  data-src="#popupform"
                >
                  Request a Quote
                </a>
              </li>
              <li>
                <a href="#" data-chat="" className="chat">
                  Live Support
                </a>
              </li>
            </ul>
          </div>

          <div className="site-footer-col">
            <h4>Services</h4>
            <ul className="site-footer-links">
              <li>
                <span>Custom Web Design</span>
              </li>
              <li>
                <span>E-Commerce Stores</span>
              </li>
              <li>
                <span>CMS Development</span>
              </li>
              <li>
                <span>Brand Identity</span>
              </li>
            </ul>
          </div>

          <div className="site-footer-col">
            <h4>Get in Touch</h4>
            <ul className="site-footer-links site-footer-contact">
              <li>
                <a href="tel:(877) 514-4860">
                  <i className="fa-solid fa-phone"></i>
                  (877) 514-4860
                </a>
              </li>
              <li>
                <a href="tel:(323) 538-5971">
                  <i className="fa-solid fa-phone"></i>
                  (323) 538-5971
                </a>
              </li>
              <li>
                <a href="mailto:support@raptorwebdesign.com">
                  <i className="fa-solid fa-envelope"></i>
                  support@raptorwebdesign.com
                </a>
              </li>
              <li>
                <span>
                  <i className="fa-solid fa-location-dot"></i>
                  2445 Augustine Dr, Santa Clara, CA 95054, United States
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer-bottom">
          <div className="site-footer-bottom-pay">
            <img src="/assets/images/pay.png" alt="Accepted payment methods" />
          </div>
          <p className="site-footer-copyright">
            Copyright © 2026 Raptor Web Design. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
