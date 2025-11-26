import React, { useState } from "react";

export default function AutoApplyButton() {
  const [status, setStatus] = useState<string>("idle");
  const start = async () => {
    setStatus("pending");
    try {
      const res = await fetch("/api/auto-apply", { method: "POST", headers: {'Content-Type':'application/json'}, body: JSON.stringify({ userId: 'user-demo' }) });
      if (res.ok) {
        const data = await res.json();
        setStatus("started");
      } else {
        setStatus("error");
      }
    } catch(e) {
      setStatus("error");
    }
  };

  return (
    <div>
      <button onClick={start} disabled={status === "pending"} style={{ padding: '8px 16px' }}>Start Auto-Apply</button>
      <div style={{ marginTop: 12 }}>Status: <strong>{status}</strong></div>
    </div>
  );
}
