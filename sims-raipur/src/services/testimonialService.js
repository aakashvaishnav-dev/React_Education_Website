import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { doc, updateDoc } from "firebase/firestore";

// ✏️ Update Testimonial
export const updateTestimonial = async (id, data) => {
  try {
    await updateDoc(doc(db, "testimonials", id), {
      ...data,
    });
  } catch (error) {
    console.error("Update Error:", error);
    throw error;
  }
};

// ➕ Add Testimonial
export const addTestimonial = async (data) => {
  try {
    await addDoc(collection(db, "testimonials"), {
      ...data,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Add Testimonial Error:", error);
    throw error;
  }
};