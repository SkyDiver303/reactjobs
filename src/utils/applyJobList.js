import { db, auth, collection, addDoc, } from '../firebase.js';

export const createApplications =  async (notes, applyUid) => {
    try{
    // Check if user is authenticated
    const user = auth.currentUser;
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to create a job",
      };
    }

    const applicationCollection = collection(db,"application");
    const applicationData = {
        applicantNotes: notes,
        applicationUid: applyUid,
        applicantUid: user.uid,
        applicationStatus: "Not Reviewed Yet"
    };
    await addDoc(applicationCollection, applicationData);
    return {
      success: true,
      message: "Job created successfully",
    };
    }catch (error) {
    console.error("Error creating application:", error);
    return {
      success: false,
      message: "Failed to create application",
    };
  }




}


