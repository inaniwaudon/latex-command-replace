import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Global, css } from "@emotion/react";
import App from "./App.tsx";

const globalStyle = css`
  body {
    margin: 0;
  }
`;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Global styles={globalStyle} />
    <App />
  </StrictMode>
);
