import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Courses", path: "/courses" },
  { name: "Admissions", path: "/admissions" },
  { name: "Faculty", path: "/faculty" },
  { name: "Gallery", path: "/gallery" },
  { name: "Blogs", path: "/blogs" },
  { name: "Notice", path: "/notice" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // स्क्रॉल होने पर बैकग्राउंड बदलने के लिए इफेक्ट
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // रूट चेंज होने पर मोबाइल मेनू बंद करना
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-blue-900/90 backdrop-blur-md shadow-lg py-3"
          : "bg-blue-950 py-4"
      } text-white`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        
        {/* Logo Section */}
        <NavLink to="/" className="flex items-center gap-2 select-none">
          <span className="text-2xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-blue-200">
            SIMS
          </span>
          <span className="hidden sm:inline-block text-xs font-semibold px-2 py-0.5 bg-blue-800 text-blue-200 rounded-md uppercase tracking-widest border border-blue-700">
            Raipur
          </span>
        </NavLink>

        {/* Hamburger Menu Trigger for Mobile/Tablet */}
        <button
          className="text-2xl lg:hidden p-1.5 hover:bg-white/10 rounded-xl transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>

        {/* Navigation Layers */}
        <nav>
          {/* Desktop Menu - (अब lg: पर दिखेगा क्योंकि 9 आइटम्स हैं) */}
          <ul className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `text-sm font-semibold tracking-wide py-1.5 relative group transition-colors duration-300 ${
                      isActive ? "text-amber-400" : "text-slate-100 hover:text-amber-300"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.name}
                      {/* Active & Hover Underline Micro-Animation */}
                      <span
                        className={`absolute bottom-0 left-0 h-[2px] bg-amber-400 transition-all duration-300 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile/Tablet Drawer - Animated CSS Dropdown */}
          <div
            className={`absolute left-0 top-full w-full bg-blue-950/98 backdrop-blur-lg lg:hidden border-t border-blue-900/60 transition-all duration-300 ease-in-out origin-top shadow-xl ${
              isOpen
                ? "opacity-100 scale-y-100 pointer-events-auto"
                : "opacity-0 scale-y-0 pointer-events-none"
            }`}
          >
            <ul className="flex flex-col gap-1 p-5 max-h-[80vh] overflow-y-auto">
              {navItems.map((item) => (
                <li key={item.name}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `flex w-full items-center px-4 py-3 rounded-xl font-medium tracking-wide transition-all ${
                        isActive
                          ? "bg-amber-500 text-blue-950 font-bold shadow-md shadow-amber-500/10"
                          : "text-slate-200 hover:bg-white/5 hover:text-white"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}