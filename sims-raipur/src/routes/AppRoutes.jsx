import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Courses from "../pages/Courses";
import Admissions from "../pages/Admissions";
import Faculty from "../pages/Faculty";
import Gallery from "../pages/Gallery";
import Blogs from "../pages/Blogs";
import Notice from "../pages/Notice";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";
import AdminLogin from "../pages/admin/Login";
import AdminDashboard from "../pages/admin/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import AdminCourses from "../pages/admin/Courses";
import AdminNotices from "../pages/admin/Notices";
import AdminEvents from "../pages/admin/Events";
import AdminGallery from "../pages/admin/Gallery";
import AdminTestimonials from "../pages/admin/Testimonials";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/admissions" element={<Admissions />} />
      <Route path="/faculty" element={<Faculty />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/notice" element={<Notice />} />
      <Route path="/contact" element={<Contact />} />

      <Route path="*" element={<NotFound />} />

      {/* Public */}
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/courses" element={<AdminCourses />} />


      {/* Protected Admin */}
      {/* <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      /> */}

      <Route path="/admin/notices" element={<AdminNotices />} />
      <Route path="/admin/events" element={<AdminEvents />} />
      <Route path="/admin/gallery" element={<AdminGallery />} />
      <Route path="/admin/testimonials" element={<AdminTestimonials />} />

      {/* <Route
        path="/admin/notices"
        element={
          <ProtectedRoute>
            <AdminNotices />
          </ProtectedRoute>
        }
      /> */}

      {/* <Route
        path="/admin/events"
        element={
          <ProtectedRoute>
            <AdminEvents />
          </ProtectedRoute>
        }
      /> */}

      {/* <Route
        path="/admin/testimonials"
        element={
          <ProtectedRoute>
            <AdminTestimonials />
          </ProtectedRoute>
        }
      /> */}

    </Routes>
  );
}