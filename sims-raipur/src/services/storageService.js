import { storage } from "../firebase/firebaseConfig";
import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

export const uploadImage = async (file, folder = "gallery") => {
  const fileName = `${Date.now()}-${file.name}`;

  const storageRef = ref(storage, `${folder}/${fileName}`);

  await uploadBytes(storageRef, file);

  return await getDownloadURL(storageRef);
};