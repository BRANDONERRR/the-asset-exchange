import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function signUp() {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) return alert(error.message);

    alert("Check your email to confirm account");
  }

  async function signIn() {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) return alert(error.message);

    window.location.href = "/account";
  }

  return (
    <div style={styles.page}>
      <h1 style={{ color: "#D4AF37" }}>Customer Account</h1>

      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} style={styles.input} />
      <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} style={styles.input} />

      <button onClick={signUp} style={styles.button}>Sign Up</button>
      <button onClick={signIn} style={styles.button}>Login</button>
    </div>
  );
}

const styles = {
  page: { background: "#0B0B0B", color: "white", padding: 40, minHeight: "100vh" },
  input: { display: "block", margin: "10px 0", padding: 10 },
  button: { background: "#D4AF37", padding: 10, marginRight: 10, border: "none" }
};