import { BrowserRouter, Routes, Route } from "react-router";
import './index.css'
import ReactDOM from "react-dom/client";
import LoginPage from "./components/loginPage/loginPage";
import ShopPage from "./components/ShopPage/ShopPage";


const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/shop-it" element={<ShopPage />}/>
      </Routes>
    </BrowserRouter>
)
