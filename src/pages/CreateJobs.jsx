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
  const [level, setLevel] = useState("untitled");
  const [category, setCategory] = useState("untitled");
  const [link, setLink] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handelJobPosting = async (e) => {
    e.preventDefault();
    console.log("is it me");
    if (level === "untitled" || category === "untitled") {
      setMessage("Please select a grade or role");
      setTimeout(() => setMessage(""), 3000);
      return;
    }
    const result = await createJobs(
      title,
      description,
      requirements,
      level,
      category,
      link
    );
    setMessage(result.message);
    setTimeout(() => setMessage(""), 3000);
    if (result.success) {
      navigate("/sign-in");
    }
  };


  return (
    <>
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
              <label className="form-label">Title Of Job: (Required)</label>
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
              <label className="form-label">Job Description: (Required)</label>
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
                Job Requirement: (Required)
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
                  Eligible Grade Levels (Required)
                </label>
              </h5>
              <select
                className="form-select"
                id="gradeLevel"
                required=""
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                <option value="" disabled="" >
                  Select a grade
                </option>
                <option value={9}>Grade 9</option>
                <option value={10}>Grade 10</option>
                <option value={11}>Grade 11</option>
                <option value={12}>Grade 12</option>
              </select>
            </div>
            <br />
            <div className="form-group">
              <h5>
                <label
                  htmlFor="exampleFormControlTextarea1"
                  className="form-label"
                >
                  Job Category (Required)
                </label>
              </h5>
              <select
                className="form-select"
                id="jobCategory"
                required=""
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="" disabled="" >
                  Select a category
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
              placeholder="www.example.com (optional)"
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
    </>
  );
}

export default CreateJobs;
