import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button, Modal } from "react-bootstrap";
import { useState, useEffect } from "react";
import { db, collection, getDocs, doc, getDoc } from "../firebase.js";

function ApplyJobList() {
  const [posts, setPosts] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All Categories");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [isJobInfoModalOpen, setIsJobInfoModalOpen] = useState(false); // State for Job Info Modal
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false); // State for Apply Modal
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
        const snapshot = await getDocs(collection(db, "posting"));
        const postList = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setPosts(postList);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setError("Failed to load job postings. Please try again later.");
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
        setIsJobInfoModalOpen(true); // Open Job Info Modal
      } else {
        setError("Job not found.");
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching job details:", err);
      setError("Failed to load job details. Please try again.");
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
        setError("Job not found.");
      }
      setLoading(false);
    } catch (err) {
      console.error("Error fetching job details:", err);
      setError("Failed to load job details. Please try again.");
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
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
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

        {/* Error and Loading States */}
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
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
                    <h4>{job.jobTitle}</h4>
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
          show={isJobInfoModalOpen}
          onHide={handleCloseJobInfoModal}
          centered
          aria-labelledby="job-details-modal"
        >
          <Modal.Header closeButton>
            <Modal.Title id="job-details-modal">
              {selectedJob?.jobTitle || "Job Details"}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {loading ? (
              <p>Loading job details...</p>
            ) : selectedJob ? (
              <>
                <p>
                  <strong>Description:</strong> {selectedJob.jobDescription}
                </p>
                <p>
                  <strong>Requirements:</strong> {selectedJob.jobRequirements}
                </p>
                <p>
                  <strong>Category:</strong> {selectedJob.jobCategory}
                </p>
                <p>
                  <strong>Job Link:</strong>{" "}
                  {selectedJob.jobLink || "No Job Link"}
                </p>
              </>
            ) : (
              <p>No details available.</p>
            )}
          </Modal.Body>
        </Modal>

        {/* Apply Modal */}
        <Modal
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
            <p>
              <strong>Any Additional Information Before Applying?</strong>
            </p>
            <textarea
                className="form-control"
                id="additionalInfo"
                rows={1}
                maxLength={50}
                placeholder="Additional Infomation"
                required=""
                defaultValue={""}
              />
            <button>Submit</button>
            {/* Add your form or additional content here */}
          </Modal.Body>
        </Modal>
      </motion.div>
    </Container>
  );
}

export default ApplyJobList;