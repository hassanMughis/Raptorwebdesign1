import "./Header.css";

export default function Header() {
  return (
    <header id="myHeader">
      <div className="mobile-num">
        <a href="tel:+(877) 514-4860" className="responsive-number">
          <i className="fa-solid fa-phone"></i> (877) 514-4860
        </a>
        <a href="tel:(323) 538-5971">
          <i className="fa-solid fa-phone"></i> (323) 538-5971
        </a>
        <a href="#" data-chat="" className="responsive-number">
          <i className="fa-solid fa-comment"></i> CHAT WITH US
        </a>
      </div>
      <div className="container logohere">
        <div className="row">
          <div className="col-lg-2 col-12">
            <a href="/" className="logo text-center">
              <img src="/assets/images/raptor-logo.svg" alt="Raptor Web Design" />
            </a>
          </div>
          <div className="col-md-10">
            <ul className="head-ul iconsBoxs">
              <li>
                <a href="tel:(323) 538-5971">
                  <i className="fa-solid fa-phone"></i> (323) 538-5971
                </a>
              </li>{" "}
              <li>
                <a href="tel:(877) 514-4860">
                  <i className="fa-solid fa-phone"></i> (877) 514-4860
                </a>
              </li>{" "}
              <li>
                <a href="mailto:support@raptorwebdesign.com" className="">
                  <i className="fa-solid fa-envelope"></i>{" "}
                  support@raptorwebdesign.com
                </a>
              </li>{" "}
              <li>
                <a href="#" data-chat="" className="">
                  <i className="fa-solid fa-comment"></i> Live Chat
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
