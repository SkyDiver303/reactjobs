import { db, auth, collection, addDoc, } from '../firebase.js';

export const createJobs = async (title, description, requirements, level9, level10, level11, level12, category, link) => {
  try {
    // Check if user is authenticated
    const user = auth.currentUser;
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to create a job",
      };
    }

    const level = [level9, level10, level11, level12];
    console.log(level);
    console.log(level9);
    console.log(typeof level9);

    // Validate input fields
    if (!title || !description || !requirements || !category) {
      return {
        success: false,
        message: "All required fields must be filled",
      };
    }

    // Add job to Firestore 'jobs' collection
    const jobsCollection = collection(db, "posting");
    const jobData = {
     jobTitle: title,
      jobDescription: description,
      jobRequirements: requirements,
      gradeArray: level,
      jobCategroy: category,
      jobLink: link,
      createdUserUid: user.uid, // Store the creator's user ID
      createdAt: new Date(), // Store creation timestamp

    };
    console.log(jobData);
    await addDoc(jobsCollection, jobData);

    return {
      success: true,
      message: "Job created successfully",
    };
  } catch (error) {
    console.error("Error creating job:", error);
    return {
      success: false,
      message: "Failed to create job",
    };
  }
};

