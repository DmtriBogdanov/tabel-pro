import { Users, Plus } from "lucide-react";

export default function Home() {
  return (
    <main style={{ padding: "var(--spacing-6)" }}>
      <h1>Табель PRO</h1>

      <p
        style={{
          color: "var(--color-text-secondary)",
          marginTop: "var(--spacing-2)",
        }}
      >
        Система учёта рабочего времени
      </p>

      <div
        style={{
          maxWidth: "420px",
          padding: "var(--spacing-6)",
          marginTop: "var(--spacing-6)",
          backgroundColor: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-sm)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--spacing-4)",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              display: "grid",
              placeItems: "center",
              backgroundColor: "var(--color-primary-light)",
              color: "var(--color-primary)",
              borderRadius: "var(--radius-lg)",
            }}
          >
            <Users
              size={24}
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>

          <div>
            <p style={{ color: "var(--color-text-secondary)" }}>
              Сотрудники
            </p>

            <p
              style={{
                fontSize: "var(--font-size-4xl)",
                fontWeight: "var(--font-weight-bold)",
                lineHeight: "var(--line-height-tight)",
              }}
            >
              12
            </p>
          </div>
        </div>

        <button
          type="button"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "var(--spacing-2)",
            padding: "var(--spacing-3) var(--spacing-4)",
            marginTop: "var(--spacing-4)",
            backgroundColor: "var(--color-primary)",
            color: "var(--color-text-inverse)",
            border: "none",
            borderRadius: "var(--radius-md)",
            fontWeight: "var(--font-weight-medium)",
          }}
        >
          <Plus
            size={18}
            strokeWidth={1.75}
            aria-hidden="true"
          />

          Добавить сотрудника
        </button>
      </div>
    </main>
  );
}
