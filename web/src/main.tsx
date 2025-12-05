import React from "react";
import { createRoot } from "react-dom/client";
import { ChatWidget } from "./widgets/ChatWidget";
import "./style.css";

const root = createRoot(document.getElementById("root")!);

root.render(
  <React.StrictMode>
    <div className="app">
      <h1>Digital Companion</h1>
      <p className="subtitle">Grounded answers with internal + external knowledge.</p>
      <ChatWidget />
    </div>
  </React.StrictMode>
);
