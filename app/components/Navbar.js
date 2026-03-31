"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <nav
      style={{
        padding: "15px 20px",
        backgroundColor: "#2563eb",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>Todo Dashboard</h2>

      <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
        <Link href="/dashboard" style={{ color: "white", textDecoration: "none" }}>
          Dashboard
        </Link>

        <button
          onClick={handleLogout}
          style={{
            padding: "8px 14px",
            border: "none",
            borderRadius: "6px",
            backgroundColor: "white",
            color: "#2563eb",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}