"use client";

import { useRouter } from "next/navigation";
import { ICONS } from "./ModuleIcons";

interface Props {
  id: string;
  label: string;
  desc: string;
  icon: string;
  color: string;
  href: string;
  status: string;
}

export default function ModuleCard({
  label,
  desc,
  icon,
  color,
  href,
  status,
}: Props) {
  const router = useRouter();
  const isActive = status === "active";

  return (
    <button
      onClick={() => isActive && router.push(href)}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "16px",
        padding: "20px",
        borderRadius: "20px",
        background: "var(--bg-card)",
        border: "0.5px solid var(--border)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        cursor: isActive ? "pointer" : "default",
        opacity: isActive ? 1 : 0.5,
        transition: "transform 0.15s ease, box-shadow 0.15s ease",
        textAlign: "center",
        width: "100%",
      }}
      onMouseEnter={(e) => {
        if (!isActive) return;
        e.currentTarget.style.transform = "scale(1.02)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "14px",
          background: color + "20",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color,
        }}
      >
        {ICONS[icon]}
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "4px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
          }}
        >
          <p
            style={{
              fontSize: "15px",
              fontWeight: "600",
              color: "var(--text)",
            }}
          >
            {label}
          </p>
          {isActive && (
            <span
              style={{
                fontSize: "9px",
                fontWeight: "700",
                padding: "2px 6px",
                borderRadius: "20px",
                background: "var(--success-light)",
                color: "var(--success)",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Live
            </span>
          )}
        </div>
        <p
          style={{
            fontSize: "12px",
            color: "var(--text-tertiary)",
            lineHeight: "1.4",
          }}
        >
          {desc}
        </p>
      </div>
    </button>
  );
}
