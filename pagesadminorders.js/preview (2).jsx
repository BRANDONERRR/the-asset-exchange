import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    const { data } = await supabase
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false });

    setOrders(data || []);
  }

  async function markPaid(id) {
    await supabase
      .from("orders")
      .update({ status: "paid" })
      .eq("id", id);

    fetchOrders();
  }

  return (
    <div style={{ padding: 30, background: "#0B0B0B", color: "white" }}>
      <h1 style={{ color: "#D4AF37" }}>Orders Dashboard</h1>

      {orders.map((o) => (
        <div key={o.id} style={{
          background: "#151515",
          margin: "10px 0",
          padding: "15px"
        }}>
          <p><b>Customer:</b> {o.customer_name}</p>
          <p><b>Total:</b> R{o.total}</p>
          <p><b>Status:</b> {o.status}</p>

          {o.status !== "paid" && (
            <button
              onClick={() => markPaid(o.id)}
              style={{
                background: "green",
                color: "white",
                padding: "8px",
                border: "none"
              }}
            >
              Mark as Paid
            </button>
          )}
        </div>
      ))}
    </div>
  );
}