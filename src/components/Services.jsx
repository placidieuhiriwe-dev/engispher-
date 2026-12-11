import { services } from "../data/siteData";
import Icon from "./ui/Icon";
import SectionHeading from "./ui/SectionHeading";

export default function Services() {
  return (
    <section
      className="section services"
      id="services"
      aria-labelledby="services-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow="One platform, three roles"
          id="services-title"
          title="Everything your supply chain needs"
          description="Customers request, supervisors approve and suppliers deliver — all inside one connected, trackable workspace."
          align="center"
        />

        <div className="services__grid">
          {services.map((service) => (
            <article
              className={`service-card service-card--${service.tone}`}
              key={service.role}
            >
              <div className="service-card__top">
                <span className="service-card__icon">
                  <Icon name={service.icon} size={26} />
                </span>
                <span className="service-card__role">{service.role}</span>
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <ul>
                {service.points.map((point) => (
                  <li key={point}>
                    <Icon name="check" size={18} />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
