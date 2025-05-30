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
import { useNavigate } from "react-router-dom";

function UserInfo() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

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
        setUser(null); // Reset user state when logged out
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

  if (!user) {
    return <div>NO USER</div>;
  }

  return (
    <motion.div
      className="profile-card"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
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
        <div>hi</div>
      </div>
    </motion.div>
  );
}

export default UserInfo;
