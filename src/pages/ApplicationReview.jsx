import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import {
  db,
  collection,
  getDocs,
  doc,
  getDoc,
  getAuth,
  onAuthStateChanged,
  query,
  where,
} from "../firebase.js";
import { updateStatus } from "../utils/applicationReview.js";
import { useNavigate } from "react-router-dom";

function JobsApplied() {
  const [applications, setapplications] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All Statuses");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [isJobInfoModalOpen, setIsJobInfoModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [loggedIn, setLoggedIn] = useState("");
  const [userUid, setUserUid] = useState(null);
  const [selectValues, setSelectValues] = useState({});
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
        setLoggedIn(false);
        setUserUid(user.uid);
      } else {
        setLoggedIn(true);
        setUserUid(null);
      }
    });

    // Cleanup the listener on component unmount
    return () => unsubscribe();
  }, []);
  // Categories for filtering
  const categories = [
    "All Statuses",
    "Approve",
    "Disapprove",
    "Job Done",
    "Not Reviewed Yet",
  ];
  // Fetch job applications
  useEffect(() => {
    const fetchApplication = async () => {
      try {
        setLoading(true);
        const snapshot = await getDocs(
          query(
            collection(db, "application"),
            where("postEmployer", "==", userUid)
          )
        );
        const applicationList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        const initialSelectValues = applicationList.reduce(
          (acc, application) => {
            acc[application.id] =
              application.applicationStatus || "Not Reviewed Yet";
            return acc;
          },
          {}
        );
        setapplications(applicationList);
        setSelectValues(initialSelectValues);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching applications:", err);
        setMessage("Failed to load job applications. Please try again later.");
        setLoading(false);
      }
    };

    fetchApplication();
  }, [userUid]);
  // Fetch detailed job data for Job Info Modal
  const handleMoreInfo = async (jobId, applicationId) => {
    try {
      setLoading(true);
      const jobDoc = await getDoc(doc(db, "posting", jobId));
      if (jobDoc.exists()) {
        setSelectedJob({ id: jobDoc.id, ...jobDoc.data() });
        setIsJobInfoModalOpen(true);
      } else {
        setMessage("Job not found.");
      }
      const applicationDoc = await getDoc(
        doc(db, "application", applicationId)
      );
      if (applicationDoc.exists()) {
        setSelectedApplication({
          id: applicationDoc.id,
          ...applicationDoc.data(),
        });
        setIsJobInfoModalOpen(true);
      } else {
        setMessage("Job not found.");
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching job details:", err);
      setMessage("Failed to load job details. Please try again.");
      setLoading(false);
    }
  };
  // Filter applications based on statuses
  const filteredJobs = applications.filter((application) => {
    const matchesCategory =
      filterCategory === "All Statuses" ||
      application.applicationStatus === filterCategory;
    const matchesSearch = application.applicationStatus
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Handle search button click
  const handleSearch = () => {
    setSearchQuery(document.getElementById("searchInput").value);
  };

  // Close Job Info Modal
  const handleCloseJobInfoModal = () => {
    setIsJobInfoModalOpen(false);
    setSelectedJob(null);
    setSelectedApplication(null);
  };
  //update job status
  const handleSubmit = () => {
    const values = selectValues;
    updateStatus(values);
  };

  const handleSelectChange = (id, event) => {
    setSelectValues((prev) => ({
      ...prev,
      [id]: event.target.value,
    }));
  };
  return (
    <Container className="py-5">
      <Modal show={loggedIn} centered backdrop="static" keyboard={false}>
        <Modal.Header>
          <Modal.Title id="restricted-access-modal">
            Access Restricted
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>
            <strong>
              You must be logged in to review through job applications for your
              job posting.
            </strong>
          </p>
          <p>Please log in to continue.</p>
          <p>Thank you</p>
          <Button variant="primary" className="mt-3" onClick={signInLink}>
            Sign In
          </Button>{" "}
          <Button variant="primary" className="mt-3" onClick={signUpLink}>
            Sign Up
          </Button>{" "}
          <Button variant="primary" className="mt-3" onClick={homepageLink}>
            Homepage
          </Button>
        </Modal.Body>
      </Modal>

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

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <p style={{ fontSize: "20px" }}>
            <strong>
              Hello, Here Are Applications That Applied For Your Job Posting,
              Approve Each Of the New Applications
            </strong>
          </p>
          <Button variant="success" onClick={handleSubmit}>
            Save Changes
          </Button>
        </div>
        <br></br>
        {/* Search and Filter Controls */}
        <Row className="mb-4">
          <Col md={6}>
            <input
              id="searchInput"
              type="text"
              placeholder="Search jobs..."
              className="form-control"
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search jobs"
            />
          </Col>
          <Col md={3}>
            <Button variant="primary" onClick={handleSearch}>
              Search
            </Button>
          </Col>
          <Col md={3}>
            <select
              className="form-select"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              aria-label="Filter by category"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </Col>
        </Row>
        {loading && !applications.length && (
          <div className="text-center">Loading...</div>
        )}

        {/* application Listings */}
        <Row>
          {filteredJobs.length > 0
            ? filteredJobs.map((application, index) => (
                <Col md={4} key={application.id} className="mb-4">
                  <motion.div
                    className="border p-3 rounded"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <h5>Application #{index + 1}</h5>
                    <div className="text-wrap">
                      <h4>{application.appJobTitle}</h4>
                    </div>
                    <p>Status: {application.applicationStatus}</p>
                    <div className="d-flex align-items-center">
                      <Button
                        variant="primary"
                        onClick={() =>
                          handleMoreInfo(
                            application.applicationUid,
                            application.id
                          )
                        }
                        aria-label={`View more details for ${application.applicationUid}`}
                        className="me-2"
                      >
                        More Info
                      </Button>
                      <select
                        className="form-select"
                        style={{ width: "150px" }}
                        id={`select${index}`}
                        value={
                          selectValues[application.id] || "Not Reviwed Yet"
                        }
                        onChange={(e) => handleSelectChange(application.id, e)}
                      >
                        <option value="Not Reviewed Yet">Undecided</option>
                        <option value="Approve">Approve</option>
                        <option value="Disapprove">Disapprove</option>
                        <option value="Job Done">Job Done</option>
                      </select>
                    </div>
                  </motion.div>
                </Col>
              ))
            : !loading && (
                <Col>
                  <p>No Applications Have Been Made</p>
                </Col>
              )}
        </Row>

        {/* application Info Modal */}
        <Modal
          show={isJobInfoModalOpen}
          onHide={handleCloseJobInfoModal}
          centered
          aria-labelledby="job-details-modal"
          size="lg"
        >
          <Modal.Header closeButton>
            <Modal.Title id="job-details-modal">
              <div className="text-wrap">
                {selectedApplication?.appJobTitle || "Job Details"}
              </div>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {loading ? (
              <p>Loading...</p>
            ) : selectedJob ? (
              <>
                <div className="text-wrap">
                  <p>
                    <strong>Description:</strong> {selectedJob.jobDescription}
                  </p>
                </div>
                <div className="text-wrap">
                  <p>
                    <strong>Requirements:</strong> {selectedJob.jobRequirements}
                  </p>
                </div>
                <div className="text-wrap">
                  <p>
                    <strong>Category:</strong> {selectedJob.jobCategory}
                  </p>
                </div>
                <div className="text-wrap">
                  <p>
                    <strong>Job Link:</strong>{" "}
                    {<a href={selectedJob.jobLink}>{selectedJob.jobLink}</a> ||
                      "No Job Link"}
                  </p>
                </div>
                <div className="text-wrap">
                  <p>
                    <strong>Applicant Notes: </strong>
                    {selectedApplication.applicantNotes}
                  </p>
                </div>
                <div className="text-wrap">
                  <p>
                    <strong>Applicant Uid: </strong>
                    {selectedApplication.applicantUid}
                  </p>
                </div>
                <div className="text-wrap">
                  <p>
                    <strong>Application Status: </strong>
                    {selectedApplication.applicationStatus}
                  </p>
                </div>
              </>
            ) : (
              <p>No details available.</p>
            )}
          </Modal.Body>
        </Modal>
      </motion.div>
    </Container>
  );
}
export default JobsApplied;
