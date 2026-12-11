import Icon from "./ui/Icon";

const roleLabels = {
  customer: "Customer",
  supervisor: "Supervisor",
  supplier: "Supplier",
};

export default function ProcurementDashboard({ role, setRole, orders, onUpdateStatus, onBrowse }) {
  const pending = orders.filter((order) => order.status === "Pending approval").length;
  const inProgress = orders.filter((order) => order.status !== "Pending approval" && order.status !== "Delivered").length;

  return (
    <section className="section dashboard" id="orders" aria-labelledby="orders-title">
      <div className="container">
        <div className="dashboard__head">
          <div>
            <span className="eyebrow">Procurement workspace</span>
            <h2 id="orders-title">Your orders</h2>
            <p>Manage requests and track the procurement lifecycle.</p>
          </div>
          <label className="role-picker">
            <span>Active role</span>
            <select value={role} onChange={(event) => setRole(event.target.value)}>
              {Object.entries(roleLabels).map(([value, label]) => (
                <option value={value} key={value}>{label}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="dashboard__stats">
          <article><span>Total requests</span><strong>{orders.length}</strong></article>
          <article><span>Pending approval</span><strong>{pending}</strong></article>
          <article><span>In progress</span><strong>{inProgress}</strong></article>
          <article><span>Workspace role</span><strong>{roleLabels[role]}</strong></article>
        </div>

        {orders.length === 0 ? (
          <div className="dashboard__empty">
            <Icon name="clipboard" size={42} />
            <h3>No procurement requests yet</h3>
            <p>Browse the catalogue and submit a basket to begin.</p>
            <button type="button" className="btn btn--primary" onClick={onBrowse}>Browse products</button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <article className="order-card" key={order.id}>
                <div className="order-card__top">
                  <div>
                    <span className={`status status--${order.status.toLowerCase().replaceAll(" ", "-")}`}>{order.status}</span>
                    <h3>{order.project}</h3>
                    <p>{order.id} · {new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <strong className="order-card__total">${order.total.toFixed(2)}</strong>
                </div>
                <div className="order-card__items">
                  {order.items.map((item) => (
                    <span key={item.id}>{item.quantity} × {item.name}</span>
                  ))}
                </div>
                {order.notes && <p className="order-card__notes">Note: {order.notes}</p>}
                <div className="order-card__actions">
                  {role === "supervisor" && order.status === "Pending approval" && (
                    <>
                      <button type="button" className="btn btn--primary btn--sm" onClick={() => onUpdateStatus(order.id, "Approved")}>Approve request</button>
                      <button type="button" className="btn btn--ghost btn--sm" onClick={() => onUpdateStatus(order.id, "Rejected")}>Reject</button>
                    </>
                  )}
                  {role === "supplier" && order.status === "Approved" && (
                    <button type="button" className="btn btn--primary btn--sm" onClick={() => onUpdateStatus(order.id, "In transit")}>Dispatch order</button>
                  )}
                  {role === "supplier" && order.status === "In transit" && (
                    <button type="button" className="btn btn--primary btn--sm" onClick={() => onUpdateStatus(order.id, "Delivered")}>Confirm delivery</button>
                  )}
                  {role === "customer" && order.status !== "Delivered" && order.status !== "Rejected" && (
                    <span className="order-card__waiting">Waiting for {order.status === "Pending approval" ? "supervisor approval" : "supplier updates"}</span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
