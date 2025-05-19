import {
  db,
  auth,
  collection,
  getDocs,
  getDoc,
  doc,
  updateDoc,
} from "../firebase.js";

// Check if the user is an admin
export const checkAdmin = async () => {
    try {
      const user = auth.currentUser;
      if (!user) {
        return { success: false, message: "No user is signed in" };
      }
  
      const loggedInUserId = localStorage.getItem("loggedInUserId");
      if (!loggedInUserId) {
        return { success: false, message: "No user ID found" };
      }
  
      const docRef = doc(db, "users", loggedInUserId);
      const docSnap = await getDoc(docRef);
  
      if (docSnap.exists() && docSnap.data().userLevel === "Admin") {
        return { success: true, message: "User is an admin" };
      } else {
        return { success: false, message: "User is not an admin" };
      }
    } catch (error) {
      console.error("Error checking admin status:", error);
      return { success: false, message: "Error checking admin status" };
    }
  };
