"use client";

import { useState, useEffect } from "react";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sun,
  Moon,
  Briefcase,
  Menu,
  X,
  Globe,
  Mail,
  MessageCircle,
  Video
} from "lucide-react";

// Assuming logo is in public, or we import from assets if it exists
// import logo from "../assets/logo.png";

export function Navbar() {
  const pathname = usePathname();
  const isProjects = pathname === '/courses'; // assuming /courses is what was meant by /projects
  const isServices = pathname === '/services';
  const isAbout = pathname === '/about-us'; // map to our route
  const isContact = pathname === '/contact';

  const isExams = pathname === '/exams';
  const isMethod = pathname === '/method';
  const isMentors = pathname === '/mentors';
  const isBlog = pathname === '/blog';

  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(
      document.documentElement.classList.contains('dark') ||
      localStorage.getItem('theme') === 'dark'
    );
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark, mounted]);

  const toggleTheme = () => setIsDark(!isDark);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5 dark:bg-black/80 dark:border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 lg:h-24 flex items-center justify-between relative">
        {/* Left: Logo */}
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/" className="flex items-center">
            {/* Using text fallback initially in case logo.png doesn't exist yet */}
            <span className="text-xl font-bold tracking-tighter dark:text-white">Knowledge Duniya<span className="text-blue-500">.</span></span>
            {/* <img src="/logo.png" alt="Logo" className="h-64 w-auto object-contain" /> */}
          </Link>
        </div>

        {/* Center: Navigation (Desktop) */}
        <div className="hidden xl:flex absolute left-1/2 -translate-x-1/2 items-center gap-6">
          <Link href="/" className={`text-xs font-bold uppercase tracking-widest transition-colors ${pathname === '/' ? 'text-black dark:text-white' : 'text-black/40 hover:text-black dark:text-white/40 dark:hover:text-white'}`}>Home</Link>
          <Link href="/about-us" className={`text-xs font-bold uppercase tracking-widest transition-colors ${isAbout ? 'text-black dark:text-white' : 'text-black/40 hover:text-black dark:text-white/40 dark:hover:text-white'}`}>About</Link>
          <Link href="/courses" className={`text-xs font-bold uppercase tracking-widest transition-colors ${isProjects ? 'text-black dark:text-white' : 'text-black/40 hover:text-black dark:text-white/40 dark:hover:text-white'}`}>Courses</Link>
          <Link href="/exams" className={`text-xs font-bold uppercase tracking-widest transition-colors ${isExams ? 'text-black dark:text-white' : 'text-black/40 hover:text-black dark:text-white/40 dark:hover:text-white'}`}>Exams</Link>
          <Link href="/method" className={`text-xs font-bold uppercase tracking-widest transition-colors ${isMethod ? 'text-black dark:text-white' : 'text-black/40 hover:text-black dark:text-white/40 dark:hover:text-white'}`}>Method</Link>
          <Link href="/mentors" className={`text-xs font-bold uppercase tracking-widest transition-colors ${isMentors ? 'text-black dark:text-white' : 'text-black/40 hover:text-black dark:text-white/40 dark:hover:text-white'}`}>Mentors</Link>
          <Link href="/blog" className={`text-xs font-bold uppercase tracking-widest transition-colors ${isBlog ? 'text-black dark:text-white' : 'text-black/40 hover:text-black dark:text-white/40 dark:hover:text-white'}`}>Blog</Link>
          <Link href="/contact" className={`text-xs font-bold uppercase tracking-widest transition-colors ${isContact ? 'text-black dark:text-white' : 'text-black/40 hover:text-black dark:text-white/40 dark:hover:text-white'}`}>Contact</Link>
        </div>

        {/* Right: Theme Toggle & Book Demo */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div
            onClick={toggleTheme}
            className={`w-12 h-6 bg-black/10 dark:bg-white/10 rounded-full p-1 flex items-center border border-black/10 dark:border-white/10 cursor-pointer transition-all ${!mounted ? 'justify-start' : isDark ? 'justify-end' : 'justify-start'} shrink-0`}
          >
            <div className="w-4 h-4 bg-black dark:bg-white rounded-full flex items-center justify-center shadow-sm text-white dark:text-black">
              {mounted && (isDark ? <Moon size={10} /> : <Sun size={10} />)}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="xl:hidden p-2 -mr-2 text-black dark:text-white"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 right-0 bg-white dark:bg-black border-b border-black/5 dark:border-white/5 shadow-xl py-4 px-6 flex flex-col gap-4 max-h-[80vh] overflow-y-auto">
          <Link href="/" onClick={toggleMobileMenu} className={`text-sm font-bold uppercase tracking-widest transition-colors ${pathname === '/' ? 'text-black dark:text-white' : 'text-black/40 dark:text-white/40'}`}>Home</Link>
          <Link href="/about-us" onClick={toggleMobileMenu} className={`text-sm font-bold uppercase tracking-widest transition-colors ${isAbout ? 'text-black dark:text-white' : 'text-black/40 dark:text-white/40'}`}>About</Link>
          <Link href="/courses" onClick={toggleMobileMenu} className={`text-sm font-bold uppercase tracking-widest transition-colors ${isProjects ? 'text-black dark:text-white' : 'text-black/40 dark:text-white/40'}`}>Courses</Link>
          <Link href="/exams" onClick={toggleMobileMenu} className={`text-sm font-bold uppercase tracking-widest transition-colors ${isExams ? 'text-black dark:text-white' : 'text-black/40 dark:text-white/40'}`}>Exams</Link>
          <Link href="/method" onClick={toggleMobileMenu} className={`text-sm font-bold uppercase tracking-widest transition-colors ${isMethod ? 'text-black dark:text-white' : 'text-black/40 dark:text-white/40'}`}>Method</Link>
          <Link href="/mentors" onClick={toggleMobileMenu} className={`text-sm font-bold uppercase tracking-widest transition-colors ${isMentors ? 'text-black dark:text-white' : 'text-black/40 dark:text-white/40'}`}>Mentors</Link>
          <Link href="/blog" onClick={toggleMobileMenu} className={`text-sm font-bold uppercase tracking-widest transition-colors ${isBlog ? 'text-black dark:text-white' : 'text-black/40 dark:text-white/40'}`}>Blog</Link>
          <Link href="/contact" onClick={toggleMobileMenu} className={`text-sm font-bold uppercase tracking-widest transition-colors ${isContact ? 'text-black dark:text-white' : 'text-black/40 dark:text-white/40'}`}>Contact</Link>

          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-black/5 dark:border-white/5">
            {[
              { icon: <Globe size={14} />, color: 'bg-pink-100 text-pink-500' },
              { icon: <Mail size={14} />, color: 'bg-black/5 text-black' },
              { icon: <MessageCircle size={14} />, color: 'bg-orange-100 text-orange-500' },
              { icon: <Video size={14} />, color: 'bg-blue-100 text-blue-600' },
              { icon: <Briefcase size={14} />, color: 'bg-blue-50 text-blue-500' }
            ].map((s, i) => (
              <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center ${s.color}`}>
                {s.icon}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
