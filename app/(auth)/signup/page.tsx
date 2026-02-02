"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // 🔥 CRITICAL
    setError("");


    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json", // 🔥 REQUIRED
      },
      body: JSON.stringify(form), // 🔥 REQUIRED
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.error);
      return;
    }

    router.push("/login");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl w-96 shadow-lg"
      >
        <h2 className="text-2xl font-bold mb-6">Create Account</h2>

        {error && <p className="text-red-500 mb-4">{error}</p>}

        <input
          className="input mb-3"
          name="name"               // 🔥 REQUIRED
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          className="input mb-3"
          name="email"              // 🔥 REQUIRED
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <input
          className="input mb-6"
          name="password"           // 🔥 REQUIRED
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <button type="submit" className="btn-primary">
          Sign Up
        </button>
      </form>
    </div>
  );
}
