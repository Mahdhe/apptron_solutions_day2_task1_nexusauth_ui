import { BrowserRouter, Routes, Route } from "react-router-dom";
import useCart from "./hooks/useCart";
import RegisterPage from "./pages/Register";
import LoginPage    from "./pages/Login";
import ShopPage     from "./pages/Shop";

export default function App() {
  const cart = useCart();
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"         element={<RegisterPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login"    element={<LoginPage />} />
        <Route path="/shop"     element={<ShopPage cart={cart} />} />
      </Routes>
    </BrowserRouter>
  );
}