"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Logo from "../ui/Logo";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 20);
  });

  return (
    <header className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <motion.div
        layout
        className={`pointer-events-auto transition-all duration-500 ease-in-out flex items-center justify-between ${
          isScrolled 
            ? "w-full max-w-4xl bg-white/70 backdrop-blur-xl border border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] py-2 px-4 rounded-full" 
            : "w-full max-w-7xl bg-transparent py-4 px-0"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <Logo className={isScrolled ? "w-7 h-7" : "w-10 h-10"} animate={false} />
          <span className={`font-bold tracking-tight text-brand-navy transition-all ${isScrolled ? "text-xl" : "text-[22px]"}`}>
            AgentOS <span className="font-medium text-gray-500">Lite</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {["Product", "Research", "Agents", "How it works"].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(/ /g, "-")}`} 
              className={`text-[15px] font-medium transition-colors hover:text-brand-purple ${isScrolled ? "text-gray-600" : "text-gray-900"}`}
            >
              {item}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-5">
          <button className={`text-[15px] font-medium transition-colors hover:text-brand-navy ${isScrolled ? "text-gray-600" : "text-gray-800"}`}>
            Sign In
          </button>
          <button className={`text-[15px] font-semibold rounded-[14px] bg-brand-navy text-white hover:bg-gray-800 transition-all shadow-sm ${isScrolled ? "px-5 py-2.5" : "px-6 py-3"}`}>
            Start Exploring →
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 text-gray-800" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </motion.div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full mt-4 left-4 right-4 bg-white/90 backdrop-blur-xl border border-gray-200 p-4 rounded-2xl shadow-xl flex flex-col gap-4 pointer-events-auto"
        >
          {["Product", "Research", "Agents", "How it works"].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/ /g, "-")}`} className="text-base font-medium text-gray-800 p-2 hover:bg-brand-lavender rounded-lg">
              {item}
            </a>
          ))}
          <hr className="border-gray-100" />
          <button className="w-full text-center text-sm font-medium p-3 text-gray-600">Sign In</button>
          <button className="w-full text-center text-sm font-medium p-3 rounded-xl bg-brand-navy text-white">Start Exploring →</button>
        </motion.div>
      )}
    </header>
  );
}

