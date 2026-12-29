import { Fragment } from "react";
export default function Portfolio() {
  return (
    <section className="portfoliowrp">
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-12">
            <div className="txtwrp">
              <h1 className="upr-heading wow fadeInDown">Our Recent Work</h1>
              <p className="main-pera wow fadeInDown">
                Every project tells a different story. Take a look at the online
                stores, business websites, mobile applications, and brand
                identities we’ve created.
              </p>
            </div>
          </div>
        </div>
        <div className="tabs ser-port tabs-web-design current wbport">
          <div className="row desktopPackagess">
            <div className="col-md-12">
              <div className="port-box">
                <ul>
                  <Projects />
                </ul>
              </div>
            </div>
          </div>
          <div className="mobilePackages-sec">
            <div className="col-md-12">
              <div className="port-box">
                <ul className="mobilePackages owl-carousel owl-theme">
                  <Projects />
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
const projects = [
  {
    src: "/assets/images/portfolio/acqualina-resort.webp",
    alt: "Acqualina Resort",
  },
  {
    src: "/assets/images/portfolio/massimo-motor.webp",
    alt: "Massimo Motor",
  },
  {
    src: "/assets/images/portfolio/northwestern-university.webp",
    alt: "Northwestern University",
  },
  {
    src: "/assets/images/portfolio/trc-healthcare.webp",
    alt: "TRC Healthcare",
  },
  {
    src: "/assets/images/portfolio/bang-olufsen.webp",
    alt: "Bang & Olufsen",
  },
  {
    src: "/assets/images/portfolio/remax-costa-rica.webp",
    alt: "RE/MAX Costa Rica",
  },
  {
    src: "/assets/images/portfolio/ventura-foods.webp",
    alt: "Ventura Foods",
  },
  {
    src: "/assets/images/portfolio/paul-stuart.webp",
    alt: "Paul Stuart",
  },
  {
    src: "/assets/images/portfolio/minimalist-web-design.webp",
    alt: "Minimalist Web Design",
  },
  {
    src: "/assets/images/portfolio/platform-integration.webp",
    alt: "Platform Integration UI",
  },
  {
    src: "/assets/images/portfolio/editorial-storefront.webp",
    alt: "Editorial Storefront UX",
  },
  {
    src: "/assets/images/portfolio/brand-identity.webp",
    alt: "Brand Identity System",
  },
];
function Projects() {
  return projects.map(({ src, alt }) => (
    <Fragment key={src}>
      <li>
        <a data-fancybox="" href={src}>
          <figure>
            <img className="lazy" src={src} alt={alt} />
          </figure>
        </a>
      </li>{" "}
    </Fragment>
  ));
}
