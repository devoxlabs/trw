import React from 'react';
import Image from 'next/image';
import { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Michael R.',
    role: 'Copywriting',
    quote: "I quit my job 3 months after joining. The professors are actually in the field doing it.",
    profit: '$8,400',
    image: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    id: '2',
    name: 'Sarah K.',
    role: 'E-commerce',
    quote: "TRW changed my mindset completely. It's not just about money, it's about network.",
    profit: '$12,000',
    image: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    id: '3',
    name: 'James D.',
    role: 'Crypto',
    quote: "The calls in the crypto campus are insane. Paid for my yearly membership in one trade.",
    profit: '$25,000',
    image: 'https://randomuser.me/api/portraits/men/85.jpg'
  },
  {
    id: '4',
    name: 'Elena V.',
    role: 'Freelancing',
    quote: "I was lost before joining. Now I have a clear path and a band of brothers supporting me.",
    profit: '$5,000',
    image: 'https://randomuser.me/api/portraits/women/65.jpg'
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="pt-0 pb-24 bg-[#050e15]">
      <div className="container mx-auto px-4 max-w-[80%] 2xl:max-w-[1400px]">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="font-inter text-[20px] font-normal tracking-[0.2em] text-neutral-400 uppercase mb-4">
            THE REAL WORLD WINS
          </span>
          <h2 className="font-inter text-[50px] text-white font-normal uppercase tracking-wide leading-none">
            OUR STUDENTS ARE WINNING
          </h2>
        </div>

        {/* Masonry Layout */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Column 1 */}
          <div className="flex flex-col gap-4 flex-1">
            {['t1.webp', 't4.webp', 't7.webp', 't10.webp', 't13.webp'].map((img, i) => (
              <div key={i} className="relative w-full rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-colors duration-300">
                <Image
                  src={`/assets/testimonial-img/${img}`}
                  alt="Testimonial"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-4 flex-1">
            {['t2.webp', 't5.webp', 't8.webp', 't11.webp', 't14.avif', 't16.webp'].map((img, i) => (
              <div key={i} className="relative w-full rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-colors duration-300">
                <Image
                  src={`/assets/testimonial-img/${img}`}
                  alt="Testimonial"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-4 flex-1">
            {['t3.webp', 't6.webp', 't9.avif', 't12.webp', 't15.webp', 't17.webp'].map((img, i) => (
              <div key={i} className="relative w-full rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-colors duration-300">
                <Image
                  src={`/assets/testimonial-img/${img}`}
                  alt="Testimonial"
                  width={500}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="flex flex-col items-center gap-6 mt-20">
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
      </div>
    </section>
  );
};