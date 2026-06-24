"use client";

import { useCameraStream } from "@/hooks/useCameraStream";

interface Props {
  onCapture: (base64: string) => void;
}

export default function CameraFeed({ onCapture }: Props) {
  const {
    videoRef,
    isActive,
    devices,
    selectedDevice,
    setSelectedDevice,
    resolution,
    error,
    start,
    stop,
    captureFrame,
  } = useCameraStream();

  const handleAnalyze = () => {
    const frame = captureFrame();
    if (frame) onCapture(frame);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {devices.length > 1 && (
        <select
          value={selectedDevice}
          onChange={(e) => {
            setSelectedDevice(e.target.value);
            start(e.target.value);
          }}
          style={{
            width: "100%",
            padding: "10px 14px",
            borderRadius: "12px",
            fontSize: "14px",
            background: "var(--bg)",
            border: "0.5px solid var(--border-strong)",
            color: "var(--text)",
            outline: "none",
          }}
        >
          {devices.map((d) => (
            <option key={d.deviceId} value={d.deviceId}>
              {d.label}
            </option>
          ))}
        </select>
      )}

      {/* Video */}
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
        <video
          ref={videoRef}
          autoPlay
          playsInline
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: isActive ? "block" : "none",
          }}
        />
        {!isActive && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
            }}
          >
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "20px",
                background: "rgba(255,255,255,0.06)",
                border: "0.5px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="rgba(255,255,255,0.3)"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M23 7l-7 5 7 5V7z" />
                <rect x="1" y="5" width="15" height="14" rx="2" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            </div>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.3)" }}>
              Камера не подключена
            </p>
          </div>
        )}
        {isActive && resolution.w > 0 && (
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
              backdropFilter: "blur(4px)",
            }}
          >
            {resolution.w}×{resolution.h}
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

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={() => (isActive ? stop() : start(selectedDevice))}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "13px",
            borderRadius: "14px",
            fontSize: "14px",
            fontWeight: "500",
            background: "var(--bg)",
            border: "0.5px solid var(--border-strong)",
            color: "var(--text)",
            cursor: "pointer",
            transition: "opacity 0.15s",
          }}
        >
          {isActive ? (
            <>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <rect x="6" y="4" width="4" height="16" />
                <rect x="14" y="4" width="4" height="16" />
              </svg>
              Выключить
            </>
          ) : (
            <>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M23 7l-7 5 7 5V7z" />
                <rect x="1" y="5" width="15" height="14" rx="2" />
              </svg>
              Включить
            </>
          )}
        </button>
        <button
          onClick={handleAnalyze}
          disabled={!isActive}
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "13px",
            borderRadius: "14px",
            fontSize: "14px",
            fontWeight: "600",
            background: isActive ? "var(--accent)" : "var(--bg)",
            border: isActive ? "none" : "0.5px solid var(--border-strong)",
            color: isActive ? "white" : "var(--text-tertiary)",
            cursor: isActive ? "pointer" : "not-allowed",
            transition: "opacity 0.15s",
            boxShadow: isActive ? "0 4px 16px rgba(0,122,255,0.3)" : "none",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
          Анализировать
        </button>
      </div>
    </div>
  );
}
