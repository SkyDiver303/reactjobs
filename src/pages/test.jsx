
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { fetchPendingJobs, updateJobStatus, arrayToGrade } from "../utils/test.js";

function test() {
  const [jobs, setJobs] = useState([]);
  const [uids, setUids] = useState([]);
  const [message, setMessage] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  

  // Fetch pending jobs on mount
  useEffect(() => {
    const loadJobs = async () => {
      const result = await fetchPendingJobs();
      if (result.success) {
        setJobs(result.jobs);
        setUids(result.uids);
      } else {
        setMessage(result.message);
        setTimeout(() => setMessage(""), 3000);
      }
    };
    loadJobs();
  }, []);

  // Handle job status change
  const handleStatusChange = async (jobId, index) => {
    const status = document.getElementById(`approval${index}`).value;
    const result = await updateJobStatus(jobId, status);
    setMessage(result.message);
    setTimeout(() => setMessage(""), 3000);
    if (result.success) {
      // Remove job from list
      setJobs(jobs.filter((_, i) => i !== index));
      setUids(uids.filter((_, i) => i !== index));
    }
  };

  // Show message
  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3000);
  };

  return (
    <>
      <div className="container mt-3" id="table" style={{ display: selectedJob ? "none" : "block" }}>
        <div className="container mt-3">
          <h2 className="mt-4">Welcome, Admin!</h2>
          <div className="card mb-4">
            <div className="card-body">
              This Page Is Restricted To The Admin Only. <br />
              Please Approve Or Deny The New Job Posting.
            </div>
          </div>
        </div>
        <div className="card mt-3">
          <div className="card-header">Jobs To Check:</div>
          <div className="card-body">
            <div className="messageDiv" style={{ display: message ? "block" : "none", opacity: message ? 1 : 0 }}>
              {message}
            </div>
            <div className="datatable-wrapper fixed-columns">
              <table className="table datatable-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Title Of Post</th>
                    <th>More Info</th>
                    <th>Post Status</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.map((job, index) => (
                    <tr key={uids[index]}>
                      <td>{index + 1}</td>
                      <td>{job.jobTitle}</td>
                      <td>
                        <button
                          className="btn btn-secondary"
                          onClick={() => setSelectedJob({ ...job, uid: uids[index], index })}
                        >
                          More Info
                        </button>
                      </td>
                      <td>
                        <div className="input-group mb-1">
                          <select
                            className="form-select"
                            id={`approval${index}`}
                            defaultValue="nry"
                            onChange={() => handleStatusChange(uids[index], index)}
                          >
                            <option value="nry">Undecided</option>
                            <option value="approve">Approve</option>
                            <option value="disapprove">Disapprove</option>
                          </select>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {selectedJob && (
        <div className="container mt-3" id="info" style={{ display: "block" }}>
          <div className="card">
            <div className="card-header">Job Details</div>
            <div className="card-body">
              <h5>Title:</h5>
              <p id="postTitle">{selectedJob.jobTitle}</p>
              <h5>Description:</h5>
              <p id="postDescription">{selectedJob.jobDescription}</p>
              <h5>Requirements:</h5>
              <p id="postRequirements">{selectedJob.jobRequirements}</p>
              <h5>Links:</h5>
              <p id="postLinks">
                {selectedJob.jobLinks ? (
                  <a href={`https://${selectedJob.jobLinks}`} target="_blank" rel="noopener noreferrer">
                    {selectedJob.jobLinks}
                  </a>
                ) : (
                  "No Links"
                )}
              </p>
              <h5>Eligible Grades:</h5>
              <p id="grade">{arrayToGrade(selectedJob.gradeArray)}</p>
              <h5>Created By:</h5>
              <p id="createdUser">{selectedJob.createdUserName}</p>
              <h5>Job ID:</h5>
              <p id="postUid">{selectedJob.uid}</p>
              <button
                className="btn btn-primary"
                id="backToTable"
                onClick={() => setSelectedJob(null)}
              >
                Back to Table
              </button>
            </div>
          </div>
        </div>
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
            body {
              background-color: #c9d6ff;
              background: linear-gradient(to right, #e2e2e2, #ff9797);
            }
            .messageDiv {
              transition: opacity 0.5s ease;
              background: #f8d7da;
              color: #721c24;
              padding: 10px;
              border-radius: 5px;
              margin-bottom: 15px;
            }
            .datatable-table {
              width: 100%;
              border-collapse: collapse;
            }
            .datatable-table th, .datatable-table td {
              padding: 10px;
              border: 1px solid #dee2e6;
              text-align: left;
            }
            .card {
              background: white;
              border-radius: 8px;
              box-shadow: 0 0 10px rgba(0,0,0,0.1);
            }
          `,
        }}
      />
    </>
  );
}

export default test;