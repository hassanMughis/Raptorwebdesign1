import { packages } from "../data/packages";
export default function Packages() {
  return (
    <section className="packages" id="packages">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <h2>Website Packages for Every Business</h2>
          </div>
        </div>
        <div className="row desktopPackages">
          {packages.map((plan) => (
            <PackageCard key={plan.slug} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
function PackageCard({ plan }) {
  return (
    <div className="col-md-4">
      <div className="package-card">
        <h2>{plan.name.replace(/ Package$/, "")}</h2>
        <p>{plan.description}</p>
        <div className="pricebox">
          <sup>$</sup> <h3>{plan.price.slice(1)}</h3>{" "}
          <strike>
            {plan.originalPrice}
            <span>Only</span>
          </strike>
        </div>
        <ul className="scrollbar style-14">
          {plan.groups[0].features.map((feature, i) => (
            <li key={i}>{feature}</li>
          ))}
        </ul>
        <p className="addontag">
          <strong>Additional 20% Off Your Next Order</strong>
        </p>
        <div className="actions">
          <div className="col-6">
            <small className="calltoactn">Talk to Our Team</small>
            <a href="tel:(877)514-4860" className="action-no clearfix pur">
              <span>(877) 514-4860</span>
            </a>
          </div>
          <div className="col-6">
            <small className="calltoactn">Have a Question?</small>
            <a href="#" data-chat="" className="chat">
              <span>Chat With Us</span>
            </a>
          </div>
        </div>
        <a
          href={"/packages/" + plan.slug}
          className="bg-transprent grad-btn activate_package mb-3"
        >
          Package Details
        </a>
        <a
          data-fancybox=""
          title={plan.name + " (" + plan.price + ")"}
          data-src="#popupform"
          href="#popupform"
          className="various grad-btn activate_package"
        >
          Get Started
        </a>
      </div>
    </div>
  );
}
