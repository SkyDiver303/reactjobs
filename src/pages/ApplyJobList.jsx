import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Button } from "react-bootstrap";
import { useState } from "react";

function ApplyJobList() {
  const [jobs] = useState([
    { id: 1, title: "Software Engineer", category: "Technology" },
    { id: 2, title: "Data Analyst", category: "Data Science" },
    { id: 3, title: "UX Designer", category: "Design" },
    { id: 4, title: "Product Manager", category: "Management" },
    { id: 5, title: "DevOps Engineer", category: "Technology" },
    { id: 6, title: "hi", category: "boo,                                " },
  ]);

  const [filterCategory, setFilterCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    "All",
    "Technology",
    "Data Science",
    "Design",
    "Management",
  ];

  const filteredJobs = jobs.filter((job) => {
    const matchesCategory =
      filterCategory === "All" || job.category === filterCategory;
    const matchesSearch = job.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSearch = () => {
    setSearchQuery(document.getElementById("searchInput").value);
  };

  return (
    <Container className="py-5">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Row className="mb-4">
          <Col md={6}>
            <input
              id="searchInput"
              type="text"
              placeholder="Search jobs..."
              className="form-control"
              onChange={(e) => setSearchQuery(e.target.value)}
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
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </Col>
        </Row>

        <Row>
          {filteredJobs.map((job, index) => (
            <Col md={4} key={job.id} className="mb-4">
              <motion.div
                className="border p-3 rounded"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <h5>Job #{index + 1}</h5>
                <h4>{job.title}</h4>
                <p>Category: {job.category}</p>
                <Button
                  variant="outline-primary"
                  href={`/job/${job.id}`}// MAKE THIS JOB UID!!!
                  target="_blank"
                >
                  More Info
                </Button>
              </motion.div>
            </Col>
          ))}
        </Row>
      </motion.div>
    </Container>
  );
}

export default ApplyJobList;
