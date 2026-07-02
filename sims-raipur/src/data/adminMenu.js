import {
  FaHome,
  FaBook,
  FaBullhorn,
  FaCalendarAlt,
  FaImages,
  FaCommentDots,
  FaCog,
} from "react-icons/fa";

const adminMenu = [
  {
    id: 1,
    title: "Dashboard",
    path: "/admin/dashboard",
    icon: FaHome,
  },
  {
    id: 2,
    title: "Courses",
    path: "/admin/courses",
    icon: FaBook,
  },
  {
    id: 3,
    title: "Notices",
    path: "/admin/notices",
    icon: FaBullhorn,
  },
  {
    id: 4,
    title: "Events",
    path: "/admin/events",
    icon: FaCalendarAlt,
  },
  {
    id: 5,
    title: "Gallery",
    path: "/admin/gallery",
    icon: FaImages,
  },
  {
    id: 6,
    title: "Testimonials",
    path: "/admin/testimonials",
    icon: FaCommentDots,
  },
  {
    id: 7,
    title: "Settings",
    path: "/admin/settings",
    icon: FaCog,
  },
];

export default adminMenu;