import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import { signUp } from "../utils/signUp.js";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { MdEmail } from "react-icons/md";
import { FaAddressCard } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { FaBookReader } from "react-icons/fa";

function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userLevel, setLevel] = useState("untitled");
  const [message, setMessage] = useState("");
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handelSignUp = async (e) => {
    e.preventDefault();
    if (userLevel === "untitled") {
      setMessage("Please select a grade or role");
      setTimeout(() => setMessage(""), 3000);
      return;
    }
    const result = await signUp(email, password, userLevel, id, name);
    setMessage(result.message);
    setTimeout(() => setMessage(""), 3000);

    if (result.success) {
      navigate("/sign-in");
    }
  };

  return (
    <>
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="container"
        id="signUp"
      >
        <div className="row justify-content-center">
          <div className="col-md-6 login-form">
            <div
              id="signInMessage"
              className="messageDiv"
              style={{
                display: message ? "block" : "none",
                opacity: message ? 1 : 0,
              }}
            >
              {message}
            </div>
            <h1 className="form-title">Sign Up</h1>
            <form onSubmit={handelSignUp}>
              {/*User Id registeration*/}
              <div className="input-group mb-3">
                <span
                  className="input-group-text"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                ><FaAddressCard /></span>
                <input
                  type="number"
                  className="form-control"
                  id="userId"
                  placeholder="Id"
                  aria-label="Username"
                  value={id}
                  onChange={(e) => setId(e.target.value)}
                  aria-describedby="basic-addon1"
                  required=""
                />
              </div>
              {/*User email registeration*/}
              <div className="input-group mb-3">
                <span
                  className="input-group-text"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <MdEmail />
                </span>
                <input
                  id="rEmail"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Username"
                  aria-describedby="basic-addon1"
                  required=""
                />
              </div>
              {/*Users full name*/}
              <div className="input-group mb-3">
                <span
                  className="input-group-text"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                ><FaUser /></span>
                <input
                  type="text"
                  id="rFullName"
                  className="form-control"
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-label="Username"
                  aria-describedby="basic-addon1"
                  required=""
                />
              </div>
              {/*User password registeration*/}
              <div className="input-group mb-3">
                <span
                  className="input-group-text"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                ><FaLock /></span>
                <input
                  type="password"
                  id="rPassword"
                  className="form-control"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-label="Username"
                  aria-describedby="basic-addon1"
                  required=""
                />
              </div>
              {/*User level registeration*/}
              <div className="input-group mb-3">
                <span
                  className="input-group-text"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                ><FaBookReader /></span>
                <select
                  className="form-select"
                  id="userLevel"
                  required=""
                  value={userLevel}
                  onChange={(e) => setLevel(e.target.value)}
                >
                  <option value="untitled">Grade...</option>
                  <option value="9th">9th Grade</option>
                  <option value="10th">10th Grade</option>
                  <option value="11th">11th Grade</option>
                  <option value="12th">12th Grade</option>
                  <option value="Employer">Employer</option>
                </select>
              </div>
              {/*buttons*/}
              <button
                type="submit"
                className="btn btn-outline-danger"
                id="submitSignUp"
              >
                Sign Up
              </button>
            </form>
            <div className="links">
              <small className="text-muted">
                Already Have An Account?{" "}
                <a id="signUpButton">
                  <Link
                    to="/sign-in"
                    style={{ color: "inherit", textDecoration: "none" }}
                  >
                    Sign In
                  </Link>
                </a>
              </small>
            </div>
            <div className="links">
              <small className="text-muted">
                What Is This Website?{" "}
                <a id="infoButton">
                  <Link
                    to="/info"
                    style={{ color: "inherit", textDecoration: "none" }}
                  >
                    Info
                  </Link>
                </a>
              </small>
            </div>
          </div>
        </div>
      </motion.div>
      <style
        dangerouslySetInnerHTML={{
          __html: `
            body {
              background-color: #c9d6ff;
              background: linear-gradient(to right, #e2e2e2, #ff9797);
            }
            .messageDiv {
              transition: opacity 0.5s ease;
            }
          `,
        }}
      />
    </>
  );
}

export default SignUp;
