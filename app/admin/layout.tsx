
"use client";

import { useState, useEffect } from "react";
import "./admin.css";

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "amani2026";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [err, setErr] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const stored = sessionStorage.getItem("amani_admin");
    if (stored === ADMIN_PASSWORD) setAuthed(true);
    setChecking(false);
  }, []);

  const login = () => {
    if (pw === ADMIN_PASSWORD) {
      sessionStorage.setItem("amani_admin", pw);
      setAuthed(true);
      setErr(false);
    } else {
      setErr(true);
    }
  };

  if (checking) return null;

  if (!authed) {
    return (
      <div className="admin-gate">
        <div className="admin-gate-box">
          <p className="admin-gate-eyebrow">Amani Wishes</p>
          <h1 className="admin-gate-title">Admin Access</h1>
          <input
            type="password"
            className={`admin-gate-input ${err ? "admin-gate-input--err" : ""}`}
            placeholder="Enter password"
            value={pw}
            onChange={(e) => { setPw(e.target.value); setErr(false); }}
            onKeyDown={(e) => e.key === "Enter" && login()}
            autoFocus
          />
          {err && <p className="admin-gate-err">Incorrect password</p>}
          <button className="admin-gate-btn" onClick={login}>Enter</button>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}