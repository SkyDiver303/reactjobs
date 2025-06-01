import { motion } from "framer-motion";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState, useEffect } from "react";
import { getAuth, onAuthStateChanged, getDoc, db, doc } from "../firebase.js";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [manager, setManager] = useState("");
  const auth = getAuth();
  const navigate = useNavigate();

  //checks whether user is admin
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        localStorage.setItem("loggedInUserId", currentUser.uid);
        const docRef = doc(db, "users", currentUser.uid);

        getDoc(docRef)
          .then((docSnap) => {
            if (docSnap.exists()) {
              const userData = docSnap.data();
              setManager(userData.userLevel === "Admin");
            } else {
              setManager(false);
            }
            setUser(currentUser);
          })
          .catch((error) => {
            console.error("Error fetching user document:", error);
            setManager(false);
            setUser(currentUser);
          });
      } else {
        // User is logged out
        localStorage.removeItem("loggedInUserId");
        setUser(null);
        setManager(false);
      }
    });

    return () => unsubscribe();
  });

  const handleLogout = async () => {
    try {
      await auth.signOut();
      setIsOpen(false);
      navigate("/sign-in");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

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
                      MY APPLICATION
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
                  <Link to="/judge" style={{ textDecoration: "none" }}>
                    <motion.div
                      className="nav-link"
                      role="button"
                      initial={{ y: -100 }}
                      animate={{ y: 0 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      JUDGE
                    </motion.div>
                  </Link>
                </li>
                <li className="nav-item">
                  {manager ? (
                    <>
                      <Link to="/admin" style={{ textDecoration: "none" }}>
                        <div className="nav-link" role="button">
                          ADMIN
                        </div>
                      </Link>
                    </>
                  ) : (
                    <></>
                  )}
                </li>
              </ul>
              <div className="dropdown">
                <button
                  className="btn btn-secondary dropdown-toggle"
                  type="button"
                  id="accountDropdown"
                  onClick={() => setIsOpen(!isOpen)}
                  aria-expanded={isOpen}
                >
                  Account
                </button>
                {isOpen && (
                  <div
                    className="dropdown-menu show"
                    aria-labelledby="accountDropdown"
                  >
                    {!user ? (
                      <>
                        <Link
                          className="dropdown-item"
                          to="/sign-up"
                          onClick={() => setIsOpen(false)}
                        >
                          Sign Up
                        </Link>
                        <Link
                          className="dropdown-item"
                          to="/sign-in"
                          onClick={() => setIsOpen(false)}
                        >
                          Sign In
                        </Link>
                      </>
                    ) : (
                      <>
                        <Link
                          className="dropdown-item"
                          to="/user-info"
                          onClick={() => setIsOpen(false)}
                        >
                          User Info
                        </Link>
                        <div className="dropdown-divider"></div>
                        <button
                          className="dropdown-item"
                          onClick={handleLogout}
                        >
                          Logout
                        </button>
                      </>
                    )}
                  </div>
                )}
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
                <Link to="/" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    HOMEPAGE
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/jobs-to-apply" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    JOBS TO APPLY
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/jobs-applied" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    MY APPLICATION
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/create-jobs" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    CREATE JOBS
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/application-review"
                  style={{ textDecoration: "none" }}
                >
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    APPLICATION REVIEW
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/judge" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    JUDGE
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/info" style={{ textDecoration: "none" }}>
                  <div
                    className="nav-link"
                    role="button"
                    data-bs-dismiss="offcanvas"
                  >
                    INFO
                  </div>
                </Link>
              </li>
              <li className="nav-item">
                {manager ? (
                  <>
                    <Link to="/admin" style={{ textDecoration: "none" }}>
                      <div
                        className="nav-link"
                        role="button"
                        data-bs-dismiss="offcanvas"
                      >
                        ADMIN
                      </div>
                    </Link>
                  </>
                ) : (
                  <></>
                )}
              </li>
              <li>
                <div className="dropdown">
                  <button
                    className="btn btn-secondary dropdown-toggle"
                    type="button"
                    id="accountDropdown"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-expanded={isOpen}
                  >
                    Account
                  </button>
                  {isOpen && (
                    <div
                      className="dropdown-menu show"
                      aria-labelledby="accountDropdown"
                      data-bs-dismiss="offcanvas"
                    >
                      {!user ? (
                        <>
                          <Link
                            className="dropdown-item"
                            to="/sign-up"
                            onClick={() => setIsOpen(false)}
                          >
                            Sign Up
                          </Link>
                          <Link
                            className="dropdown-item"
                            to="/sign-in"
                            onClick={() => setIsOpen(false)}
                          >
                            Sign In
                          </Link>
                        </>
                      ) : (
                        <>
                          <Link
                            className="dropdown-item"
                            to="/user-info"
                            onClick={() => setIsOpen(false)}
                          >
                            User Info
                          </Link>
                          <div className="dropdown-divider"></div>
                          <button
                            className="dropdown-item"
                            onClick={handleLogout}
                          >
                            Logout
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </li>
            </ul>
          </div>
        </div>
      </motion.header>
    </>
  );
}

export default Navbar;
