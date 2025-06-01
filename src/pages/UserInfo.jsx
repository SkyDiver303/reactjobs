import { motion } from "framer-motion";
import {
  db,
  doc,
  getDoc,
  getAuth,
  onAuthStateChanged,
  collection,
  getDocs,
  auth,
  query,
  where,
} from "../firebase.js";
import { useState, useEffect } from "react";
import { Container, Row, Col, Button, Modal } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

function UserInfo() {
  const [posts, setPosts] = useState([]);
  const [filterCategory, setFilterCategory] = useState("All Statuses");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedJob, setSelectedJob] = useState(null);
  const [isJobInfoModalOpen, setIsJobInfoModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [userUid, setUserUid] = useState(null);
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
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUserUid(user.uid);
      } else {
        setUserUid(null);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        localStorage.setItem("loggedInUserId", currentUser.uid);
        const docRef = doc(db, "users", currentUser.uid);
        getDoc(docRef)
          .then((docSnap) => {
            if (docSnap.exists()) {
              setUser({ uid: currentUser.uid, ...docSnap.data() });
            } else {
              console.error("No such document!");
            }
          })
          .catch((error) => {
            console.error("Error fetching user document:", error);
          });
      } else {
        // User is logged out
        localStorage.removeItem("loggedInUserId");
        setUser(null);
      }
    });
    return () => unsubscribe();
  }, []);

  //logout
  const handleLogout = async () => {
    try {
      await auth.signOut();
      navigate("/sign-in");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  // Categories for filtering
  const categories = [
    "All Statuses",
    "Approve",
    "Disapprove",
    "Job Done",
    "Not Reviewed Yet",
  ];

  // Fetch job postings
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const snapshot = await getDocs(
          query(
            collection(db, "posting"),
            where("createdUserUid", "==", userUid)
          )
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
  }, [userUid]);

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

  //if there is no user
  if (!user) {
    return (
      <Container className="py-5">
      <Modal show = {true} centered backdrop="static" keyboard={false}>
        <Modal.Header>
          <Modal.Title id="restricted-access-modal">
            Access Restricted
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>
            <strong>
              You must be logged in to view your user info.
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
      <div>Please Login To View User Info</div>
      </Container>
    );
  }

  return (
    <motion.div
      className="profile-card"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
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
      <div className="profile-body">
        <h2>User Profile:</h2>
        <div className="info-item">
          <h3 className="mt-3">Hello, {user.userFullName}!</h3>
        </div>
        <div className="info-item">
          <p>
            <strong>Email:</strong> {user.userEmail}
          </p>
        </div>
        <div className="info-item">
          <p>
            <strong>Id:</strong> {user.userId}
          </p>
        </div>
        <div className="info-item">
          <p>
            <strong>Level:</strong> {user.userLevel}
          </p>
        </div>
        <div className="info-item">
          <p>
            <strong>Uid:</strong> {user.uid}
          </p>
        </div>
        <button className="btn btn-primary" onClick={handleLogout}>
          Log Out
        </button>
      </div>
      <br></br>
      <div className="profile-body">
        <div>
          <p style={{ fontSize: "20px" }}>
            <strong>Here Is The List Of Job Postings You Have Made</strong>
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
                      <p>Status: {job.jobStatus}</p>
                      <Button
                        variant="primary"
                        onClick={() => handleMoreInfo(job.id)}
                        aria-label={`View more details for ${job.jobTitle}`}
                        className="me-2"
                      >
                        More Info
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
            size="lg"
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
                      <strong>Requirements:</strong>{" "}
                      {selectedJob.jobRequirements}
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
                      {(
                        <a href={selectedJob.jobLink}>{selectedJob.jobLink}</a>
                      ) || "No Job Link"}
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
        </div>
      </div>
    </motion.div>
  );
}

export default UserInfo;
