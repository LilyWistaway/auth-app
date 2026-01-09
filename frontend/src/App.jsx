import { useState } from "react";
import { signup, signin } from "./api";

export default function App() {
  const [mode, setMode] = useState("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("customer");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    try {
      if (mode === "signup") {
        const res = await signup({ email, password, role });
        setMessage(res.message);
      } else {
        const res = await signin({ email, password });
        setMessage(res.message);
      }
    } catch (err) {
      setMessage(err.message);
    }
  }

  return (
    <div
      style={{ maxWidth: 420, margin: "48px auto", fontFamily: "sans-serif" }}
    >
      <h1>{mode === "signup" ? "Sign Up" : "Sign In"}</h1>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: 8 }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: 8 }}
        />

        {mode === "signup" && (
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{ padding: 8 }}
          >
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>
        )}

        <button type="submit" style={{ padding: 10 }}>
          {mode === "signup" ? "Create Account" : "Login"}
        </button>
      </form>

      <button
        onClick={() => setMode(mode === "signup" ? "signin" : "signup")}
        style={{ marginTop: 16 }}
      >
        Switch to {mode === "signup" ? "Sign In" : "Sign Up"}
      </button>

      {message && (
        <p style={{ marginTop: 16, padding: 10, border: "1px solid #ccc" }}>
          {message}
        </p>
      )}
    </div>
  );
}
