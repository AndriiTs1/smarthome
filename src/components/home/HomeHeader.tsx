export default function HomeHeader() {
  return (
    <div style={{ textAlign: "center", marginBottom: "48px" }}>
      <div
        style={{
          width: "64px",
          height: "64px",
          borderRadius: "18px",
          background: "linear-gradient(145deg, #5856d6, #007aff)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 20px",
          boxShadow: "0 8px 32px rgba(88,86,214,0.3)",
        }}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      </div>
      <h1
        style={{
          fontSize: "32px",
          fontWeight: "700",
          color: "var(--text)",
          letterSpacing: "-0.5px",
        }}
      >
        Smart Home
      </h1>
      <p
        style={{
          fontSize: "16px",
          color: "var(--text-tertiary)",
          marginTop: "6px",
        }}
      >
        Выбери модуль для управления
      </p>
    </div>
  );
}
