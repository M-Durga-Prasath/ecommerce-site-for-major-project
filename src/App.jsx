import { Routes, Route, Navigate } from "react-router-dom";
import TopNavbar from "./components/TopNavbar";
import CategoryNavbar from "./components/CategoryNavbar";
import Shop from "./pages/shop";
import Product from "./pages/Product";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <>
      {/* Primary Navbar */}
      <TopNavbar />

      {/* Secondary Category Navbar */}
      <CategoryNavbar />

      {/* Pages */}
      <Routes>
        <Route path="/" element={<Shop />} />
        <Route path="/shop" element={<Navigate to="/" />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </>
  );
}
