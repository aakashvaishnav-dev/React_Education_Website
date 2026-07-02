import { db } from "../firebase/firebaseConfig";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";

export const getCourses = async () => {
  try {
    const snapshot = await getDocs(courseCollection);

    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("Error fetching courses:", error);
    throw error;
  }
};

const courseCollection = collection(db, "courses");

export const addCourse = async (courseData) => {
  try {
    const docRef = await addDoc(courseCollection, {
      ...courseData,
      createdAt: serverTimestamp(),
    });

    return docRef.id;
  } catch (error) {
    console.error("Error adding course:", error);
    throw error;
  }
};

export const deleteCourse = async (id) => {
  try {
    await deleteDoc(doc(db, "courses", id));
  } catch (error) {
    console.error("Error deleting course:", error);
    throw error;
  }
};

export const updateCourse = async (id, courseData) => {
  try {
    const courseRef = doc(db, "courses", id);

    await updateDoc(courseRef, {
      ...courseData,
    });
  } catch (error) {
    console.error("Error updating course:", error);
    throw error;
  }
};