"use client";

import { Navbar } from "@/src/components/Navbar/Navbar";

import BracketContent from "@/src/components/BracketContent/BracketContent";
import ContentBox from "@/src/components/ContentBox/ContentBox";
import Image from "next/image";

export default function Home() {
  return (
    <main className=" bg-black text-yellow-3 ">
      <div className="justify-center items-center text-center w-full font-nunito bg-green-6 text-[16px] text-black p-3 sticky top-0 z-50">
        GSAP is now free for everyone, thanks to Web {`flow's`} support!
      </div>
      <Navbar />
      <div className="px-24">
        {/* Section 1 */}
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

        {/* Section 1 */}
        <ContentBox className="py-30">
          <BracketContent
            title="IVY ?"
            bracketSize={45}
            textClassName="text-3xl text-wrap font-bold"
            className="text-wrap w-125 mt-15"
          />

          <div className="text-7xl text-wrap w-full mt-10 ">
            <p>
              Thank you for visiting my website! I am a passionate web developer
              with a strong interest in creating dynamic and interactive web
              applications. My goal is to leverage the power of modern web
              technologies to deliver seamless user experiences:
            </p>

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
      </div>
    </main>
  );
}
