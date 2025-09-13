import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router";
import About from "./About";
import Home from "./Home";
import "./index.css";

console.log(About);
console.log(Home);

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Link to="/">Home</Link>
    <Link to="/about">About</Link>
    <br />

    <Routes>
      {React.createElement(Route, {
        path: "/",
        element: React.createElement(Home, null),
      })}
      {/* <Route path="/" element={<Home />} /> */}
      <Route path="/about" element={<About />} />
    </Routes>
  </BrowserRouter>
);
