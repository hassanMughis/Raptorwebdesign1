export default function PackageDetails({ plan }) {
  return (
    <>
      <section className="thankyou-banner-sec" style={{ height: 157 }} />
      <div className="container py-5">
        <div className="row g-5 align-items-start">
          <div className="col-12 col-lg-4 col-md-5">
            <section className="package-card p-5 text-center shadow rounded-4">
              <h2 className="h3 fw-bold mb-2 text-balance">{plan.name}</h2>
              <p className="mb-3">{plan.description}</p>
              <div className="pricebox mb-3">
                <h3>{plan.price}</h3> <strike>{plan.originalPrice}</strike>
              </div>
              <a
                data-fancybox=""
                title={plan.name}
                data-src="#popupform"
                href="#popupform"
                className="btn btn-brand px-4 py-3 rounded-3 fw-semibold various grad-btn activate_package"
              >
                Place Your Order
              </a>
            </section>
          </div>
          <div className="col-12 col-lg-8 col-md-7 mainscroller">
            <h3 className="h2 section-title mb-4">Package Includes</h3>
            {plan.groups.map((group) => (
              <FeatureGroup key={group.title} group={group} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
function FeatureGroup({ group: { title, features } }) {
  return (
    <>
      {title && (
        <h4
          className={
            title === "Additional Features" ? "mb-2" : "mb-2 display-6 ftbold"
          }
        >
          {title}
        </h4>
      )}
      <ul className={"list-group list-group-flush" + (title ? " mb-3" : "")}>
        {features.map((feature, i) => (
          <li key={i} className="list-group-item">
            <div className="feat">
              <span>{feature}</span>
              <span className="check" aria-hidden="true">
                &#10003;
              </span>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
