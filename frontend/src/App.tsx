import { BrowserRouter, Routes, Route } from "react-router";
import "./index.css";
import { HomeScreen, Login, Register } from "./screens";
import { useEffect } from "react";
import { useUser } from "./hooks";
import { api } from "./api";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomeScreen />} />
        <Route path="/signup" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
