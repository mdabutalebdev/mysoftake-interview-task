// components/HeroSection.jsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const heroes = [
  {
    name: "Iron Man",
    quote:
      "I can call in a favour and send people who aren't from this planet.",
    quote2:
      "We are here to fight for truth, and justice! We find the solution at our own way",
    img: "/images/1.png",
  },
  {
    name: "Spider-Man",
    quote: "Always remember, with great power comes great responsibility.",
    quote2:
      "We are here to fight for truth, and justice! We find the solution at our own way",
    img: "/images/2.png",
  },
  {
    name: "Captain America",
    quote: "I punched out Adolf Hitler 200 times.",
    quote2:
      "We are here to fight for truth, and justice! We find the solution at our own way",
    img: "/images/3.png",
  },
  {
    name: "Hulk",
    quote: "Give me a scotch. Im starving.",
    quote2:
      "We are here to fight for truth, and justice! We find the solution at our own way",
    img: "/images/4.png",
  },
  {
    name: "Thor",
    quote: "You wanna get nuts? Come on! Lets get nuts!",
    quote2:
      "We are here to fight for truth, and justice! We find the solution at our own way",
    img: "/images/5.png",
  },
  {
    name: "Black Panther",
    quote: "Hulk is not sorry, Hulk is Hulk. Im always angry.",
    quote2:
      "We are here to fight for truth, and justice! We find the solution at our own way",
    img: "/images/6.png",
  },
];

export default function SuperHeroSlider() {
  const [active, setActive] = useState(0);

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % heroes.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Get the 3 visible positions
  const getVisibleIndices = () => {
    const prev = (active - 1 + heroes.length) % heroes.length;
    const next = (active + 1) % heroes.length;
    return [prev, active, next];
  };

  const [prevIndex, activeIndex, nextIndex] = getVisibleIndices();

  return (
  <div className="relative flex flex-col items-center container mx-auto px-4 md:px-10 overflow-x-hidden pt-12 md:pt-16">
  <div className="flex flex-col lg:flex-row items-center justify-between w-full">
    {/* Left Content */}
    <div className="lg:w-2/5 w-full space-y-6 mb-12 lg:mb-0 text-center lg:text-left">
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
        Our Super Heroes
      </h1>
      <div className="space-y-4">
        <p className="text-gray-800 font-semibold text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed">
          {`"${heroes[active].quote}"`}
        </p>
        <p className="text-gray-800 font-semibold text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed">
          {`"${heroes[active].quote2}"`}
        </p>
      </div>
    </div>

    {/* Right Carousel */}
    <div className="lg:w-3/5 w-full relative flex justify-center lg:justify-end">
      <div className="relative w-full max-w-[550px] h-[350px] sm:h-[450px] md:h-[500px] lg:h-[550px] flex items-center justify-center  ">
        {/* Ellipse Background */}
        <div className="absolute -right-20 sm:-right-28 md:-right-32 lg:-right-40 w-full h-full flex items-center justify-center">
          <div className="relative w-full h-full max-w-[550px] max-h-[550px]">
            <Image
              src="/images/Ellipse 1.png"
              alt="ellipse shape"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Vertical Carousel - 3 visible images */}
        <div className="relative w-full h-full flex flex-col items-center justify-center">
          {/* Top Image (Previous) */}
          <div className="absolute -top-[10%] sm:-top-[12%] md:-top-[10%] -right-10 sm:-right-24 md:-right-10 transition-all duration-700 ease-in-out z-90">
            <div className="relative">
              <Image
                src={heroes[prevIndex].img}
                alt={heroes[prevIndex].name}
                width={100}
                height={100}
                className="object-contain opacity-80 h-28 sm:h-32 md:h-36 lg:h-40 "
              />
            </div>
          </div>

          {/* Middle Image (Active) */}
          <div className="absolute right-26 sm:right-5 md:right-55 top-0 md:top-16 transition-all duration-700 ease-in-out z-30 scale-105 sm:scale-110">
            <div className="relative">
              <Image
                src={heroes[activeIndex].img}
                alt={heroes[activeIndex].name}
                width={140}
                height={140}
                className="object-contain h-48 sm:h-56 md:h-60 lg:h-60"
              />
            </div>
          </div>

          {/* Bottom Image (Next) */}
          <div className="absolute -bottom-0 right-50 sm:-right-16 md:right-70 transition-all duration-700 ease-in-out z-20">
            <div className="relative">
              <Image
                src={heroes[nextIndex].img}
                alt={heroes[nextIndex].name}
                width={100}
                height={100}
                className="object-contain opacity-80 h-28 sm:h-32 md:h-36 lg:h-40"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

  );
}
