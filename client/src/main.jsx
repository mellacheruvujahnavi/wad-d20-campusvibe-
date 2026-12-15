// Starts the React app. You don't need to change this file until Week 9.
import React from "react";
import ReactDOM from "react-dom/client";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";
import App from "./App.jsx";

// Week 9 (F2): wrap <App /> in <MeProvider>.
// Week 11: wrap it in <AuthProvider> too (from ./context/AuthContext.jsx).
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
