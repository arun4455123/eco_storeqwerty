import { Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Home from "./components/Home";
import Products from "./components/Products";

function App() {
  return (
    <Routes>
      {/* Login page first */}
      <Route path="/" element={<Login />} />

      {/* Home page */}
      <Route path="/home" element={<Home />} />

      {/* Products page */}
      <Route path="/products" element={<Products />} />
    </Routes>
  );
}

export default App;