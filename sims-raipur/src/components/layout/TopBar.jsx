import {
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

export default function TopBar() {
  return (
    // 2026 Clean Accent: एक गहरा स्लेट शेड जो वाइट टेक्स्ट और अंबर आइकन्स को उभारता है
    <div className="hidden bg-slate-950 text-slate-300 border-b border-slate-800 lg:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">

        {/* Left Section: Contextual Contact Quick-Links */}
        <div className="flex items-center gap-6 text-xs font-medium tracking-wide">

          {/* Click to Call */}
          <a 
            href="tel:+919876543210" 
            className="flex items-center gap-2 hover:text-white transition-colors duration-200 group"
          >
            <FaPhoneAlt className="text-amber-400 group-hover:scale-110 transition-transform duration-200" />
            <span>+91 9876543210</span>
          </a>

          {/* Click to Mail */}
          <a 
            href="mailto:info@simsraipur.edu.in" 
            className="flex items-center gap-2 hover:text-white transition-colors duration-200 group"
          >
            <FaEnvelope className="text-amber-400 group-hover:scale-110 transition-transform duration-200" />
            <span>info@simsraipur.edu.in</span>
          </a>

        </div>

        {/* Right Section: Accessible Social Links */}
        <div className="flex items-center gap-3">
          
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-1.5 rounded-full hover:bg-slate-800 hover:text-amber-400 transition-all duration-200 text-xs"
            aria-label="Visit SIMS Raipur on Facebook"
          >
            <FaFacebookF />
          </a>

          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-1.5 rounded-full hover:bg-slate-800 hover:text-amber-400 transition-all duration-200 text-xs"
            aria-label="Visit SIMS Raipur on Instagram"
          >
            <FaInstagram />
          </a>

          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-1.5 rounded-full hover:bg-slate-800 hover:text-amber-400 transition-all duration-200 text-xs"
            aria-label="Visit SIMS Raipur on LinkedIn"
          >
            <FaLinkedinIn />
          </a>

          <a 
            href="https://youtube.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-1.5 rounded-full hover:bg-slate-800 hover:text-amber-400 transition-all duration-200 text-xs"
            aria-label="Visit SIMS Raipur on YouTube"
          >
            <FaYoutube />
          </a>

        </div>

      </div>
    </div>
  );
}