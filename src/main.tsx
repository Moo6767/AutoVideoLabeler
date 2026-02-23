import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Register Service Worker for offline support
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").then(
      (registration) => {
        console.log("✅ Service Worker registered - App now runs offline!");
        console.log("TensorFlow.js models are cached for GDPR-compliant offline use");
      },
      (error) => {
        console.log("Service Worker registration failed:", error);
      }
    );
  });
}

createRoot(document.getElementById("root")!).render(<App />);
