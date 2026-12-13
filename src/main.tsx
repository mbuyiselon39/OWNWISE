import { Component, StrictMode, type ErrorInfo, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

type BoundaryProps = { children: ReactNode };
type BoundaryState = { hasError: boolean };

class ApplicationBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("OwnWise application render failed:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="mx-auto max-w-5xl px-6 py-16 text-ink">
          <p className="font-mono-num text-xs uppercase tracking-[0.16em] text-brass">OwnWise Academy</p>
          <h1 className="mt-4 text-4xl">The learning library is still available.</h1>
          <p className="mt-4 max-w-2xl text-slate-600">An interactive feature could not start. You can continue to the core lessons and reference material using these links while we resolve the issue.</p>
          <nav aria-label="Fallback navigation" className="mt-8 flex flex-wrap gap-4">
            <a className="rounded border border-rule px-4 py-3 font-semibold text-forest" href="/library/">Browse the library</a>
            <a className="rounded border border-rule px-4 py-3 font-semibold text-forest" href="/orientation/">Start here</a>
            <a className="rounded border border-rule px-4 py-3 font-semibold text-forest" href="/reference/glossary/">Investment glossary</a>
            <a className="rounded border border-rule px-4 py-3 font-semibold text-forest" href="/downloads/">Downloads</a>
          </nav>
        </main>
      );
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("OwnWise root element was not found.");
}

createRoot(rootElement).render(
  <StrictMode>
    <ApplicationBoundary>
      <App />
    </ApplicationBoundary>
  </StrictMode>
);
