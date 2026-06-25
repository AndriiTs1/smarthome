"use client";

import { useEffect, useState } from "react";
import { useCameraStream } from "@/hooks/useCameraStream";

const SEND_INTERVAL_MS = 3000;

export default function BroadcastPage() {
  const { videoRef, isActive, error, start, stop, captureFrame } =
    useCameraStream();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  useEffect(() => {
    start();
    return () => stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!isActive) return;

    const send = async () => {
      const frame = captureFrame();
      if (!frame) return;
      setStatus("sending");
      try {
        const res = await fetch("/api/snapshot", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64: frame }),
        });
        setStatus(res.ok ? "sent" : "error");
      } catch {
        setStatus("error");
      }
    };

    send();
    const interval = setInterval(send, SEND_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [isActive, captureFrame]);

  return (
    <main
      style={{
        minHeight: "100dvh",
        background: "#000",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        style={{
          width: "100%",
          flex: 1,
          objectFit: "cover",
          display: isActive ? "block" : "none",
        }}
      />

      <div
        style={{
          padding: "20px 16px calc(20px + env(safe-area-inset-bottom))",
          color: "white",
          textAlign: "center",
          background: "rgba(0,0,0,0.6)",
        }}
      >
        {error ? (
          <p style={{ color: "#ff453a", fontSize: "14px" }}>{error}</p>
        ) : (
          <p style={{ fontSize: "14px", opacity: 0.8 }}>
            {!isActive
              ? "Запуск камеры…"
              : status === "error"
                ? "Ошибка отправки кадра"
                : `Трансляция активна · кадр каждые ${SEND_INTERVAL_MS / 1000}с`}
          </p>
        )}
      </div>
    </main>
  );
}
