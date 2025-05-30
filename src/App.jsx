import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar/Navbar.jsx";
import Home from "./pages/Home.jsx";
import ApplyJobList from "./pages/ApplyJobList.jsx";
import SignIn from "./pages/SignIn.jsx";
import SignUp from "./pages/SignUp.jsx";
import Footnote from "./footnote/Footnote.jsx";
import CreateJobs from "./pages/CreateJobs.jsx";
import Admin from "./pages/Admin.jsx";
import ApplicationReview from "./pages/ApplicationReview.jsx";
import JobsApplied from "./pages/JobsApplied.jsx";
import UserInfo from "./pages/userInfo.jsx";
import Info from "./pages/info.jsx";
import Judge from "./pages/judge.jsx";
import NotFound from "./pages/NotFound.jsx";
import "./Navbar/Navbar.css";
import "./styles/home.css";
import "./styles/account.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs-to-apply" element={<ApplyJobList />} />
          <Route path="/create-jobs" element={<CreateJobs />} />
          <Route path="/sign-in" element={<SignIn />} />
          <Route path="/sign-up" element={<SignUp />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/application-review" element={<ApplicationReview />} />
          <Route path="/jobs-applied" element={<JobsApplied />} />
          <Route path="/user-info" element={<UserInfo />} />
          <Route path="/info" element={<Info />} />
          <Route path="/judge" element={<Judge />} />
          <Route path= "*" element={<NotFound/>} />
        </Routes>
        <Footnote />
      </BrowserRouter>
    </>
  );
}

export default App;
