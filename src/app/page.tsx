import HomeHeader from "@/components/home/HomeHeader";
import ModuleCard from "@/components/home/ModuleCard";
import { HOME_MODULES } from "@/lib/constants";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100dvh",
        background: "var(--bg)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <HomeHeader />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "16px",
          width: "100%",
          maxWidth: "720px",
        }}
      >
        {HOME_MODULES.map((module) => (
          <ModuleCard key={module.id} {...module} />
        ))}
      </div>

      <p
        style={{
          marginTop: "40px",
          fontSize: "12px",
          color: "var(--text-tertiary)",
        }}
      >
        Smart Home · llava:7b · Ollama
      </p>
    </main>
  );
}
