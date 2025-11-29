import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050e15] py-20 text-white font-general">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Logo */}
        <div className="flex justify-center mb-20">
          <div className="relative w-40 h-40">
            <Image
              src="/assets/logo/logo.webp"
              alt="The Real World Logo"
              fill
              className="object-contain"
            />
          </div>
        </div>

        {/* Main Links Section */}
        <div className="flex flex-col md:flex-row justify-center gap-16 md:gap-32 mb-24">
          {/* Courses Column */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-[22px] font-bold mb-8 text-center md:text-left w-full">Courses</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-4 text-center md:text-left">
              <div className="flex flex-col gap-4">
                <Link href="#" className="text-[#9ca5ac] hover:text-white transition-colors text-[18px]">Copywriting</Link>
                <Link href="#" className="text-[#9ca5ac] hover:text-white transition-colors text-[18px]">Freelancing</Link>
                <Link href="#" className="text-[#9ca5ac] hover:text-white transition-colors text-[18px]">E-commerce</Link>
              </div>
              <div className="flex flex-col gap-4">
                <Link href="#" className="text-[#9ca5ac] hover:text-white transition-colors text-[18px]">Stocks</Link>
                <Link href="#" className="text-[#9ca5ac] hover:text-white transition-colors text-[18px]">Business & Finance</Link>
                <Link href="#" className="text-[#9ca5ac] hover:text-white transition-colors text-[18px]">Content Creation & AI</Link>
              </div>
            </div>
          </div>

          {/* The Real World Column */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-[22px] font-bold mb-8">The Real World</h3>
            <div className="flex flex-col gap-4 text-center md:text-left">
              <Link href="#" className="text-[#9ca5ac] hover:text-white transition-colors text-[18px]">Newsletter</Link>
              <Link href="#" className="text-[#9ca5ac] hover:text-white transition-colors text-[18px]">Contact Us</Link>
              <Link href="#" className="text-[#9ca5ac] hover:text-white transition-colors text-[18px]">About Andrew Tate</Link>
              <Link href="#" className="text-[#9ca5ac] hover:text-white transition-colors text-[18px]">About Tristan Tate</Link>
            </div>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="flex flex-col items-center gap-4 mb-12">
          <Link href="#" className="text-white hover:text-[#ffcf23] transition-colors text-[18px]">Log In</Link>
          <Link href="#" className="text-white hover:text-[#ffcf23] transition-colors text-[18px]">Terms & Conditions</Link>
          <Link href="#" className="text-white hover:text-[#ffcf23] transition-colors text-[18px]">Privacy Policy</Link>
          <Link href="#" className="text-white hover:text-[#ffcf23] transition-colors text-[18px]">Contact Us</Link>
        </div>

        {/* Support Email */}
        <div className="text-center mb-12">
          <p className="text-[#9ca5ac] text-[18px] font-bold">
            Support: <a href="mailto:support@therealworld.net" className="text-white hover:text-[#ffcf23] transition-colors">support@therealworld.net</a>
          </p>
        </div>

        {/* Telegram Icon */}
        <div className="flex justify-center mb-16">
          <a href="#" className="text-white hover:text-[#ffcf23] transition-colors">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.665 3.717L2.965 10.542C1.756 11.028 1.762 11.702 2.743 12.003L7.288 13.422L17.807 6.784C18.304 6.482 18.759 6.647 18.386 6.979L9.873 14.653H9.871L9.873 14.654L9.56 19.166C10.017 19.166 10.218 18.956 10.474 18.709L12.65 16.594L17.177 19.936C18.012 20.396 18.612 20.159 18.821 19.163L21.792 5.174C22.096 3.956 21.326 3.404 20.665 3.717Z" />
            </svg>
          </a>
        </div>

        {/* Disclaimer */}
        <div className="text-center text-[#5a636a] text-[18px] font-inter max-w-4xl mx-auto leading-relaxed flex flex-col gap-6">
          <p>
            Everything taught within The Real World is for education purposes only. It is up to each student to implement and do the work.
          </p>
          <p>
            The Real World team doesn't guarantee any profits or financial success.
          </p>
        </div>
      </div>
    </footer>
  );
};