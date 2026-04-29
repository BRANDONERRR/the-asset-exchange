import { useEffect, useState } from "react";

export default function Checkout() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(saved);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // PAYFAST CONFIG (replace these)
  const merchant_id = "YOUR_MERCHANT_ID";
  const merchant_key = "YOUR_MERCHANT_KEY";
  const return_url = "https://your-site.vercel.app/success";
  const cancel_url = "https://your-site.vercel.app/cancel";
  const notify_url = "https://your-site.vercel.app/api/payfast-webhook";

  return (
    <div style={{ padding: 40, background: "#0B0B0B", color: "white" }}>
      <h1 style={{ color: "#D4AF37" }}>Checkout</h1>

      <p>Total: R{total}</p>

      <form
        action="https://www.payfast.co.za/eng/process"
        method="POST"
      >
        <input type="hidden" name="merchant_id" value={merchant_id} />
        <input type="hidden" name="merchant_key" value={merchant_key} />

        <input type="hidden" name="amount" value={total} />
        <input type="hidden" name="item_name" value="The Asset Exchange Order" />

        <input type="hidden" name="return_url" value={return_url} />
        <input type="hidden" name="cancel_url" value={cancel_url} />
        <input type="hidden" name="notify_url" value={notify_url} />

        <button
          type="submit"
          style={{
            background: "#D4AF37",
            padding: "12px",
            border: "none",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Pay Now with PayFast
        </button>
      </form>
    </div>
  );
}