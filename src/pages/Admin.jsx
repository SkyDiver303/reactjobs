import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";
import { checkAdmin,  } from "../utils/adminJobs.js";

function Admin() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const verifyAdmin = async () => {
    const result = await checkAdmin();
    if (!result.success) {
      setMessage(result.message);
      navigate("/sign-in");
    }
  };
  //verifyAdmin();


  return ( 
    <>
      <div>Yea dude, this is admin</div>
      <div className="container mt-3" id="table">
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
            <div
              className="messageDiv"
              style={{
                display: message ? "block" : "none",
                opacity: message ? 1 : 0,
              }}
            >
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
                        <Button
                          variant="outline-primary"
                          href={`/job/${job.id}`} // MAKE THIS JOB UID!!!
                          target="_blank"
                        >
                          More Info
                        </Button>
                      </td>
                      <td>
                        <div className="input-group mb-1">
                          <select
                            className="form-select"
                            id={`approval${index}`}
                            defaultValue="nry"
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
          <button
            type="submit"
            className="btn btn-outline-danger"
            id="submitSignUp"
          >
            Button
          </button>
        </div>
      </div>
    </>
  );
}

export default Admin;
