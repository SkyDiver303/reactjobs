import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Home from "./Home.jsx";
import ApplyJobList from "./ApplyJobList.jsx";
import "./Navbar.css";
import "./Box.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs-to-apply" element={<ApplyJobList />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
