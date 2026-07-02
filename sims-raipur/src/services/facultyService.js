import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp
} from "firebase/firestore";

import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject
} from "firebase/storage";

import { db, storage } from "../firebase/firebaseConfig";

// ➕ Upload Image + Add Faculty
export const addFaculty = (file, data, onProgress) => {
  return new Promise((resolve, reject) => {

    const storageRef = ref(storage, `faculty/${Date.now()}_${file.name}`);

    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      "state_changed",
      (snap) => {
        const progress = (snap.bytesTransferred / snap.totalBytes) * 100;
        onProgress?.(progress);
      },
      reject,
      async () => {
        const imageUrl = await getDownloadURL(uploadTask.snapshot.ref);

        await addDoc(collection(db, "faculty"), {
          ...data,
          imageUrl,
          createdAt: serverTimestamp(),
        });

        resolve();
      }
    );
  });
};

// ✏️ Update Faculty
export const updateFaculty = async (id, data) => {
  await updateDoc(doc(db, "faculty", id), data);
};

// ❌ Delete Faculty (with image)
export const deleteFaculty = async (item) => {
  if (item.imageUrl) {
    const path = decodeURIComponent(
      new URL(item.imageUrl).pathname.split("/o/")[1].split("?")[0]
    );

    await deleteObject(ref(storage, path));
  }

  await deleteDoc(doc(db, "faculty", item.id));
};