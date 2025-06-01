import { db, doc, updateDoc } from "../firebase.js";

export const updateStatus = async (values) => {
  const statusUids = Object.keys(values);
  const newStatuses = Object.values(values);

  const updatePromises = statusUids.map((uid, index) =>
    updateDoc(doc(db, "application", uid), {
      applicationStatus: newStatuses[index],
    }).catch((error) => {
      console.error(`Error updating document ${uid}:`, error);
    })
  );

  await Promise.all(updatePromises);
  location.reload();
};
