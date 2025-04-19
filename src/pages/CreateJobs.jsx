import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useState } from "react";

function CreateJobs() {
  return (
    <>
      <div className="container">
        <br />
        <h2 id="title">Create Job Posting!</h2>
        <br />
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
          />
        </div>
        {/*requirements*/}
        <div className="mb-3">
          <h5>
            <label htmlFor="exampleFormControlTextarea1" className="form-label">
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
            <select className="form-select" id="gradeLevel" required="">
              <option value="" disabled="" selected="">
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
            <select className="form-select" id="jobCategory" required="">
              <option value="" disabled="" selected="">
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
            <label htmlFor="exampleFormControlTextarea1" className="form-label">
              Links: (Optional)
            </label>
          </h5>
          <textarea
            type="url"
            className="form-control"
            id="jobLinks"
            rows={1}
            maxLength={250}
            placeholder="www.example.com"
            defaultValue={""}
          />
        </div>
        <br />
        {/*button*/}
        <button type="button" className="btn btn-outline-danger" id="jobApply">
          Finish
        </button>
        <br />
        <br />
      </div>
    </>
  );
}

export default CreateJobs;
