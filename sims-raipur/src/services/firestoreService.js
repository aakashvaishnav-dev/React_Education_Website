import { db } from "../firebase/firebaseConfig";
import { deleteObject, ref } from "firebase/storage";
import { storage } from "../firebase-config";
import { db } from "../firebase-config";
import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";

// CREATE
export const addDocument = async (collectionName, data) => {
  const docRef = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
};

// READ
export const getDocuments = async (collectionName) => {
  const snapshot = await getDocs(collection(db, collectionName));

  return snapshot.docs.map((docItem) => ({
    id: docItem.id,
    ...docItem.data(),
  }));
};

// UPDATE
export const updateDocument = async (
  collectionName,
  id,
  data
) => {
  const ref = doc(db, collectionName, id);

  await updateDoc(ref, {
    ...data,
    updatedAt: serverTimestamp(),
  });
};

// DELETE
export const deleteDocument = async (
  collectionName,
  id
) => {
  await deleteDoc(
    doc(db, collectionName, id)
  );
};

// Firestore + Storage delete
export const deleteGalleryItem = async (item) => {
  try {
    // imageUrl should be full download URL
    if (item.imageUrl) {
      const url = new URL(item.imageUrl);
      const path = decodeURIComponent(
        url.pathname.split("/o/")[1].split("?")[0]
      );

      const imageRef = ref(storage, path);
      await deleteObject(imageRef);
    }

    await deleteDoc(doc(db, "gallery", item.id));

  } catch (error) {
    console.error(error);
    throw error;
  }
};