"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { GoArrowRight } from "react-icons/go";
import { GoChevronDown } from "react-icons/go";
import { IoIosMenu } from "react-icons/io";

export default function SuperHeroNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: "HOME", path: "/" },
    { name: "ABOUT US", path: "/about" },
    { name: "SERVICES", path: "/services" },
    { name: "PROJECTS", path: "/projects" },
    { name: "BLOG", path: "/blog" },
    { name: "PAGE", path: "/page" },
    { name: "CONTACT", path: "/contact" },
  ];

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest(".navbar-content")) {
        setIsOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      {/* Navbar Container */}
      <nav className="py-5 ">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between">
            {/* Logo/Brand */}
            <Image
              src="/images/super_logo.png"
              alt="logo"
              width={200}
              height={80}
            />

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-5">
              {navItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.path}
                  className="relative flex items-center  px-4 py-2 text-[#034833] font-medium  transition-colors duration-200 group"
                >
                  {item.name}
                  <GoChevronDown />
                </Link>
              ))}

              {/* CTA Button */}
              <button className="bg-[#83CD20] text-white px-5 py-2 rounded-full flex items-center gap-2">
                Get An Appointment of Our Hero
                <GoArrowRight />
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden flex flex-col items-center justify-center w-10 h-10 space-y-1.5 focus:outline-none"
              aria-label="Toggle menu"
            >
              <IoIosMenu className="text-4xl text-[#034833] " />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}

        <div
          className={`navbar-content lg:hidden fixed top-0 right-0 h-[100dvh] w-[85%] max-w-[320px] bg-white shadow-2xl transform transition-transform duration-500 ease-in-out z-40 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-300">
              <Image
                src="/images/super_logo.png"
                alt="logo"
                width={140}
                height={50}
                className="w-40 h-auto"
              />

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-md hover:bg-gray-100"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-7 w-7  text-[#034833] "
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            {/* Menu Items (Scrollable Area) */}
            <nav className="flex-1 overflow-y-auto px-4 py-4">
              <ul className="space-y-2">
                {navItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.path}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-between px-4 py-3 text-[#034833] font-medium rounded-lg hover:bg-gray-100 transition"
                    >
                      {item.name}
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Sticky Footer Button */}
            <div className="px-6 py-4 border-t border-gray-300 sticky bottom-0 bg-white">
              <button className="w-full bg-[#83CD20] text-white py-3 rounded-full flex items-center justify-center gap-2">
                Get An Appointment
                <GoArrowRight />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </nav>

   
    </>
  );
}
