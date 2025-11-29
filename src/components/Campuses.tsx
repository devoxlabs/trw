import React from 'react';
import Image from 'next/image';
import { Campus } from '@/types';
import { VideoPlayer } from './VideoPlayer';

const campuses: Campus[] = [
  {
    id: 'ecom',
    title: 'E-COMMERCE',
    description: 'Sell profitable products online. Industry experts will train you to find winning products, create the perfect store, and generate traffic on your sites.',
    icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z',
    earnings: '$10k - $50k / mo',
    video: '/assets/video-assets/e-commerce.mp4'
  },
  {
    id: 'copy',
    title: 'COPYWRITING',
    description: 'Master the art of selling with words. We\'ll give you an easy to follow guide on how to master the art of copywriting and secure a list of high-paying clients.',
    icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
    earnings: '$5k - $20k / mo',
    video: '/assets/video-assets/Copywriting.mp4'
  },
  {
    id: 'stocks',
    title: 'STOCKS',
    description: 'Multiply your capital through the stock market. We\'ll train you to use technical analysis to find situations where there\'s a higher upside than the downside.',
    icon: 'M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z',
    earnings: '$5k - $30k / mo',
    video: '/assets/video-assets/Stocks.mp4'
  },
  {
    id: 'business',
    title: 'BUSINESS & FINANCE',
    description: 'Master the fundamental skills of business. We\'ll teach you every skill the hyper successful entrepreneur of tomorrow needs to master.',
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    earnings: 'Unlimited',
    video: '/assets/video-assets/Business.mp4'
  },
  {
    id: 'crypto-investing',
    title: 'CRYPTO INVESTING',
    description: 'Profit from the world\'s highest-performing assets. We\'ll focus on attacking crypto markets from 3 angles: Long-term, medium-term, and short-term.',
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    earnings: '$20k - $100k+ / mo',
    image: '/assets/img-assets/crypto-investing.webp'
  },
  {
    id: 'crypto-trading',
    title: 'CRYPTO TRADING',
    description: 'Take advantage of the bull run and master the art of crypto trading in the Crypto Trading campus, where we empower you to navigate the markets with precision.',
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    earnings: '$20k - $100k+ / mo',
    image: '/assets/img-assets/crypto-trading.webp'
  },
  {
    id: 'content',
    title: 'CONTENT CREATION & AI',
    description: 'We live in a digital age. There are websites worth more than skyscrapers. Videos worth more than houses. We will teach you how to create valuable digital assets and how to sell them.',
    icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 00-2 2v8a2 2 0 002 2z',
    earnings: '$3k - $15k / mo',
    video: '/assets/video-assets/Content CreationAI.mp4'
  },
  {
    id: 'client-acquisition',
    title: 'CLIENT ACQUISITION & SOCIAL MEDIA',
    description: 'If you scroll for hours, but don\'t get paid for it - this is for you. Our students follow a step-by-step process to gain attention to generate 6 figures.',
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
    earnings: '$10k+ / mo',
    video: '/assets/video-assets/Freelancing.mp4'
  },
  {
    id: 'fitness',
    title: 'Fitness',
    description: 'The Real World approach to fitness focuses on sculpting a disciplined, resilient character, not just a strong physique.',
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
    earnings: 'Priceless',
    video: '/assets/video-assets/Fitness.mp4'
  }
];

export const Campuses: React.FC = () => {
  return (
    <section className="pt-16 pb-32 bg-[#050e15] relative overflow-hidden">
      {/* Background Image - Restricted to Text Section */}
      <div className="absolute top-0 left-0 right-0 h-[600px] z-0">
        <Image
          src="/assets/bg-images/campuses-bg.avif"
          alt="Background"
          fill
          className="object-cover object-top opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050e15]/20 to-[#050e15]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 flex flex-col items-center">
          <h3 className="text-neutral-400 font-general text-[20px] font-normal tracking-widest uppercase mb-4">
            THE LATEST INFORMATION
          </h3>
          <h2 className="font-general text-[50px] text-white font-bold uppercase tracking-tight mb-8 leading-tight">
            WHAT YOU'LL LEARN
          </h2>

          <div className="max-w-4xl text-center flex flex-col gap-2">
            <p className="font-general text-[24px] text-neutral-300 font-normal leading-relaxed">
              When a new technology revolutionizes an industry,
            </p>
            <p className="font-general text-[24px] text-neutral-300 font-normal leading-relaxed">
              <span className="text-white font-bold">THE REAL WORLD</span> will be the first and only place to teach you
            </p>
            <p className="font-general text-[24px] text-neutral-300 font-normal leading-relaxed mb-8">
              <span className="text-white font-bold">how to take advantage of it.</span>
            </p>
            <p className="font-general text-[24px] text-neutral-300 font-normal leading-relaxed">
              Our students receive the latest information at 8am every day.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-[75%] 2xl:max-w-[1300px] mx-auto px-4 md:px-0">
          {campuses.map((campus, index) => (
            <div
              key={campus.id}
              className={`group relative bg-[#0a101c] border border-white/10 rounded-3xl overflow-hidden flex flex-col ${index === campuses.length - 1 ? 'md:col-span-2 md:w-[calc(50%-0.75rem)] md:mx-auto' : ''
                }`}
            >

              {/* Card Content */}
              <div className="p-10 flex flex-col items-center text-center flex-grow relative">
                {/* NEW Label for last 3 cards */}
                {index >= campuses.length - 3 && (
                  <div className="absolute top-6 right-6 font-inter text-[14px] text-[#ffcf23] font-normal uppercase">
                    NEW
                  </div>
                )}

                <div className="flex items-center gap-4 mb-6">
                  <div className="text-[#fecc30]">
                    <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d={campus.icon} />
                    </svg>
                  </div>

                  <h3 className="font-general text-[32px] font-bold text-white uppercase leading-[32px] mt-1">
                    {campus.id === 'business' ? (
                      <>BUSINESS <span className="font-normal">&</span> FINANCE</>
                    ) : campus.id === 'client-acquisition' ? (
                      <><span className="font-normal">CLIENT ACQUISITION &</span> SOCIAL MEDIA</>
                    ) : (
                      campus.title
                    )}
                  </h3>
                </div>

                <p className="text-neutral-400 font-general text-[20px] leading-relaxed mb-10">
                  {campus.id === 'ecom' ? <><span className="text-white font-bold">Sell profitable products online.</span> Industry experts will train you to find winning products, create the perfect store, and generate traffic on your sites.</> :
                    campus.id === 'copy' ? <><span className="text-white font-bold">Master the art of selling with words.</span> We'll give you an easy to follow guide on how to master the art of copywriting and secure a list of high-paying clients.</> :
                      campus.id === 'stocks' ? <><span className="text-white font-bold">Multiply your capital through the stock market.</span> We'll train you to use technical analysis to find situations where there\'s a higher upside than the downside.</> :
                        campus.id === 'business' ? <><span className="text-white font-bold">Master the fundamental skills of business.</span> We'll teach you every skill the hyper successful entrepreneur of tomorrow needs to master.</> :
                          campus.id === 'crypto-investing' ? <><span className="text-white font-bold">Profit from the world's highest-performing assets.</span> We'll focus on attacking crypto markets from 3 angles: Long-term, medium-term, and short-term.</> :
                            campus.id === 'crypto-trading' ? <>Take advantage of the bull run and <span className="text-white font-bold">master the art of crypto trading</span> in the Crypto Trading campus, where we empower you to navigate the markets with precision.</> :
                              campus.id === 'content' ? <>We live in a digital age. There are websites worth more than skyscrapers. Videos worth more than houses. We will teach you <span className="text-white font-bold">how to create valuable digital assets</span> and <span className="text-white font-bold">how to sell them.</span></> :
                                campus.id === 'client-acquisition' ? <><span className="text-white font-bold">If you scroll for hours, but don't get paid for it - this is for you.</span> Our students follow a step-by-step process to gain attention to generate 6 figures.</> :
                                  campus.id === 'fitness' ? <><span className="text-white font-bold">The Real World</span> approach to fitness focuses on sculpting a <span className="text-white font-bold">disciplined, resilient character</span>, not just a strong physique.</> :
                                    campus.description}
                </p>

                <button className="bg-transparent border border-[#efa14f] text-[#efa14f] font-general font-bold text-lg px-8 py-3 rounded-xl hover:bg-[#efa14f] hover:text-black transition-all duration-300 uppercase tracking-wide mb-2">
                  Learn More
                </button>
              </div>

              {/* Media Section */}
              <div className="w-full aspect-video relative bg-black mt-auto">
                {campus.video ? (
                  <VideoPlayer src={campus.video} />
                ) : campus.image ? (
                  <div className="relative w-full h-full">
                    <Image
                      src={campus.image}
                      alt={campus.title}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        {/* New Skills Section */}
        <div className="flex flex-col items-center text-center mt-16 max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-6">
            <div className="text-[#fecc30]">
              {/* Using HandCoins as a placeholder for the requested icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-hand-coins"><path d="M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" /><path d="m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-5.2a2 2 0 0 0-1.1-3l-11-3" /><path d="m8 13 12 1" /><circle cx="18" cy="5" r="3" /><path d="M17 14v7" /></svg>
            </div>
            <h3 className="font-general text-[32px] font-bold text-white uppercase leading-none">
              NEW SKILLS
            </h3>
          </div>

          <p className="text-neutral-400 font-general text-[20px] leading-relaxed mb-16 max-w-2xl">
            We are constantly adding new skills and wealth creation methods that we couldn’t previously disclose. Join The Real World and level up now.
          </p>

          {/* AI Section */}
          <div className="relative w-full max-w-2xl rounded-2xl overflow-hidden flex items-center justify-center py-16 mb-16 group">
            {/* Background Image */}
            <Image
              src="/assets/bg-images/ai-bg.avif"
              alt="AI Background"
              fill
              className="object-cover opacity-100 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#050e15]/80 via-transparent to-[#050e15]/80"></div>

            <div className="relative z-10 flex flex-col items-center gap-2">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 relative">
                  <Image src="/assets/img-assets/ai-icon.svg" alt="AI" fill className="object-contain" />
                </div>
                <span className="text-white font-bold text-[28px] uppercase tracking-tight font-general leading-none">
                  Artificial Intelligence
                </span>
              </div>
              <p className="text-neutral-400 text-2xl font-general font-medium">
                Integrated in all Campuses
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <button className="bg-gradient-to-r from-[#ffa92e] to-[#e0a917] text-black font-sans font-black text-xl md:text-2xl px-12 py-4 rounded-lg hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(255,169,46,0.3)] uppercase tracking-wide mb-6">
            JOIN THE REAL WORLD
          </button>

          <div className="flex items-center gap-2 text-neutral-400 font-general text-lg">
            <div className="text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18" /><path d="M5 21V7" /><path d="M19 21V7" /><path d="M9 10a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2" /><path d="M9 21v-8a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v8" /></svg>
            </div>
            <span>Get access to all 10+ Campuses</span>
          </div>
        </div>
      </div>
    </section>
  );
};