"use client";

import React, { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Education", id: "education" },
  { label: "Projects", id: "project" },
  { label: "Experience", id: "experience" },
];

const AnimatedNavLink = ({ id, children }: { id: string; children: React.ReactNode }) => {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <a
      href={"#" + id}
      onClick={handleClick}
      className="group relative inline-block overflow-hidden h-5 flex items-center text-sm font-medium"
    >
      <div className="flex flex-col transition-transform duration-300 ease-out transform group-hover:-translate-y-1/2">
        <span className="text-white/90">{children}</span>
        <span className="text-[#A45716] font-semibold">{children}</span>
      </div>
    </a>
  );
};

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  // Close on outside click or Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center select-none backdrop-blur-md bg-neutral-900/80 border border-white/15 transition-all duration-300 shadow-xl ${
        isOpen ? "rounded-2xl" : "rounded-full"
      } w-[calc(100%-3rem)] sm:w-auto px-5 py-2.5`}
    >
      <div className="flex items-center justify-between sm:justify-center w-full gap-x-6">
        {/* NORMAL NAVBAR FOR PC / DESKTOP (Hidden on mobile) */}
        <nav className="hidden sm:flex items-center space-x-6 text-sm">
          {NAV_LINKS.map((link) => (
            <AnimatedNavLink key={link.id} id={link.id}>
              {link.label}
            </AnimatedNavLink>
          ))}
        </nav>

        {/* MOBILE RESPONSIVE ONLY: Brand label on left of burger */}
        <span className="sm:hidden text-xs font-mono font-bold tracking-widest uppercase text-white/70">
          Menu
        </span>

        {/* MOBILE RESPONSIVE ONLY: Burger button */}
        <button
          type="button"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close Menu" : "Open Menu"}
          aria-expanded={isOpen}
          className="sm:hidden flex items-center justify-center size-8 rounded-full text-white/90 hover:text-white hover:bg-white/10 transition-colors focus:outline-none"
        >
          {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* MOBILE RESPONSIVE ONLY: Collapsible dropdown menu */}
      <div
        className={`sm:hidden flex flex-col items-center w-full transition-all ease-in-out duration-300 overflow-hidden ${
          isOpen ? "max-h-[300px] opacity-100 pt-3 pb-1" : "max-h-0 opacity-0 pt-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center space-y-3 text-base w-full">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={"#" + link.id}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.id);
              }}
              className="text-white/80 hover:text-white transition-colors w-full text-center py-1 font-medium"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
