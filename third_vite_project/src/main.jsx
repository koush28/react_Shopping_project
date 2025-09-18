import { BrowserRouter, Routes, Route } from "react-router";
import './index.css'
import Imgclick from './Components/Imgclick/imgclick.jsx';
import ContactUs from './Components/ContactPage/contactPage.jsx';
import ReactDOM from "react-dom/client";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Imgclick />} />
      <Route path="/contact-us" element={<ContactUs />}/>
      </Routes>
    </BrowserRouter>
)
