import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar/Navbar.jsx";
import Home from "./pages/Home.jsx";
import ApplyJobList from "./pages/ApplyJobList.jsx";
import Account from "./pages/Account.jsx";
import "./Navbar/Navbar.css";
import "./styles/Box.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs-to-apply" element={<ApplyJobList />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
