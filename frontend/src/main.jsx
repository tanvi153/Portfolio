import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Import design tokens FIRST so global.css can use those variables.
import "./styles/tokens.css";
import "./styles/global.css";
import App from "./App.jsx";

// Connects our React <App /> component to <div id="root"> in index.html.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
