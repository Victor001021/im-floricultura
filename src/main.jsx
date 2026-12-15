import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { CarrinhoProvider } from "./context/CarrinhoContext.jsx";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <CarrinhoProvider>
      <App />
      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            textAlign: "justifi",
            backgroundColor: "var(--color-off-white)",
            top: 80,
            color: "var(--color-grafite)",
            fontFamilt: "var(--font-body)",
          },
        }}
      />
    </CarrinhoProvider>
  </StrictMode>,
);
