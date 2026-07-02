import {
  ref,
  uploadBytesResumable,
  getDownloadURL
} from "firebase/storage";

import {
  collection,
  addDoc,
  serverTimestamp
} from "firebase/firestore";

import { storage, db } from "../firebase-config";

export const uploadGalleryImage = (file, title, onProgress) => {
  return new Promise((resolve, reject) => {

    const storageRef = ref(storage, `gallery/${Date.now()}_${file.name}`);

    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",

      (snapshot) => {
        const progress = Math.round(
          (snapshot.bytesTransferred / snapshot.totalBytes) * 100
        );

        onProgress(progress);
      },

      (error) => {
        reject(error);
      },

      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);

        await addDoc(collection(db, "gallery"), {
          title,
          imageUrl: downloadURL,
          createdAt: serverTimestamp(),
        });

        resolve(downloadURL);
      }
    );
  });
};