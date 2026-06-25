"use client";

import { useEffect, useState } from "react";

interface Props {
  onCapture: (base64: string) => void;
}

const POLL_INTERVAL_MS = 3000;

export default function RemoteFeed({ onCapture }: Props) {
  const [imageData, setImageData] = useState<string | null>(null);
  const [updatedAt, setUpdatedAt] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let active = true;

    const poll = async () => {
      try {
        const res = await fetch("/api/snapshot", { cache: "no-store" });
        if (res.status === 404) {
          if (active) {
            setImageData(null);
            setError("iPhone ещё не подключился — открой /dashboard/camera/broadcast в Safari на телефоне");
          }
          return;
        }
        if (!res.ok) throw new Error(String(res.status));
        const data = await res.json();
        if (active) {
          setImageData(data.imageBase64);
          setUpdatedAt(data.timestamp);
          setError(null);
        }
      } catch {
        if (active) setError("Нет соединения с сервером");
      }
    };

    poll();
    const interval = setInterval(poll, POLL_INTERVAL_MS);
    const tick = setInterval(() => setNow(Date.now()), 1000);
    return () => {
      active = false;
      clearInterval(interval);
      clearInterval(tick);
    };
  }, []);

  const handleAnalyze = () => {
    if (imageData) onCapture(imageData);
  };

  const secondsAgo =
    updatedAt && now ? Math.round((now - updatedAt) / 1000) : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div
        style={{
          position: "relative",
          background: "#000",
          borderRadius: "16px",
          overflow: "hidden",
          width: "100%",
          aspectRatio: "16/9",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {imageData ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`data:image/jpeg;base64,${imageData}`}
            alt="Камера iPhone"
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.3)" }}>
            Ожидание трансляции с iPhone…
          </p>
        )}
        {secondsAgo !== null && (
          <div
            style={{
              position: "absolute",
              bottom: "12px",
              left: "12px",
              fontSize: "11px",
              fontFamily: "monospace",
              color: "rgba(255,255,255,0.4)",
              background: "rgba(0,0,0,0.4)",
              padding: "3px 8px",
              borderRadius: "6px",
            }}
          >
            обновлено {secondsAgo}с назад
          </div>
        )}
      </div>

      {error && (
        <div
          style={{
            padding: "10px 14px",
            borderRadius: "12px",
            background: "rgba(255,59,48,0.1)",
            border: "0.5px solid rgba(255,59,48,0.2)",
            fontSize: "13px",
            color: "var(--danger)",
          }}
        >
          {error}
        </div>
      )}

      <button
        onClick={handleAnalyze}
        disabled={!imageData}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          padding: "13px",
          borderRadius: "14px",
          fontSize: "14px",
          fontWeight: "600",
          background: imageData ? "var(--accent)" : "var(--bg)",
          border: imageData ? "none" : "0.5px solid var(--border-strong)",
          color: imageData ? "white" : "var(--text-tertiary)",
          cursor: imageData ? "pointer" : "not-allowed",
          boxShadow: imageData ? "0 4px 16px rgba(0,122,255,0.3)" : "none",
        }}
      >
        Анализировать
      </button>
    </div>
  );
}
