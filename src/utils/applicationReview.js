import {
  db,
  doc,
  updateDoc,
} from "../firebase.js";

export const updateStatus = async (values) => {
  let i = 0;
  while ( i <Object.keys(values).length){
    const newStatus =  Object.values(values);
    const statusUid =  Object.keys(values);
    try{
      updateDoc(doc(db, "application", statusUid[i]), {applicationStatus: newStatus[i]});
    }catch(error) {
      console.error(error);
    }
    i++;
  }
  location.reload();
};
