import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <motion.header initial={{ y: -100 }} animate={{ y: 0 }}>
        <nav className="navbar navbar-expand-lg">
          <div className="container-fluid">
            <Link to="/" style={{ textDecoration: "none" }}>
              <div className="navbar-brand">
                <img
                  src="../images/creekside logo.png"
                  alt="../Creekside Highschool Logo"
                />
              </div>
            </Link>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasNavbar"
              aria-controls="offcanvasNavbar"
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav mx-auto">
                <li className="nav-item">
                  <Link to="/jobs-to-apply" style={{ textDecoration: "none" }}>
                    <motion.div
                      className="nav-link"
                      role="button"
                      initial={{ y: -100 }}
                      animate={{ y: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      JOBS TO APPLY
                    </motion.div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/jobs-applied" style={{ textDecoration: "none" }}>
                    <motion.div
                      className="nav-link"
                      role="button"
                      initial={{ y: -100 }}
                      animate={{ y: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      JOBS APPLIED
                    </motion.div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/create-Jobs" style={{ textDecoration: "none" }}>
                    <motion.div
                      className="nav-link"
                      role="button"
                      initial={{ y: -100 }}
                      animate={{ y: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      CREATE JOBS
                    </motion.div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link
                    to="/application-review"
                    style={{ textDecoration: "none" }}
                  >
                    <motion.div
                      className="nav-link"
                      role="button"
                      initial={{ y: -100 }}
                      animate={{ y: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      APPLICATION REVIEW
                    </motion.div>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/info" style={{ textDecoration: "none" }}>
                    <motion.div
                      className="nav-link"
                      role="button"
                      initial={{ y: -100 }}
                      animate={{ y: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      INFO
                    </motion.div>
                  </Link>
                </li>
              </ul>
              <div className="d-flex align-items-center">
                <Link to="/sign-in" style={{ textDecoration: "none" }}>
                  <div className="login-btn me-3">ACCOUNT</div>
                </Link>
              </div>
            </div>
          </div>
        </nav>
        <div
          className="offcanvas offcanvas-end"
          tabIndex={-1}
          id="offcanvasNavbar"
          aria-labelledby="offcanvasNavbarLabel"
        >
          <div className="offcanvas-header">
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            />
          </div>
          <div className="offcanvas-body">
            <ul className="navbar-nav">
              <li className="nav-item">
              <Link to="/jobs-to-apply" style={{ textDecoration: "none" }}>
                    <div className="nav-link" role="button">
                      JOBS TO APPLY
                    </div>
                  </Link>
              </li>
              <li className="nav-item">
              <Link to="/jobs-applied" style={{ textDecoration: "none" }}>
                    <div className="nav-link" role="button">
                      JOBS APPLIED
                    </div>
                  </Link>
              </li>
              <li className="nav-item">
              <Link to="/create-jobs" style={{ textDecoration: "none" }}>
                    <div className="nav-link" role="button">
                    CREATE JOBS
                    </div>
                  </Link>
              </li>
              <li className="nav-item">

                  <Link to="/application-review" style={{ textDecoration: "none" }}>
                    <div className="nav-link" role="button">
                      APPLICATION REVIEW
                    </div>
                  </Link>
    
              </li>
              <li className="nav-item">
                <Link to="/info" style={{ textDecoration: "none" }}>
                  <div className="nav-link" role="button">
                    INFO
                  </div>
                </Link>
              </li>
              <li className="nav-item">
              <Link to="/sign-in" style={{ textDecoration: "none" }}>
                  <div className="nav-link" role="button">
                    ACCOUNT
                  </div>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </motion.header>
    </>
  );
}

export default Navbar;
