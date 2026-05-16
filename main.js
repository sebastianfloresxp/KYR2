import React from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App.js";
import { html } from "./html.js";

createRoot(document.getElementById("root")).render(html`<${App} />`);
