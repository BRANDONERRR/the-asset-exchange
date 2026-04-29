import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export default function Staff() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    const { data } = await supabase.from("orders").select("*");
    setOrders(data || []);
  }

  async function markShipped(id) {
    await supabase
      .from("orders")
      .update({ status: "shipped" })
      .eq("id", id);

    fetchOrders();
  }

  return (
    <div style={{ padding: 30, background: "#0B0B0B", color: "white" }}>
      <h1 style={{ color: "#D4AF37" }}>Staff Panel</h1>

      {orders.map((o) => (
        <div key={o.id} style={{ background: "#151515", padding: 10, margin: 10 }}>
          <p>Customer: {o.customer_name}</p>
          <p>Status: {o.status}</p>

          <button
            onClick={() => markShipped(o.id)}
            style={{ background: "blue", color: "white", padding: 8 }}
          >
            Mark Shipped
          </button>
        </div>
      ))}
    </div>
  );
}