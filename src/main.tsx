import { Component, StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

class Boundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error) {
    console.error("OwnWise render failed:", error);
  }
  render() {
    if (!this.state.error) return this.props.children;
    return (
      <main style={{ maxWidth: 640, margin: "15vh auto", padding: "0 24px", fontFamily: "Georgia, serif" }}>
        <h1>OwnWise Academy</h1>
        <p>Something went wrong while drawing this page. Clearing this site's stored data and reloading usually fixes it.</p>
        <button
          style={{ padding: "10px 18px", fontWeight: 700 }}
          onClick={() => {
            try { localStorage.clear(); } catch { /* storage blocked */ }
            location.reload();
          }}
        >
          Reset and reload
        </button>
        <pre style={{ fontSize: 12, whiteSpace: "pre-wrap", color: "#8a2b2b" }}>{String(this.state.error.message)}</pre>
      </main>
    );
  }
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Boundary>
      <App />
    </Boundary>
  </StrictMode>
);
