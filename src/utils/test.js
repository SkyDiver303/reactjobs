import { db, collection, getDocs, doc, updateDoc } from '../firebase.js';


// Fetch jobs with jobStatus "nry"
export const fetchPendingJobs = async () => {
  try {
    const postCollection = collection(db, "posting");
    const snapshot = await getDocs(postCollection);
    const jobs = [];
    const uids = [];

    snapshot.forEach((doc) => {
      const data = doc.data();
      if (data.jobStatus === "nry") {
        jobs.push(data);
        uids.push(doc.id);
        console.log(uids);
      }
    });

    return { success: true, jobs, uids };
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return { success: false, message: "Error fetching jobs" };
  }
};

// Update job status
export const updateJobStatus = async (jobId, status) => {
  try {
    const jobRef = doc(db, "posting", jobId);
    await updateDoc(jobRef, { jobStatus: status });
    return { success: true, message: `Job ${status}d successfully` };
  } catch (error) {
    console.error("Error updating job status:", error);
    return { success: false, message: "Failed to update job status" };
  }
};

// Convert gradeArray to string (e.g., [true, false, true, false] -> "9th, 11th")
export const arrayToGrade = (gradeArray) => {
  const grades = [];
  if (gradeArray[0]) grades.push("9th");
  if (gradeArray[1]) grades.push("10th");
  if (gradeArray[2]) grades.push("11th");
  if (gradeArray[3]) grades.push("12th");
  return grades.join(", ") || "None";
};