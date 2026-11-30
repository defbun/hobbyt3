import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import ErrorBoundary from "./components/ErrorBoundary";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorBoundary
      fallback={() => (
        <main className="app-fallback">
          <div>
            <h1>Что-то пошло не так</h1>
            <p>Попробуйте обновить страницу. Если проблема повторится, напишите нам в Телеграм.</p>
            <div className="map-fallback-actions">
              <button className="button button-dark" onClick={() => window.location.reload()}>
                Обновить страницу
              </button>
              <a className="button button-outline" href="https://t.me/hobbyskrolling" target="_blank" rel="noreferrer">
                Телеграм @hobbyskrolling
              </a>
            </div>
          </div>
        </main>
      )}
    >
      <App />
    </ErrorBoundary>
  </StrictMode>
);
