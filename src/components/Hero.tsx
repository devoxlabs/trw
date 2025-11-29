import React from 'react';
import Image from 'next/image';
import { VideoPlayer } from './VideoPlayer';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-start pt-52 pb-20 bg-[#030507] overflow-hidden">
      {/* Background Image Layer */}
      <div className="absolute top-0 left-0 right-0 h-[1000px] z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#030507]/80 via-transparent to-[#030507] z-10"></div>
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/assets/bg-images/hero-bg.avif')" }}
        ></div>
      </div>

      <div className="relative z-20 container mx-auto px-4 flex flex-col items-center text-center">
        <h1 className="font-sans text-3xl md:text-5xl lg:text-6xl text-white mb-4 tracking-tight uppercase font-medium">
          Money Making is <span className="font-black">A Skill</span>
        </h1>

        <p className="font-sans text-2xl md:text-4xl text-white mb-12 tracking-tight font-light">
          We will teach you how to <span className="font-bold">master it</span>
        </p>

        {/* Video Container */}
        <div className="w-full max-w-4xl aspect-video relative z-30 mb-12 rounded-xl shadow-[0_0_40px_rgba(255,255,255,0.1)]">
          <VideoPlayer
            src="/assets/video-assets/hero-video.mp4"
            poster="/assets/bg-images/hero-bg.avif"
            title="TRW (OFFICIAL TRAILER)"
          />
        </div>

        {/* CTA Section */}
        <div className="flex flex-col items-center gap-6 z-30 mb-20">
          <button className="bg-gradient-to-r from-[#ffa92e] to-[#e0a917] text-black font-sans font-black text-xl md:text-2xl px-12 py-4 rounded-lg hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(255,169,46,0.3)] uppercase tracking-wide">
            Join The Real World
          </button>

          <div className="flex items-center gap-4">
            <div className="relative w-28 h-10">
              <Image src="/assets/img-assets/students.webp" alt="Students" fill className="object-contain" />
            </div>
            <p className="text-neutral-300 text-base md:text-lg font-medium tracking-wide font-general">
              Join <span className="text-white font-bold">113,000+</span> like-minded students
            </p>
          </div>
        </div>

        {/* Logos Transition */}
        <div className="flex items-center justify-center gap-8 md:gap-12 opacity-90 mt-8 w-full max-w-4xl">
          <div className="flex flex-col items-center gap-6 group cursor-default shrink-0">
            <div className="relative w-28 h-28 md:w-32 md:h-32 opacity-50 grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100">
              <Image src="/assets/img-assets/hu-logo.avif" alt="Hustlers University" fill className="object-contain" />
            </div>
            <p className="text-neutral-500 font-bold text-sm md:text-lg uppercase tracking-widest line-through decoration-neutral-500/50 whitespace-nowrap font-general">
              Hustlers University
            </p>
          </div>

          <div className="text-[#ffca00] text-4xl md:text-6xl font-light pb-8 shrink-0">
            &rarr;
          </div>

          <div className="flex flex-col items-center gap-6 shrink-0">
            <div className="relative w-32 h-32 md:w-40 md:h-40 drop-shadow-[0_0_15px_rgba(255,202,0,0.3)]">
              <Image src="/assets/img-assets/trw-logo.avif" alt="The Real World" fill className="object-contain" />
            </div>
            <p className="text-white font-bold text-base md:text-xl uppercase tracking-[0.2em] whitespace-nowrap font-general">
              The Real World
            </p>
          </div>
        </div>

        {/* Upgrade Text Section */}
        <div className="flex flex-col items-center text-center mt-12 max-w-5xl px-4 font-general">
          <p className="text-neutral-500 text-[20px] tracking-[0.4em] uppercase mb-6 font-medium">
            INTRODUCING
          </p>
          <h2 className="text-white text-[50px] font-light mb-8 tracking-tight leading-tight">
            A MASSIVE UPGRADE
          </h2>
          <p className="text-neutral-400 text-[24px] font-light mb-12">
            The modern education system is designed to make you poor.
          </p>

          <div className="flex flex-col gap-3 text-[24px] text-neutral-300 font-light leading-relaxed">
            <p>
              Imagine you could get access to <span className="text-white font-bold">multi-millionaire mentors</span> who will give you a
            </p>
            <p>
              step-by-step path to reach your goals as fast as possible...
            </p>
            <p className="mt-8">
              That's <span className="text-white font-bold">exactly</span> what you can find <span className="text-white font-bold">inside THE REAL WORLD.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};