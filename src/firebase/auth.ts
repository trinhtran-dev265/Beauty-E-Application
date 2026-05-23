import {
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";

import {
  doc,
  getDoc
} from "firebase/firestore";

import { auth, db } from "./firebase";

export const loginAdmin = async (
  email:string,
  password:string
) => {

  const credential =
    await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

  const uid = credential.user.uid;

  const userRef = doc(
    db,
    "users",
    uid
  );

  const userSnap =
    await getDoc(userRef);

  if(!userSnap.exists()){

    throw new Error(
      "Không tìm thấy user"
    );

  }

  const userData =
    userSnap.data();

  if(userData.role!=="Admin"){

    await signOut(auth);

    throw new Error(
      "Không có quyền Admin"
    );

  }

  return {
    uid,
    ...userData
  };

};