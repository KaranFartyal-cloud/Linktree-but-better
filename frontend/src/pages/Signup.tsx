import { type FormEvent, useState } from "react";

import { useNavigate } from "react-router-dom";

import { useAppDispatch } from "../app/hooks";

import { signupUser } from "../features/auth/authApi";

const API_URL = import.meta.env.VITE_API_URL;

export default function Signup() {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    setError("");

    setLoading(true);

    try {
      await signupUser(dispatch, name, email, password);

      navigate("/dashboard");
    } catch (error: any) {
      setError(error.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    window.location.href = `${API_URL}/api/auth/google`;
  };

  return (
    <div>
      <h1>Create Account</h1>

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={6}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating account..." : "Create account"}
        </button>
      </form>

      <button type="button" onClick={handleGoogleSignup}>
        Continue with Google
      </button>
    </div>
  );
}
