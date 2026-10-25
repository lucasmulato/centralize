import type { ErrorComponentProps } from "@tanstack/react-router";
import { TriangleAlert } from "lucide-react";

const FALLBACK_MESSAGE = "Algo inesperado aconteceu. Tente recarregar a página.";

function errorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === "string" && error) return error;
  return FALLBACK_MESSAGE;
}

export function AppErrorComponent({ error }: ErrorComponentProps) {
  return (
    <main className="page">
      <div className="wrap">
        <section className="panel panel-dark">
          <div className="pad" style={{ textAlign: "center" }}>
            <TriangleAlert aria-hidden="true" />
            <h1 className="stack-title">
              Algo<span>falhou</span>
            </h1>
            <p className="muted">{errorMessage(error)}</p>
          </div>
        </section>
      </div>
    </main>
  );
}
