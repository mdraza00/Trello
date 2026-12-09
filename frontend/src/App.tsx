import { BrowserRouter, Routes, Route, Outlet } from "react-router";
import "./index.css";
import { Board, HomeScreen, Login, Register } from "./screens";
import { Navbar } from "./components";

export function MainLayout() {
  return (
    <div className="bg-[#1f1f21] flex flex-col h-screen">
      <Navbar /> <Outlet />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/signup" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/board/:boardId" element={<Board />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
