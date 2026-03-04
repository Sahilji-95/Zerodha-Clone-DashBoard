import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Home from "./compnents/Home";
import { GeneralContextProvider } from "./compnents/GeneralContext";
import axios from "axios";

axios.defaults.withCredentials = true;

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <GeneralContextProvider>
        <Routes>
          <Route path="/*" element={<Home />}></Route>
        </Routes>
      </GeneralContextProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
