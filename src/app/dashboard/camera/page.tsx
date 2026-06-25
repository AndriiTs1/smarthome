"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import CameraFeed from "@/components/camera/CameraFeed";
import RemoteFeed from "@/components/camera/RemoteFeed";
import ModeSelector from "@/components/camera/ModeSelector";
import ResultPanel from "@/components/camera/ResultPanel";

export default function CameraPage() {
  const router = useRouter();
  const [source, setSource] = useState<"local" | "remote">("local");
  const [mode, setMode] = useState("describe");
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCapture = async (imageBase64: string) => {
    setIsLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64, mode }),
      });
      const data = await res.json();
      setResult(data.result ?? data.error ?? "Нет ответа");
    } catch (e) {
      setResult("Ошибка: " + String(e));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .cam-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 16px;
          height: 52px;
          background: var(--bg-card);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom: 0.5px solid var(--border);
          position: sticky;
          top: 0;
          width: 100vw;
          z-index: 20;
        }

        /* Desktop */
        .cam-grid {
          display: grid;
          grid-template-columns: 1fr 300px;
          gap: 16px;
          padding: 16px;
          max-width: 1100px;
          margin: 0 auto;
        }
        .cam-left {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        /* Mobile */
        @media (max-width: 768px) {
          .cam-grid {
            display: block;
            padding: 0;
          }
          .cam-left {
            gap: 0;
          }
          .cam-video-sticky {
            position: sticky;
            top: 52px;
            z-index: 10;
            background: var(--bg);
            padding: 12px 12px 0;
          }
          .cam-scroll-content {
            padding: 12px;
            display: flex;
            flex-direction: column;
            gap: 12px;
          }
          .cam-desktop-only {
            display: none;
          }
        }

        @media (min-width: 769px) {
          .cam-video-sticky {
            display: contents;
          }
          .cam-scroll-content {
            display: contents;
          }
          .cam-mobile-only {
            display: none;
          }
        }
      `}</style>

      {/* Header */}
      <header className="cam-header">
        <button
          onClick={() => router.push("/")}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "4px",
            background: "none",
            border: "none",
            color: "var(--accent)",
            fontSize: "15px",
            cursor: "pointer",
            padding: "4px 0",
            minWidth: "80px",
          }}
        >
          <svg
            width="10"
            height="16"
            viewBox="0 0 10 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M8 2L2 8l6 6" />
          </svg>
          Главная
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <div
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "8px",
              background: "rgba(88,86,214,0.15)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#5856d6"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M23 7l-7 5 7 5V7z" />
              <rect x="1" y="5" width="15" height="14" rx="2" />
            </svg>
          </div>
          <span
            style={{
              fontSize: "15px",
              fontWeight: "600",
              color: "var(--text)",
            }}
          >
            Камера
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            minWidth: "80px",
            justifyContent: "flex-end",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "var(--success)",
              display: "block",
            }}
          />
          <span style={{ fontSize: "12px", color: "var(--text-tertiary)" }}>
            llava:7b
          </span>
        </div>
      </header>

      <main
        style={{ background: "var(--bg)", minHeight: "calc(100dvh - 52px)" }}
      >
        {/* DESKTOP layout */}
        <div className="cam-grid cam-desktop-only">
          <div className="cam-left">
            <Card title="Камера" color="#5856d6">
              <SourceTabs source={source} onChange={setSource} />
              {source === "local" ? (
                <CameraFeed onCapture={handleCapture} />
              ) : (
                <RemoteFeed onCapture={handleCapture} />
              )}
            </Card>
            <Card title="Результат AI" color="#bf5af2">
              <ResultPanel result={result} isLoading={isLoading} />
            </Card>
          </div>
          <Card title="Режим анализа" color="#007aff">
            <ModeSelector current={mode} onChange={setMode} />
          </Card>
        </div>

        {/* MOBILE layout */}
        <div className="cam-mobile-only">
          {/* Sticky video */}
          <div className="cam-video-sticky">
            <SourceTabs source={source} onChange={setSource} />
            {source === "local" ? (
              <CameraFeed onCapture={handleCapture} />
            ) : (
              <RemoteFeed onCapture={handleCapture} />
            )}
          </div>

          {/* Scrollable content */}
          <div className="cam-scroll-content">
            <Card title="Режим анализа" color="#007aff">
              <ModeSelector current={mode} onChange={setMode} />
            </Card>
            <Card title="Результат AI" color="#bf5af2">
              <ResultPanel result={result} isLoading={isLoading} />
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}

function SourceTabs({
  source,
  onChange,
}: {
  source: "local" | "remote";
  onChange: (source: "local" | "remote") => void;
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: "6px",
        marginBottom: "12px",
      }}
    >
      {(
        [
          { id: "local", label: "Эта камера" },
          { id: "remote", label: "iPhone" },
        ] as const
      ).map((tab) => {
        const isActive = source === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            style={{
              flex: 1,
              padding: "8px 0",
              borderRadius: "10px",
              fontSize: "13px",
              fontWeight: "600",
              border: "none",
              background: isActive ? "var(--accent)" : "var(--bg)",
              color: isActive ? "white" : "var(--text-tertiary)",
              cursor: "pointer",
            }}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

function Card({
  title,
  color,
  children,
}: {
  title: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        background: "var(--bg-card)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderRadius: "20px",
        border: "0.5px solid var(--border)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "12px 16px",
          borderBottom: "0.5px solid var(--border)",
        }}
      >
        <div
          style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: color,
          }}
        />
        <span
          style={{
            fontSize: "12px",
            fontWeight: "600",
            color: "var(--text-secondary)",
            letterSpacing: "0.04em",
          }}
        >
          {title}
        </span>
      </div>
      <div style={{ padding: "16px" }}>{children}</div>
    </div>
  );
}
