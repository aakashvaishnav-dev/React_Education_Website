import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";

import Container from "../../common/Container";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-900">
      <Container>
        
        {/* Main Grid Matrix */}
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">

          {/* 1. College Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 select-none">
              <span className="text-xl font-black tracking-wider text-white">
                SIMS
              </span>
              <span className="text-xs font-bold px-1.5 py-0.5 bg-blue-900/50 text-blue-300 rounded uppercase tracking-wider border border-blue-800/40">
                Raipur
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed font-medium">
              Shriram Institute of Management and Studies (SIMS) is committed to nurturing global leaders through cutting-edge technology, ethics, and industry-ready academic excellence.
            </p>
          </div>

          {/* 2. Interactive Quick Links */}
          <div>
            <h3 className="text-base font-bold text-white tracking-tight uppercase">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/" className="hover:text-amber-400 transition-colors duration-200">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition-colors duration-200">About Us</Link>
              </li>
              <li>
                <Link to="/admissions" className="hover:text-amber-400 transition-colors duration-200">Admissions</Link>
              </li>
              <li>
                <Link to="/notice" className="hover:text-amber-400 transition-colors duration-200">Official Notices</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition-colors duration-200">Contact Desk</Link>
              </li>
            </ul>
          </div>

          {/* 3. Academic Programs Links */}
          <div>
            <h3 className="text-base font-bold text-white tracking-tight uppercase">Programs</h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              <li>
                <Link to="/courses" className="hover:text-amber-400 transition-colors duration-200">BCA (Comp. Applications)</Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-amber-400 transition-colors duration-200">B.Sc (Information Tech.)</Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-amber-400 transition-colors duration-200">BBA (Management)</Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-amber-400 transition-colors duration-200">PGDCA Diploma</Link>
              </li>
            </ul>
          </div>

          {/* 4. Corrected Contact Desk & Social Matrix */}
          <div>
            <h3 className="text-base font-bold text-white tracking-tight uppercase">Contact Us</h3>
            <ul className="mt-4 space-y-3 text-sm font-medium text-slate-400">
              <li className="flex items-start gap-2.5">
                <span className="text-amber-400 shrink-0 mt-0.5">📍</span>
                <span>Near Shankar Nagar, Raipur, Chhattisgarh, 492001</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-amber-400 shrink-0">📞</span>
                <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="text-amber-400 shrink-0">✉</span>
                <a href="mailto:info@simsraipur.edu.in" className="hover:text-white transition-colors">info@simsraipur.edu.in</a>
              </li>
            </ul>

            {/* Accessible Rounded Social Circles */}
            <div className="mt-5 flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all duration-300 text-sm" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:bg-pink-600 hover:text-white hover:border-pink-500 transition-all duration-300 text-sm" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:bg-sky-500 hover:text-white hover:border-sky-400 transition-all duration-300 text-sm" aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:bg-blue-700 hover:text-white hover:border-blue-600 transition-all duration-300 text-sm" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copy Bar Layer */}
        <div className="border-t border-slate-900 py-6 text-center text-xs font-semibold text-slate-500 tracking-wider">
          © {currentYear} SIMS Raipur. All rights reserved. Built for Academic Brilliance.
        </div>

      </Container>
    </footer>
  );
}