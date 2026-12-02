"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { PopoverInterface } from "./interface";

export default function Popover({ label = "Tools" }: PopoverInterface) {
  const [isOpen, setIsOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 150);
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const leftLinks = [
    { name: "Core", href: "#" },
    { name: "Scroll", href: "#" },
    { name: "SVG", href: "#" },
    { name: "UI", href: "#" },
    { name: "Text", href: "#" },
  ];

  const rightLinks = [
    { name: "Installation", href: "#" },
    { name: "GSAP & React", href: "#" },
    { name: "Video Lessons", href: "#" },
  ];

  return (
    <div
      className="relative inline-block font-sans"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className={`px-3 py-2 text-sm font-medium transition-colors duration-200 ${
          isOpen ? "text-white" : "text-neutral-400 hover:text-white"
        }`}
      >
        {label}
      </button>

      <div
        className={`absolute left-0 top-full z-50 pt-3 transition-all duration-200 ease-out ${
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-1 opacity-0"
        }`}
      >
        <svg
          width="48"
          height="13"
          viewBox="0 0 48 13"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute left-6 top-[1px] z-20"
        >
          <path
            d="M0 13C6 13 9 12 13 7L19 1.8C21.8 -0.6 26.2 -0.6 29 1.8L35 7C39 12 42 13 48 13H0Z"
            fill="#0e100f"
          />
          <path
            d="M0 12.25C6 12.25 9 11.25 13 6.25L19 1.5C21.8 -0.6 26.2 -0.6 29 1.5L35 6.25C39 11.25 42 12.25 48 12.25"
            stroke="#f5f5f0"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>

        <div className="relative flex w-[600px] overflow-hidden rounded-xl border-[1.5px] border-[#f5f5f0] bg-[#0e100f] text-white shadow-2xl">
          <div className="w-[28%] border-r border-neutral-800 px-7 py-6">
            <ul className="space-y-2.5">
              {leftLinks.map((item, id) => (
                <li key={id}>
                  <Link
                    href={item.href}
                    className="block text-[15px] text-neutral-400 transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex w-[72%] flex-col">
            <div className="border-b border-neutral-800 px-8 py-6">
              <ul className="space-y-2.5">
                {rightLinks.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="block text-[15px] text-neutral-400 transition-colors hover:text-white"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative flex min-h-[135px] items-center overflow-hidden px-8 py-6">
              <p className="relative z-10 max-w-[240px] text-[15px] font-semibold leading-snug text-[#f5f5f0]">
                Professional-grade JavaScript animation for the modern web
              </p>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
              >
                <div className="absolute right-[118px] top-[34px] h-6 w-6 rotate-45 rounded-[3px] bg-gradient-to-br from-[#ff8709] to-[#f7bdf8]" />

                <svg
                  className="absolute right-[24px] top-[14px] h-7 w-7"
                  viewBox="0 0 28 28"
                  fill="none"
                >
                  <defs>
                    <linearGradient
                      id="hourglassGrad"
                      x1="0"
                      y1="0"
                      x2="28"
                      y2="28"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#f7bdf8" />
                      <stop offset="50%" stopColor="#a78bfa" />
                      <stop offset="100%" stopColor="#38bdf8" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M4 2H24L14 14L24 26H4L14 14L4 2Z"
                    fill="url(#hourglassGrad)"
                  />
                </svg>

                <div className="absolute -bottom-11 right-5 h-28 w-28 rounded-full bg-gradient-to-tr from-[#0ae448] via-[#2ce68a] to-[#00bae2] shadow-lg" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
