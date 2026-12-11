import { contactDetails, footerColumns } from "../data/siteData";
import Icon from "./ui/Icon";

const socialLinks = [
  { label: "in", name: "LinkedIn" },
  { label: "X", name: "X" },
  { label: "f", name: "Facebook" },
  { label: "ig", name: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a
              className="brand brand--footer"
              href="#home"
              aria-label="EngiSphere Supply and Link — home"
            >
              <span className="brand__mark" aria-hidden="true">
                E
              </span>
              <span className="brand__text">
                <span className="brand__name">
                  Engi<span>Sphere</span>
                </span>
                <span className="brand__tag">Supply &amp; Link</span>
              </span>
            </a>

            <p className="footer__about">
              Connecting customers, supervisors and suppliers through smarter,
              more transparent engineering procurement.
            </p>

            <div className="footer__social">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#contact"
                  aria-label={`EngiSphere on ${social.name}`}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          {footerColumns.map((column) => (
            <div className="footer__col" key={column.title}>
              <h4>{column.title}</h4>
              <ul className="footer__links">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer__col">
            <h4>Contact</h4>
            <ul className="footer__contact">
              {contactDetails.map((item) => (
                <li key={item.text}>
                  <Icon name={item.icon} size={17} />
                  <a href={item.href}>{item.text}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 EngiSphere Supply &amp; Link. All rights reserved.</p>
          <div className="footer__legal">
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#security">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
