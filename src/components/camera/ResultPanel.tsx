"use client";

interface Props {
  result: string | null;
  isLoading: boolean;
}

export default function ResultPanel({ result, isLoading }: Props) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <div
        style={{
          minHeight: "120px",
          padding: "16px",
          borderRadius: "16px",
          background: "var(--bg)",
          border: "0.5px solid var(--border)",
        }}
      >
        {isLoading && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              color: "var(--text-tertiary)",
            }}
          >
            <div style={{ display: "flex", gap: "4px" }}>
              {[0, 150, 300].map((d) => (
                <span
                  key={d}
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "var(--accent)",
                    animation: "bounce 1s infinite",
                    animationDelay: `${d}ms`,
                    display: "block",
                  }}
                />
              ))}
            </div>
            <span style={{ fontSize: "14px" }}>
              llava анализирует изображение...
            </span>
            <style>{`@keyframes bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-5px)} }`}</style>
          </div>
        )}

        {!isLoading && !result && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "88px",
              gap: "8px",
              color: "var(--text-tertiary)",
            }}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <p style={{ fontSize: "14px" }}>Нажми «Анализировать»</p>
          </div>
        )}

        {!isLoading && result && (
          <p
            style={{
              fontSize: "14px",
              lineHeight: "1.7",
              color: "var(--text)",
              whiteSpace: "pre-wrap",
            }}
          >
            {result}
          </p>
        )}
      </div>

      {result && (
        <button
          onClick={() => navigator.clipboard.writeText(result)}
          style={{
            alignSelf: "flex-end",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "6px 12px",
            borderRadius: "8px",
            fontSize: "12px",
            background: "var(--bg)",
            border: "0.5px solid var(--border-strong)",
            color: "var(--text-secondary)",
            cursor: "pointer",
          }}
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="9" y="9" width="13" height="13" rx="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
          Копировать
        </button>
      )}
    </div>
  );
}
