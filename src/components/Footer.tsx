import { ArrowRight, Instagram, Linkedin, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div className="relative mt-24 sm:mt-32">
      {/* Decorative Background Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 via-indigo-500/20 to-pink-500/20 rounded-[44px] sm:rounded-[64px] blur-2xl opacity-40"></div>

      {/* Main Footer Card */}
      <footer className="relative bg-[#0A0A0B] rounded-[40px] sm:rounded-[60px] overflow-hidden text-white shadow-2xl ring-1 ring-white/10 reveal-on-scroll">
        {/* Creative Shape Accents */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
        <div className="absolute -top-[300px] left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-purple-900/20 blur-[120px] rounded-full pointer-events-none mix-blend-screen"></div>

        <div className="px-8 py-16 sm:px-16 sm:py-24 relative z-10">
          <div className="flex flex-col lg:flex-row justify-between gap-16 lg:gap-24">
            {/* Brand Column */}
            <div className="max-w-sm">
              <Link
                to="/"
                className="text-2xl font-semibold tracking-tight text-white flex items-center gap-1 mb-6"
              >
                Aura
                <span className="text-gray-600">.</span>
              </Link>
              <p className="text-gray-400 text-base leading-relaxed mb-8 font-normal">
                Curating the finest vintage fashion and timeless accessories for
                the modern wardrobe.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all text-white border border-white/5"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all text-white border border-white/5"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:scale-110 transition-all text-white border border-white/5"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Links Columns */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 flex-1">
              <div className="">
                <h4 className="font-medium text-white mb-6">Platform</h4>
                <ul className="space-y-4 text-sm text-gray-400 font-normal">
                  <li className="">
                    <Link
                      to="/templates"
                      className="hover:text-white transition-colors"
                    >
                      Templates
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/pricing"
                      className="hover:text-white transition-colors"
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/features"
                      className="hover:text-white transition-colors"
                    >
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/integrations"
                      className="hover:text-white transition-colors"
                    >
                      Integrations
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-white mb-6">Company</h4>
                <ul className="space-y-4 text-sm text-gray-400 font-normal">
                  <li>
                    <Link
                      to="/about"
                      className="hover:text-white transition-colors"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/careers"
                      className="hover:text-white transition-colors"
                    >
                      Careers
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/blog"
                      className="hover:text-white transition-colors"
                    >
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="hover:text-white transition-colors"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <h4 className="font-medium text-white mb-6">Stay updated</h4>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="email@domain.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-600 focus:outline-none focus:border-purple-500/50 transition-colors"
                  />
                  <button className="absolute right-2 top-2 p-1.5 bg-white text-black rounded-lg hover:bg-gray-200 transition-colors shadow-lg">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-20 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-6">
            <p className="text-sm text-gray-500 font-normal">
              © 2026 Aura Vintage. All rights reserved.
            </p>
            <div className="flex gap-8 text-sm text-gray-500 font-medium">
              <Link
                to="/privacy-policy"
                className="hover:text-white transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms-of-service"
                className="hover:text-white transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        {/* Large Typographic Background */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 opacity-[0.02] select-none pointer-events-none whitespace-nowrap">
          <span className="text-[12rem] sm:text-[18rem] font-bold tracking-tighter leading-none">
            Aura
          </span>
        </div>
      </footer>
    </div>
  );
}
