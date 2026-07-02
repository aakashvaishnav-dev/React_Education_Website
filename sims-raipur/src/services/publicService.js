import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

// 📚 Courses
export const getCourses = async () => {
  const snap = await getDocs(collection(db, "courses"));

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
};

// 👨‍🏫 Faculty
export const getFaculty = async () => {
  const snap = await getDocs(collection(db, "faculty"));

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
};

// 💬 Testimonials
export const getTestimonials = async () => {
  const snap = await getDocs(collection(db, "testimonials"));

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
};