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
import { createApplications } from "../utils/applyJobList.js";
import { useNavigate } from "react-router-dom";

function ApplyJobList() {
  const [posts, setPosts] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All Categories");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [isJobInfoModalOpen, setIsJobInfoModalOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState("");
  const [message, setMessage] = useState("");
  const [loggedIn, setLoggedIn] = useState("");
  const navigate = useNavigate();
  let applyUid = selectedJob?.id;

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
      } else {
        setLoggedIn(true);
      }
    });

    return () => unsubscribe();
  }, []);

  //creates jobs applications
  const handelApplications = async (e) => {
    e.preventDefault();
    const result = await createApplications(notes, applyUid);
    setMessage(result.message);
    if (result.success) {
      navigate("/jobs-applied");
    }
    setTimeout(() => setMessage(""), 3000);
  };

  // Categories for filtering
  const categories = [
    "All Categories",
    "Service",
    "Tutoring",
    "Retail",
    "Tech",
    "Physical",
    "Stem",
    "Other",
  ];

  // Fetch job postings
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const snapshot = await getDocs(
          query(collection(db, "posting"), where("jobStatus", "==", "Approve"))
        );
        const postList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setPosts(postList);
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

  // Fetch detailed job data for Apply Modal
  const handleApply = async (jobId) => {
    try {
      setLoading(true);
      const jobDoc = await getDoc(doc(db, "posting", jobId));
      if (jobDoc.exists()) {
        setSelectedJob({ id: jobDoc.id, ...jobDoc.data() });
        setIsApplyModalOpen(true); // Open Apply Modal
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
      filterCategory === "All Categories" ||
      post.jobCategory === filterCategory;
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

  // Close Apply Modal
  const handleCloseApplyModal = () => {
    setIsApplyModalOpen(false);
    setSelectedJob(null);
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
              You must be logged in to sign up for any jobs on this website.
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
        <p style={{ fontSize: "20px" }}>
          <strong>Hello, Please Apply For Any Job Postings</strong>
        </p>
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
                    <Button
                      variant="primary"
                      onClick={() => handleMoreInfo(job.id)}
                      aria-label={`View more details for ${job.jobTitle}`}
                      className="me-2"
                    >
                      More Info
                    </Button>
                    <Button
                      variant="success"
                      onClick={() => handleApply(job.id)}
                      aria-label={`Apply for ${job.jobTitle}`}
                    >
                      Apply
                    </Button>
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

        {/* Apply Modal */}
        <Modal
          size="lg"
          show={isApplyModalOpen}
          onHide={handleCloseApplyModal}
          centered
          aria-labelledby="apply-job-modal"
        >
          <Modal.Header closeButton>
            <Modal.Title id="apply-job-modal">
              {selectedJob?.jobTitle || "Apply for Job"}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <form onSubmit={handelApplications}>
              <p>
                <strong>Any Additional Information Before Applying?</strong>{" "}
                (Optional)
              </p>
              <textarea
                className="form-control"
                id="additionalInfo"
                rows={3}
                maxLength={250}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
              <br></br>
              <button className="btn btn-primary">Submit</button>
            </form>

            {/* Add your form or additional content here */}
          </Modal.Body>
        </Modal>
      </motion.div>
    </Container>
  );
}

export default ApplyJobList;
