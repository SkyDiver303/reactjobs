import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar/Navbar.jsx";
import Home from "./pages/Home.jsx";
import ApplyJobList from "./pages/ApplyJobList.jsx";
import SignIn from "./pages/SignIn.jsx";
import "./Navbar/Navbar.css";
import "./styles/home.css";
import "./styles/account.css"

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs-to-apply" element={<ApplyJobList />} />
          <Route path="/account" element={<SignIn />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
