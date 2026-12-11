import { useEffect, useState } from "react";
import { navLinks } from "../data/siteData";
import Icon from "./ui/Icon";

export default function Navbar({ role, setRole, cartCount, onOpenCart }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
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

        <nav className="navbar__nav" aria-label="Primary">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={index === 0 ? "is-active" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <select
            className="navbar__role"
            value={role}
            onChange={(event) => setRole(event.target.value)}
            aria-label="Active workspace role"
          >
            <option value="customer">Customer</option>
            <option value="supervisor">Supervisor</option>
            <option value="supplier">Supplier</option>
          </select>
          <button type="button" className="navbar__cart" onClick={onOpenCart} aria-label={`Open basket with ${cartCount} items`}>
            <Icon name="package" size={18} />
            Basket
            <span>{cartCount}</span>
          </button>
          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((open) => !open)}
          >
            <Icon name={isOpen ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="navbar__panel" id="mobile-menu">
          <nav className="navbar__mobile-nav" aria-label="Mobile">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className="navbar__mobile-actions">
            <select
              className="navbar__role navbar__role--mobile"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              aria-label="Active workspace role"
            >
              <option value="customer">Customer</option>
              <option value="supervisor">Supervisor</option>
              <option value="supplier">Supplier</option>
            </select>
            <button
              type="button"
              className="btn btn--primary btn--block"
              onClick={() => {
                onOpenCart();
                closeMenu();
              }}
            >
              Open basket ({cartCount})
              <Icon name="package" size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
