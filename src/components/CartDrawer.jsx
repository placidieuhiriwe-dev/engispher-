import { useState } from "react";
import Icon from "./ui/Icon";

export default function CartDrawer({ open, cart, onClose, onChangeQuantity, onSubmit }) {
  const [project, setProject] = useState("");
  const [notes, setNotes] = useState("");
  const total = cart.reduce(
    (sum, item) => sum + Number(item.price.replace(/[^0-9.]/g, "")) * item.quantity,
    0
  );

  if (!open) return null;

  return (
    <div className="drawer-overlay" role="presentation" onMouseDown={onClose}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="cart-drawer__header">
          <div>
            <span className="eyebrow">Procurement request</span>
            <h2 id="cart-title">Request basket</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Close basket">
            <Icon name="close" size={20} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-drawer__empty">
            <Icon name="package" size={42} />
            <h3>Your basket is empty</h3>
            <p>Add materials from the catalogue to create a procurement request.</p>
          </div>
        ) : (
          <>
            <div className="cart-drawer__items">
              {cart.map((item) => (
                <article className="cart-item" key={item.id}>
                  <span className={`cart-item__icon cart-item__icon--${item.tone}`}>
                    <Icon name={item.icon} size={24} />
                  </span>
                  <div className="cart-item__body">
                    <strong>{item.name}</strong>
                    <span>{item.supplier}</span>
                    <div className="cart-item__controls">
                      <button type="button" onClick={() => onChangeQuantity(item.id, item.quantity - 1)} aria-label={`Decrease ${item.name}`}>
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => onChangeQuantity(item.id, item.quantity + 1)} aria-label={`Increase ${item.name}`}>
                        +
                      </button>
                    </div>
                  </div>
                  <strong className="cart-item__price">
                    ${(Number(item.price.replace(/[^0-9.]/g, "")) * item.quantity).toFixed(2)}
                  </strong>
                </article>
              ))}
            </div>

            <form
              className="cart-drawer__form"
              onSubmit={(event) => {
                event.preventDefault();
                onSubmit({ project, notes });
              }}
            >
              <label>
                Project name
                <input value={project} onChange={(event) => setProject(event.target.value)} placeholder="e.g. Riverside Tower" required />
              </label>
              <label>
                Request notes
                <textarea value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Delivery instructions or specifications" rows="3" />
              </label>
              <div className="cart-drawer__total">
                <span>Estimated total</span>
                <strong>${total.toFixed(2)}</strong>
              </div>
              <button type="submit" className="btn btn--primary btn--block">Submit for approval</button>
            </form>
          </>
        )}
      </aside>
    </div>
  );
}
