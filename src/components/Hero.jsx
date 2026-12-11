import { heroStats } from "../data/siteData";
import Icon from "./ui/Icon";

const heroChecks = [
  "Verified suppliers",
  "Real-time tracking",
  "Role-based approvals",
];

const trackingSteps = [
  {
    title: "Request submitted",
    meta: "Customer · 09:14",
    state: "done",
    icon: "check",
  },
  {
    title: "Request approved",
    meta: "Supervisor · 10:02",
    state: "done",
    icon: "check",
  },
  {
    title: "Order dispatched",
    meta: "Supplier · In transit",
    state: "active",
    icon: "truck",
  },
  {
    title: "Delivery confirmed",
    meta: "Estimated in 2 days",
    state: "pending",
    icon: "pin",
  },
];

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero__inner">
          <div className="hero__content">
            <span className="eyebrow hero__eyebrow">
              Engineering supply, simplified
            </span>

            <h1 className="hero__title" id="hero-title">
              Building Connections.
              <br />
              <span>Supplying Solutions.</span>
            </h1>

            <p className="hero__description">
              EngiSphere brings customers, supervisors and suppliers onto one
              platform — from material requests and approvals to dispatch and
              delivery.
            </p>

            <div className="hero__buttons">
              <a className="btn btn--primary" href="#products">
                Explore products
                <Icon name="arrowRight" size={18} />
              </a>
              <a className="btn btn--outline" href="#services">
                How it works
              </a>
            </div>

            <ul className="hero__checks">
              {heroChecks.map((item) => (
                <li key={item}>
                  <Icon name="check" size={15} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero__visual">
            <div className="tracking">
              <div className="tracking__chip tracking__chip--top">
                <Icon name="check" size={15} />
                <span>98% on-time delivery</span>
              </div>

              <div className="tracking__card">
                <div className="tracking__head">
                  <div>
                    <span className="tracking__label">Live order</span>
                    <p className="tracking__id">#ES-2048</p>
                  </div>
                  <span className="status-pill">
                    <span className="status-pill__dot" />
                    In transit
                  </span>
                </div>

                <div className="tracking__meta">
                  <div>
                    <span>Project</span>
                    <strong>Riverside Tower</strong>
                  </div>
                  <div>
                    <span>Delivery</span>
                    <strong>Thu, 14 Dec</strong>
                  </div>
                </div>

                <div className="tracking__timeline">
                  {trackingSteps.map((step) => (
                    <div
                      key={step.title}
                      className={`tracking-step tracking-step--${step.state}`}
                    >
                      <span className="tracking-step__dot">
                        <Icon name={step.icon} size={15} />
                      </span>
                      <div className="tracking-step__body">
                        <p className="tracking-step__title">{step.title}</p>
                        <p className="tracking-step__meta">{step.meta}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="tracking__footer">
                  <div className="tracking__progress">
                    <span />
                  </div>
                  <span className="tracking__progress-label">72% complete</span>
                </div>
              </div>

              <div className="tracking__chip tracking__chip--bottom">
                <Icon name="package" size={15} />
                <span>3 suppliers matched</span>
              </div>
            </div>
          </div>
        </div>

        <ul className="hero__stats">
          {heroStats.map((stat) => (
            <li className="hero-stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
