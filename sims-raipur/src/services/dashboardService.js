import { db } from "../firebase/firebaseConfig";
import { collection, getCountFromServer } from "firebase/firestore";

export const getDashboardStats = async () => {
  const collections = [
    "courses",
    "notices",
    "events",
    "gallery",
    "testimonials",
  ];

  const results = await Promise.all(
    collections.map(async (name) => {
      const snapshot = await getCountFromServer(collection(db, name));
      return {
        name,
        count: snapshot.data().count,
      };
    })
  );

  return results;
};