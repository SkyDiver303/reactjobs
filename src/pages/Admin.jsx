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
} from "../firebase.js";
import { updateStatus } from "../utils/adminJobs.js";
import { useNavigate } from "react-router-dom";

function Admin() {
  const [posts, setPosts] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All Statuses");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [isJobInfoModalOpen, setIsJobInfoModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [loggedIn, setLoggedIn] = useState("");
  const [selectValues, setSelectValues] = useState({});
  const navigate = useNavigate();
  const auth = getAuth();

  const jobsToApply = () => {
    navigate("/jobs-to-apply");
  };
  const signIn = () => {
    navigate("/sign-in");
  };
  const homepageLink = () => {
    navigate("/");
  };

  // Check if user is admin
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        localStorage.setItem("loggedInUserId", currentUser.uid);
        const docRef = doc(db, "users", currentUser.uid);

        getDoc(docRef)
          .then((docSnap) => {
            if (docSnap.exists()) {
              const userData = docSnap.data();
              if (userData.userLevel === "Admin") setLoggedIn(false);
              else {
                setLoggedIn(true);
              }
            } else {
              setLoggedIn(true);
            }
          })
          .catch((error) => {
            console.error("Error fetching user document:", error);
          });
      } else {
        localStorage.removeItem("loggedInUserId");
        setLoggedIn(true);
      }
    });
    return () => unsubscribe();
  });

  // Categories for filtering
  const categories = [
    "All Statuses",
    "Approve",
    "Disapprove",
    "Not Reviewed Yet",
  ];

  // Fetch job postings and initialize selectValues
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const snapshot = await getDocs(collection(db, "posting"));
        const postList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Initialize selectValues with job statuses
        const initialSelectValues = postList.reduce((acc, job) => {
          acc[job.id] = job.jobStatus || "Not Reviewed Yet";
          return acc;
        }, {});

        setPosts(postList);
        setSelectValues(initialSelectValues);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setMessage("Failed to load job postings. Please try again later.");
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  // Fetch detailed job data for Job Info Modal
  const handleMoreInfo = async (jobId) => {
    try {
      setLoading(true);
      const jobDoc = await getDoc(doc(db, "posting", jobId));
      if (jobDoc.exists()) {
        setSelectedJob({ id: jobDoc.id, ...jobDoc.data() });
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

  // Filter jobs based on category and search query
  const filteredJobs = posts.filter((post) => {
    const matchesCategory =
      filterCategory === "All Statuses" || post.jobStatus === filterCategory;
    const matchesSearch = post.jobTitle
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
  };

  // Update job status in database and UI
  const handleSubmit = () => {
    const values = selectValues;
    updateStatus(values);
  };

  // Handle select change for job status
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
              You must be an ADMIN to be able to access this webpage.
            </strong>
          </p>
          <p>Please continue through the website.</p>
          <p>Thank you</p>
          <Button variant="primary" className="mt-3" onClick={jobsToApply}>
            Apply To Job
          </Button>{" "}
          <Button variant="primary" className="mt-3" onClick={signIn}>
            Sign In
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
              Hello Admin, Please Approve Of The New Job Postings Made.
            </strong>
          </p>
          <Button variant="success" onClick={handleSubmit}>
            Save Changes
          </Button>
        </div>

        <br />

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
            <Button variant="secondary" onClick={handleSearch}>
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
        {loading && !posts.length && (
          <div className="text-center">Loading jobs...</div>
        )}

        {/* Job Listings */}
        <Row>
          {filteredJobs.length > 0
            ? filteredJobs.map((job, index) => (
                <Col md={4} key={job.id} className="mb-4">
                  <motion.div
                    className="border p-3 rounded"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <h5>Job #{index + 1}</h5>
                    <div className="text-wrap">
                      <h4>{job.jobTitle}</h4>
                    </div>
                    <p>Category: {job.jobCategory}</p>
                    <div className="d-flex align-items-center">
                      <Button
                        variant="primary"
                        onClick={() => handleMoreInfo(job.id)}
                        aria-label={`View more details for ${job.jobTitle}`}
                        className="me-2"
                      >
                        More Info
                      </Button>
                      <select
                        className="form-select"
                        style={{ width: "150px" }}
                        id={`select${index}`}
                        value={selectValues[job.id] || "Not Reviewed Yet"}
                        onChange={(e) => handleSelectChange(job.id, e)}
                      >
                        <option value="Not Reviewed Yet">
                          Not Reviewed Yet
                        </option>
                        <option value="Approve">Approve</option>
                        <option value="Disapprove">Disapprove</option>
                      </select>
                    </div>
                  </motion.div>
                </Col>
              ))
            : !loading && (
                <Col>
                  <p>No jobs found.</p>
                </Col>
              )}
        </Row>

        {/* Job Info Modal */}
        <Modal
          size="lg"
          show={isJobInfoModalOpen}
          onHide={handleCloseJobInfoModal}
          centered
          aria-labelledby="job-details-modal"
        >
          <Modal.Header closeButton>
            <Modal.Title id="job-details-modal">
              <div className="text-wrap">{selectedJob?.jobTitle}</div>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {loading ? (
              <p>Loading job details...</p>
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
                    <strong>Created By:</strong> {selectedJob.createdUserUid}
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

export default Admin;
