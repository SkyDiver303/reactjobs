import React, { useState } from "react";
import { signIn } from "../utils/signIn.js";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();
    const result = await signIn(email, password);

    setMessage(result.message);
    setTimeout(() => setMessage(""), 3000);

    if (result.success) {
      if (result.userLevel === "Admin") {
        navigate("/admin");
      } else {
        navigate("/jobs-to-apply");
      }
    }
  };

  return (
    <>
      <motion.div initial={{ y: -100 }} animate={{ y: 0 }} className="container" id="signIn">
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
            <h1 className="form-title">Sign In</h1>
            <form onSubmit={handleSignIn}>
              <div className="input-group mb-3">
                <span
                  className="input-group-text"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <FontAwesomeIcon icon={faLock} style={{ fontSize: 13 }} />
                </span>
                <input
                  type="email"
                  id="email"
                  className="form-control"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-label="Email"
                  aria-describedby="basic-addon1"
                />
              </div>
              <div className="input-group mb-3">
                <span
                  className="input-group-text"
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <FontAwesomeIcon icon={faLock} style={{ fontSize: 13 }} />
                </span>
                <input
                  type="password"
                  id="password"
                  className="form-control"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-label="Password"
                  aria-describedby="basic-addon1"
                />
              </div>
              <button
                type="submit"
                className="btn btn-outline-danger"
                id="submitSignIn"
              >
                Sign In
              </button>
            </form>
            <div className="links">
              <small className="text-muted">
                Don't Have An Account?{" "}
                <a id="signUpButton">
                  <Link
                    to="/sign-up"
                    style={{ color: "inherit", textDecoration: "none" }}
                  >
                    Sign Up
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

export default SignIn;
