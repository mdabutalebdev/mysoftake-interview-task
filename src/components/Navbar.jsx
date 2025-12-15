"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoMdMenu, IoMdClose } from "react-icons/io";
import { useState } from "react";

const Navbar = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isHomePage = pathname === "/";

  const navStyle = isHomePage
    ? "bg-transparent text-white"
    : "bg-gray-900 text-white shadow-md";

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-colors duration-500 ${navStyle}`}
    >
      <div className="container mx-auto flex items-center justify-between py-5 px-6 md:px-20">
        {/* Mobile Menu Icon */}
        <div className="text-white md:hidden" onClick={() => setOpen(true)}>
          <IoMdMenu className="text-2xl cursor-pointer" />
        </div>

        {/* Desktop Menu Icon (unchanged) */}
        <div className="hidden md:block text-white">
          <Link href="/">
            <IoMdMenu className="text-2xl" />
          </Link>
        </div>

        {/* Desktop Nav Links (unchanged) */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/features">Features</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/team">Team</Link>
        </div>
      </div>

      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/40 transition-opacity duration-300 md:hidden ${
          open ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Mobile & Tablet Slide Menu */}
      <div
        className={`fixed top-0 left-0 h-screen w-64 bg-white text-black px-6 py-6
        transform transition-transform duration-300 ease-in-out md:hidden
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Close Icon */}
        <div className="mb-8" onClick={() => setOpen(false)}>
          <IoMdClose className="text-2xl cursor-pointer" />
        </div>

        <div className="flex flex-col gap-4">
          <Link href="/" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/about" onClick={() => setOpen(false)}>About</Link>
          <Link href="/features" onClick={() => setOpen(false)}>Features</Link>
          <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
          <Link href="/gallery" onClick={() => setOpen(false)}>Gallery</Link>
          <Link href="/team" onClick={() => setOpen(false)}>Team</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
