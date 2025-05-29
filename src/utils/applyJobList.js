import { db, auth, collection, addDoc, doc, getDoc } from "../firebase.js";

const handleMoreInfo = async (jobId) => {
  try {
    const jobDoc = await getDoc(doc(db, "posting", jobId));
    if (jobDoc.exists()) {
      const jobData = jobDoc.data();
      return {
        jobTitle: jobData.jobTitle,
        creatorUid: jobData.createdUserUid
      };
    }
    return null;
  } catch (err) {
    console.error("Error fetching job details:", err);
    return null;
  }
};

export const createApplications = async (notes, applyUid) => {
  try {
    const user = auth.currentUser;
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to create an application",
      };
    }

    const jobInfo = await handleMoreInfo(applyUid);
    if (!jobInfo) {
      return {
        success: false,
        message: "Job not found or invalid job ID",
      };
    }

    const applicationCollection = collection(db, "application");
    const applicationData = {
      appJobTitle: jobInfo.jobTitle,
      postEmployer: jobInfo.creatorUid, 
      applicantNotes: notes,
      applicationUid: applyUid,
      applicantUid: user.uid,
      applicationStatus: "Not Reviewed Yet",
    };

    await addDoc(applicationCollection, applicationData);
    return {
      success: true,
      message: "Application created successfully",
    };
  } catch (error) {
    console.error("Error creating application:", error);
    return {
      success: false,
      message: "Failed to create application",
    };
  }
};