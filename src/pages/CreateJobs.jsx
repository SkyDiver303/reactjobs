import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import React, { useState, useEffect} from "react";
import { Button, Modal, } from "react-bootstrap";
import { Link } from "react-router-dom";
import { createJobs } from "../utils/createJobs.js";
import {
  getAuth,
  onAuthStateChanged,
} from "../firebase.js";

function CreateJobs() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [category, setCategory] = useState("untitled");
  const [link, setLink] = useState("");
  const [message, setMessage] = useState("");
  const [loggedIn, setLoggedIn] = useState("");
  const navigate = useNavigate();

  const signInLink = () => {
      navigate("/sign-in");
    };
    const signUpLink = () => {
      navigate("/sign-up");
    };
    const homepageLink = () => {
      navigate("/");
    };
    useEffect(() => {
      const auth = getAuth();
  
      // This listener will run once when the component mounts
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        if (user) {
          console.log("User is logged in:");
          setLoggedIn(false);
        } else {
          console.log("User not logged in");
          setLoggedIn(true);
        }
      });
  
      // Cleanup the listener on component unmount
      return () => unsubscribe();
    }, []);

  const handelJobPosting = async (e) => {
    e.preventDefault();
    if (category === "untitled") {
      setMessage("Please select a grade or role");
      setTimeout(() => setMessage(""), 3000);
      return;
    }
    const result = await createJobs(
      title,
      description,
      requirements,
      category,
      link
    );
    setMessage(result.message);
    if (result.success) {
      navigate("/jobs-to-apply");
    }
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <>
    <Modal show={loggedIn} centered backdrop="static" keyboard={false}>
        <Modal.Header>
          <Modal.Title id="restricted-access-modal">
            Access Restricted
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p><strong>You must be logged in to sign up for any jobs on this website.</strong></p>
          <p>Please log in to continue.</p>
          <p>Thank you</p>
          <Button
            variant="primary"
            className="mt-3"
            onClick={signInLink}
          >
            Login
          </Button>{" "}
          <Button
            variant="primary"
            className="mt-3"
            onClick={signUpLink}
          >
            Sign Up
          </Button>{" "}
          <Button
            variant="primary"
            className="mt-3"
            onClick={homepageLink}
          >
            Homepage
          </Button>
        </Modal.Body>
      </Modal>

      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="container"
      >
        <div className="container">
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
          <br />
          <h2 id="title">Create Job Posting!</h2>
          <br />
          <form onSubmit={handelJobPosting}>
            {/*titles*/}
            <div className="mb-3">
              <h5>
                <label className="form-label">
                  Title Of Job: <span style={{ color: "red" }}>*</span>
                </label>
              </h5>
              <textarea
                className="form-control"
                id="jobTitle"
                rows={1}
                maxLength={50}
                placeholder="The job of..."
                required=""
                defaultValue={""}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>
            {/*descriptions*/}
            <div className="mb-3">
              <h5>
                <label className="form-label">
                  Job Description: <span style={{ color: "red" }}>*</span>
                </label>
              </h5>
              <textarea
                className="form-control"
                id="jobDescription"
                rows={3}
                maxLength={500}
                placeholder="In this you must..."
                required=""
                defaultValue={""}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            {/*requirements*/}
            <div className="mb-3">
              <h5>
                <label
                  htmlFor="exampleFormControlTextarea1"
                  className="form-label"
                >
                  Job Requirement: <span style={{ color: "red" }}>*</span>
                </label>
              </h5>
              <textarea
                className="form-control"
                id="jobRequirements"
                rows={2}
                maxLength={250}
                placeholder="It is required to..."
                required=""
                defaultValue={""}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
              />
            </div>
            <>
              <br />
              <div className="form-group">
                <h5>
                  <label
                    htmlFor="exampleFormControlTextarea1"
                    className="form-label"
                  >
                    Job Category <span style={{ color: "red" }}>*</span>
                  </label>
                </h5>
                <select
                  className="form-select"
                  id="jobCategory"
                  required=""
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="" disabled="">
                    Select A Category
                  </option>
                  <option value="Service">Service</option>
                  <option value="Tutoring">Tutoring</option>
                  <option value="Retail">Retail</option>
                  <option value="Tech">Tech</option>
                  <option value="Physical">Physical</option>
                  <option value="Stem">Stem</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </>
            <br />
            {/*links*/}
            <div className="mb-3">
              <h5>
                <label
                  htmlFor="exampleFormControlTextarea1"
                  className="form-label"
                >
                  Links: (Optional)
                </label>
              </h5>
              <input
                className="form-control"
                id="jobLinks"
                maxLength={250}
                placeholder="www.example.com"
                value={link}
                onChange={(e) => setLink(e.target.value)}
              />
            </div>
            <br />
            {/*button*/}
            <button
              type="submit"
              className="btn btn-outline-danger"
              id="jobApply"
            >
              Finish
            </button>
            <br />
            <br />
          </form>
        </div>
      </motion.div>
    </>
  );
}

export default CreateJobs;
