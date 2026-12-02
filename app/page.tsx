"use client";

import { Navbar } from "@/src/components/Navbar/Navbar";

import BracketContent from "@/src/components/BracketContent/BracketContent";
import ContentBox from "@/src/components/ContentBox/ContentBox";
import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import cn from "classnames";
import Carousel from "@/src/components/Carousel.tsx/Carousel.tsx";
import Link from "next/link";

export default function Home() {
  const toolListMock = [
    {
      title: "Scroll",
      decs: "Move, morph and much more with our SVG plugins",
      image: "",
      color: "#ff8709",
    },
    {
      title: "SVG",
      decs: "Turn scrolling into silky-smooth storytelling.",
      image: "",
      color: "#9d95ff",
    },
    {
      title: "UI interactions",
      decs: "Create polished, engaging and accessible interactions.",
      image: "",
      color: "#00bae2",
    },
  ];

  const menuColumns = [
    {
      title: "GSAP",
      color: "text-[#0ae448]", // Bright Green
      links: [
        { name: "Core", href: "/docs/v3/GSAP" },
        { name: "Docs", href: "/docs/v3" },
        { name: "All Plugins", href: "/docs/v3/Plugins" },
      ],
    },
    {
      title: "Scroll",
      color: "text-[#ff87c3]", // Pink
      links: [
        { name: "ScrollTrigger", href: "/docs/v3/Plugins/ScrollTrigger" },
        { name: "ScrollSmoother", href: "/docs/v3/Plugins/ScrollSmoother" },
        { name: "ScrollTo", href: "/docs/v3/Plugins/ScrollToPlugin" },
      ],
    },
    {
      title: "SVG",
      color: "text-[#ff8709]", // Orange
      links: [
        { name: "DrawSVG", href: "/docs/v3/Plugins/DrawSVGPlugin" },
        { name: "MorphSVG", href: "/docs/v3/Plugins/MorphSVGPlugin" },
        { name: "MotionPath", href: "/docs/v3/Plugins/MotionPathPlugin" },
        { name: "MotionPathHelper", href: "/docs/v3/Plugins/MotionPathHelper" },
      ],
    },
    {
      title: "UI",
      color: "text-[#00bae2]", // Cyan / Blue
      links: [
        { name: "Flip", href: "/docs/v3/Plugins/Flip" },
        { name: "Draggable", href: "/docs/v3/Plugins/Draggable" },
        { name: "Inertia", href: "/docs/v3/Plugins/InertiaPlugin" },
        { name: "Observer", href: "/docs/v3/Plugins/Observer" },
      ],
    },
    {
      title: "Text",
      color: "text-[#9d95ff]", // Purple / Lavender
      links: [
        { name: "SplitText", href: "/docs/v3/Plugins/SplitText" },
        { name: "ScrambleText", href: "/docs/v3/Plugins/ScrambleTextPlugin" },
        { name: "Text Replace", href: "/docs/v3/Plugins/TextPlugin" },
      ],
    },
    {
      title: "Other",
      color: "text-[#abff84]", // Light Lime Green
      links: [
        { name: "Physics2D", href: "/docs/v3/Plugins/Physics2DPlugin" },
        { name: "PhysicsProps", href: "/docs/v3/Plugins/PhysicsPropsPlugin" },
        { name: "GSDevTools", href: "/docs/v3/Plugins/GSDevTools" },
      ],
    },
  ];

  const containerRef = useRef<HTMLDivElement>(null);
  const text = `Thank you for visiting my website! I am a passionate web developer with a strong interest in creating dynamic and interactive web applications. My goal is to leverage the power of modern web technologies to deliver seamless user experiences`;

  const { contextSafe } = useGSAP({ scope: containerRef });

  const handleMouseEnter = contextSafe(() => {
    gsap.to(".letter", {
      color: "#ec4899",
      y: -4,
      stagger: 0.03,
      duration: 0.25,
      ease: "power2.out",
    });
  });

  const handleMouseLeave = contextSafe(() => {
    gsap.to(".letter", {
      color: "#e4e4e7",
      y: 0,
      stagger: 0.03,
      duration: 0.25,
      ease: "power2.out",
    });
  });

  return (
    <main className=" bg-black text-yellow-3 ">
      <div className="justify-center items-center text-center w-full font-nunito bg-green-6 text-[16px] text-black p-3 sticky top-0 z-50">
        GSAP is now free for everyone, thanks to Web {`flow's`} support!
      </div>
      <Navbar />
      <div className="px-24">
        <ContentBox>
          <div className="font-bold text-yellow-3  text-wrap">
            <p className="text-[13rem]">Thanawath</p>
            <p className="text-[8rem] text-right">Petavibonsatean</p>
          </div>

          <BracketContent
            title="GSAP – A wildly robust JavaScript animation library built for professionals"
            bracketSize={200}
            textClassName="text-4xl text-wrap"
            className="text-wrap w-125 mt-15"
          />
        </ContentBox>

        <hr className=" text-black-4" />

        <ContentBox className="py-30">
          <BracketContent
            title="IVY ?"
            bracketSize={45}
            textClassName="text-3xl text-wrap font-bold"
            className="text-wrap w-125 mt-15"
          />

          <div className="text-7xl w-full mt-10 text-wrap">
            <div
              ref={containerRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="cursor-pointer"
            >
              {text.split("").map((char, index) => (
                <span key={index} className="letter inline-block ">
                  {char === " " ? "\u00A0" : char}
                </span>
              ))}
            </div>

            <div className="flex justify-end w-full">
              <BracketContent
                title="This website make for fun!"
                bracketSize={45}
                textClassName="text-3xl text-wrap"
                className="text-wrap w-125 mt-15"
              />
            </div>
          </div>
        </ContentBox>

        <hr className=" text-black-4" />

        <div className="h-screen py-30 flex">
          <div className="flex flex-col flex-1 text-center w-125 justify-between">
            <div className="relative ml-15">
              <div className="relative z-10 w-86 rounded-lg bg-pink px-6 py-3 text-[32px] font-medium tracking-[-0.5px] text-[#141414] shadow-[12px_12px_0px_rgba(0,0,0,0.40)]">
                Animate Anything
              </div>

              <div className="absolute left-12.5 top-13.75 z-0 w-120 rounded-lg bg-yellow-4 px-6 py-3 text-[32px] font-medium tracking-[-0.5px] text-[#141414]">
                {`That's`} right, Anything
              </div>
            </div>

            <p className="text-white text-3xl px-20 text-wrap w-175">
              Whether {`you're `}animating UI, SVG or creating immersive WebGL
              experiences, GSAP has your back.
            </p>
          </div>

          <div className="flex-1 flex bottom-0">
            <Image
              src={"/IMG_9554.JPG"}
              alt="my"
              width={2400}
              height={1500}
              className="w-full h-full"
              loading="lazy"
            />
          </div>
        </div>

        <div>
          <BracketContent
            title="Tool"
            className="flex-1 text-xl mb-16"
            bracketSize={45}
          />

          <div>
            {toolListMock.map((item, key) => (
              <div
                key={key}
                className="flex gap-38 border-b border-black-7 p-10 "
              >
                <div className="w-80 h-80 border border-white">texts</div>

                <div>
                  <p
                    className={cn("text-4xl font-bold", item.color)}
                    style={{ color: item.color }}
                  >
                    {item.title}
                  </p>

                  <div className="mt-30">
                    <p className="text-3xl">{item.decs}</p>
                    <button
                      className=" mt-10 border-white rounded-full border p-4"
                      about={item.title}
                    >
                      Explore {item.title}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full p-20 ">
            <p className="text-6xl">Show case</p>
            <Carousel autoPlay interval={4000} className="shadow-2xl">
              <div className="aspect-video bg-linear-to-br from-indigo-600 to-purple-700 flex flex-col justify-end p-20">
                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-200 mb-1">
                  01 / Architecture
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold">
                  Server-Component Friendly
                </h2>
                <p className="text-sm sm:text-base text-indigo-100 mt-1">
                  Pass any server-rendered markup or Next.js Image components as
                  children.
                </p>
              </div>

              <div className="aspect-video bg-linear-to-br from-emerald-600 to-teal-800 flex flex-col justify-end p-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200 mb-1">
                  02 / Mobile Ready
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold">
                  Touch Swipe & Autoplay
                </h2>
                <p className="text-sm sm:text-base text-emerald-100 mt-1">
                  Supports horizontal touch gestures on mobile and pauses
                  automatically on hover.
                </p>
              </div>

              <div className="aspect-video bg-linear-to-br from-amber-500 to-rose-600 flex flex-col justify-end p-8">
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-100 mb-1">
                  03 / Zero Dependencies
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold">
                  Lightweight Bundle
                </h2>
                <p className="text-sm sm:text-base text-amber-50 mt-1">
                  Built purely with React hooks and Tailwind utility classes.
                </p>
              </div>
            </Carousel>
            <div className="flex justify-end text-end">
              <button
                type="button"
                className="group relative inline-flex items-center gap-3 px-6 py-4 mt-6 rounded-full border border-white/80 text-white font-medium overflow-hidden transition-all duration-300 ease-out hover:border-white hover:bg-white hover:text-slate-950 hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(255,255,255,0.35)] active:translate-y-0 active:scale-[0.98]"
              >
                <span className="relative z-10">Explore All Showcases</span>
                <span className="relative z-10 inline-block transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
        <footer className=" text-white py-12 w-full  font-sans">
          <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
            {menuColumns.map((col) => (
              <div key={col.title} className="flex flex-col space-y-3">
                <h3
                  className={`text-xl font-semibold tracking-wide ${col.color}`}
                >
                  {col.title}
                </h3>
                <ul className="flex flex-col space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-base md:text-lg font-medium text-[#fffce1] hover:opacity-75 transition-opacity"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </footer>
      </div>
    </main>
  );
}
