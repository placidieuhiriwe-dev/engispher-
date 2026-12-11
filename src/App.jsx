import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import ProcurementDashboard from "./components/ProcurementDashboard";

function App() {
  const [role, setRole] = useState(() => localStorage.getItem("es-role") || "customer");
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem("es-cart") || "[]"));
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem("es-orders") || "[]"));
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => localStorage.setItem("es-role", role), [role]);
  useEffect(() => localStorage.setItem("es-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("es-orders", JSON.stringify(orders)), [orders]);

  const addToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const changeQuantity = (id, quantity) => {
    setCart((current) =>
      quantity > 0
        ? current.map((item) => (item.id === id ? { ...item, quantity } : item))
        : current.filter((item) => item.id !== id)
    );
  };

  const submitRequest = ({ project, notes }) => {
    if (!cart.length) return;
    const now = new Date();
    const order = {
      id: `ES-${now.getTime().toString().slice(-6)}`,
      project: project || "Unassigned project",
      notes,
      items: cart,
      status: "Pending approval",
      createdAt: now.toISOString(),
      total: cart.reduce(
        (sum, item) => sum + Number(item.price.replace(/[^0-9.]/g, "")) * item.quantity,
        0
      ),
    };
    setOrders((current) => [order, ...current]);
    setCart([]);
    setCartOpen(false);
    document.getElementById("orders")?.scrollIntoView({ behavior: "smooth" });
  };

  const updateOrderStatus = (id, status) => {
    setOrders((current) =>
      current.map((order) => (order.id === id ? { ...order, status } : order))
    );
  };

  return (
    <>
      <Navbar
        role={role}
        setRole={setRole}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => setCartOpen(true)}
      />
      <Home onAddToCart={addToCart} />
      <ProcurementDashboard
        role={role}
        setRole={setRole}
        orders={orders}
        onUpdateStatus={updateOrderStatus}
        onBrowse={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
      />
      <CartDrawer
        open={cartOpen}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onChangeQuantity={changeQuantity}
        onSubmit={submitRequest}
      />
      <Footer />
    </>
  );
}

export default App;
