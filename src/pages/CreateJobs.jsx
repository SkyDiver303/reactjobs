import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createJobs } from "../utils/createJobs.js";

function CreateJobs() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [requirements, setRequirements] = useState("");
  const [level9, setLevel9] = useState(false);
  const [level10, setLevel10] = useState(false);
  const [level11, setLevel11] = useState(false);
  const [level12, setLevel12] = useState(false);
  const [category, setCategory] = useState("untitled");
  const [link, setLink] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handelJobPosting = async (e) => {
    e.preventDefault();
    if (
      (level9 == false &&
        level10 == false &&
        level11 == false &&
        level12 == false) ||
      category === "untitled"
    ) {
      setMessage("Please select a grade or role");
      setTimeout(() => setMessage(""), 3000);
      return;
    }
    const result = await createJobs(
      title,
      description,
      requirements,
      level9,
      level10,
      level11,
      level12,
      category,
      link
    );
    setMessage(result.message);
    setTimeout(() => setMessage(""), 3000);
    if (result.success) {
      navigate("/jobs-to-apply");
    }
  };

  return (
    <>
    <motion.div initial={{ y: -100 }} animate={{ y: 0 }} className="container">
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
            <div className="form-group">
              <h5>
                <label
                  htmlFor="exampleFormControlTextarea1"
                  className="form-label"
                >
                  Eligible Grade Levels <span style={{ color: "red" }}>*</span>
                </label>
              </h5>
              <div className="mb-3">
                <div style={{ display: "inline-block", marginRight: 15 }}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    defaultChecked={false}
                    id="9th"
                    value={true}
                    onChange={(e) => setLevel9(e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor="9th">
                    9th
                  </label>
                </div>
                <div style={{ display: "inline-block", marginRight: 15 }}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    defaultChecked={false}
                    id="10th"
                    value={true}
                    onChange={(e) => setLevel10(e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor="10th">
                    10th
                  </label>
                </div>
                <div style={{ display: "inline-block", marginRight: 15 }}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    defaultChecked={false}
                    id="11th"
                    value={true}
                    onChange={(e) => setLevel11(e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor="11th">
                    11th
                  </label>
                </div>
                <div style={{ display: "inline-block" }}>
                  <input
                    className="form-check-input"
                    type="checkbox"
                    defaultChecked={false}
                    id="12th"
                    value={true}
                    onChange={(e) => setLevel12(e.target.checked)}
                  />
                  <label className="form-check-label" htmlFor="12th">
                    12th
                  </label>
                </div>
              </div>
            </div>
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
                <option value="service">Service Hours</option>
                <option value="tutor">Tutoring/Teaching</option>
                <option value="retail">Retail</option>
                <option value="tech">Tech</option>
                <option value="physical">Physical</option>
                <option value="stem">Stem</option>
                <option value="other">Other</option>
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
