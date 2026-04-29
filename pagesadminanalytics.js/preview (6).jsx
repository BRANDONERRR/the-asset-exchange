import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Analytics() {
  const [orders, setOrders] = useState([]);

  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    paidOrders: 0,
    pendingOrders: 0,
  });

  useEffect(() => {
    fetchOrders();
  }, []);

  async function fetchOrders() {
    const { data } = await supabase.from("orders").select("*");

    setOrders(data || []);
    calculateStats(data || []);
  }

  function calculateStats(data) {
    let totalRevenue = 0;
    let paidOrders = 0;
    let pendingOrders = 0;

    data.forEach((order) => {
      totalRevenue += Number(order.total || 0);

      if (order.status === "paid") paidOrders++;
      else pendingOrders++;
    });

    setStats({
      totalOrders: data.length,
      totalRevenue,
      paidOrders,
      pendingOrders,
    });
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>📊 Analytics Dashboard</h1>

      {/* STATS CARDS */}
      <div style={styles.grid}>
        <div style={styles.card}>
          <h3>Total Orders</h3>
          <p>{stats.totalOrders}</p>
        </div>

        <div style={styles.card}>
          <h3>Total Revenue</h3>
          <p>R {stats.totalRevenue}</p>
        </div>

        <div style={styles.card}>
          <h3>Paid Orders</h3>
          <p>{stats.paidOrders}</p>
        </div>

        <div style={styles.card}>
          <h3>Pending Orders</h3>
          <p>{stats.pendingOrders}</p>
        </div>
      </div>

      {/* RECENT ORDERS */}
      <h2 style={{ marginTop: 40 }}>Recent Orders</h2>

      {orders.slice(0, 5).map((o) => (
        <div key={o.id} style={styles.orderCard}>
          <p><b>Customer:</b> {o.customer_name}</p>
          <p><b>Total:</b> R{o.total}</p>
          <p><b>Status:</b> {o.status}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  page: {
    background: "#0B0B0B",
    color: "white",
    minHeight: "100vh",
    padding: "30px",
  },

  title: {
    color: "#D4AF37",
    marginBottom: "20px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "15px",
  },

  card: {
    background: "#151515",
    padding: "20px",
    borderRadius: "10px",
    border: "1px solid #333",
  },

  orderCard: {
    background: "#151515",
    padding: "15px",
    marginTop: "10px",
    borderRadius: "8px",
  },
};