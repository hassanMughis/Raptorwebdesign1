import { combo } from "../data/packages";
export default function ComboPackage() {
  return (
    <div className="combo-pack-area">
      <div className="cp-heading">
        <h4>{combo.name}</h4>
        <img src="/assets/images/mega-badge.png" alt="" />
      </div>
      <div className="cp-two-col">
        <div className="cp-total">
          <div className="row">
            <div className="col-md-6 lft-side">
              <img src="/assets/images/p-img-4.png" alt="" />
              <strong>{combo.description}</strong>
            </div>
            <div className="col-md-6 ryt-side">
              <strong>{combo.price}</strong> <del>{combo.originalPrice}</del>
            </div>
          </div>
        </div>
        <div className="cp-area">
          <div className="row">
            <div className="col-md-9">
              <div className="row">
                {combo.groups.slice(0, -1).map((group) => (
                  <div key={group.title} className="col-md-4">
                    <div className="cp-holder">
                      <div className="cp-head">{group.title}</div>
                      <ul className="cp-list">
                        <Features group={group} />
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="col-md-3">
              <div className="row">
                <div className="col-md-12">
                  <div className="cp-holder cp-add-on">
                    <div className="cp-head">{combo.groups.at(-1).title}</div>
                    <ul className="cp-list mobilehegit">
                      <Features group={combo.groups.at(-1)} />
                    </ul>
                  </div>
                </div>
                <div className="col-md-12">
                  <div className="cp-holder cp-buy-pack">
                    <a
                      className="order various"
                      title={combo.name + " (" + combo.price + ")"}
                      data-fancybox=""
                      data-src="#popupform"
                      href="#popupform"
                    >
                      GET STARTED TODAY
                    </a>
                    <a
                      href="/packages/combo_package"
                      className="bg-transprent grad-btn activate_package mb-3"
                    >
                      PACKAGE DETAILS
                    </a>
                    <p>Enjoy 20% Off Your Next Order</p>
                    <p>Need more information? Talk to our team.</p>
                    <a href="tel:(877) 514-4860">
                      Toll-Free: <span>(877) 514-4860</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function Features({ group }) {
  return group.features.map((feature, i) => <li key={i}>{feature}</li>);
}
