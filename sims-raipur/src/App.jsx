import TopBar from "./components/layout/TopBar";
import Navbar from "./components/layout/Navbar";
import AppRoutes from "./routes/AppRoutes";
import { db } from "./firebase/firebaseConfig";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

console.log("Firebase Connected:", db);

export default function App() {
  return (
    <>
      <TopBar />
      <Navbar />
      <AppRoutes />
      <Toaster position="top-right" />
    </>
  );
}