import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import UnitPage from "./pages/UnitPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/unidades/:slug" element={<UnitPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
