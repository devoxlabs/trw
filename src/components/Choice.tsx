import React from 'react';
import { VideoPlayer } from './VideoPlayer';
import Image from 'next/image';

export const Choice: React.FC = () => {
    return (
        <section className="bg-[#050e15] py-24">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center text-center">
                    <h2 className="font-general text-[48px] font-normal text-white uppercase mb-12">
                        THE CHOICE IS YOURS
                    </h2>

                    <div className="w-full max-w-5xl rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(255,255,255,0.15)] mb-24">
                        <VideoPlayer
                            src="/assets/video-assets/choice.mp4"
                        />
                    </div>

                    {/* Take Action Card */}
                    <div className="bg-[#0e151d] rounded-xl p-8 md:p-12 w-full max-w-[500px] border border-white/5 flex flex-col items-center shadow-2xl relative mb-24">
                        <h3 className="font-general text-[40px] font-bold text-white uppercase leading-none mb-2">
                            TAKE ACTION
                        </h3>
                        <p className="font-general text-[27px] font-bold text-white mb-8">
                            You need to act now.
                        </p>

                        <div className="flex items-center gap-4 mb-10">
                            <span className="font-general text-[35px] font-bold text-[#a8b3b4] line-through decoration-2">
                                $147
                            </span>
                            <span className="font-general text-[35px] font-bold text-[#ffcf23]">
                                $49.99
                            </span>
                        </div>

                        <div className="flex flex-col gap-4 w-full mb-12">
                            {[
                                "Simple-step-by-step tutorials",
                                "19 wealth creation methods",
                                "Access to millionaire mentors",
                                "Community chat groups",
                                "No experience",
                                "Custom-made learning app",
                                "Cancel anytime, risk-free",
                                "$49.99/month forever"
                            ].map((item, index) => (
                                <div key={index} className="flex items-center gap-4 text-left">
                                    {index < 6 ? (
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                                            <path d="M20 6L9 17L4 12" stroke="#ffcf23" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    ) : index === 6 ? (
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#ffcf23" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                            <circle cx="12" cy="11" r="3" stroke="#ffcf23" strokeWidth="3" />
                                        </svg>
                                    ) : (
                                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                                            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="#ffcf23" strokeWidth="3" />
                                            <path d="M7 11V7a5 5 0 0 1 10 0v4" stroke="#ffcf23" strokeWidth="3" />
                                        </svg>
                                    )}
                                    <span className="text-[#9ca5ac] font-general text-[24px] font-normal">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col items-center gap-4 w-full">
                            <button className="w-full bg-gradient-to-r from-[#ffa92e] to-[#e0a917] text-black font-sans font-black text-xl md:text-2xl py-4 rounded-lg hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(255,169,46,0.3)] uppercase tracking-wide">
                                JOIN THE REAL WORLD
                            </button>
                            <div className="flex items-center gap-2 text-sm md:text-base font-medium">
                                <span className="text-white font-bold text-xl">$</span>
                                <span className="text-[#9ca5ac]">Lock-in your price before it increases.</span>
                                <span className="text-[#e2b740]">Act fast.</span>
                            </div>
                        </div>
                    </div>

                    {/* Or Do Nothing Section */}
                    <div className="flex flex-col items-center gap-4">
                        <h3 className="font-general text-[40px] font-medium text-white uppercase">
                            OR DO NOTHING..
                        </h3>
                        <p className="font-general text-[27px] font-normal text-white mb-24">
                            Go watch Netflix. Work a 9-5.
                        </p>
                    </div>

                    {/* Lock In Price Section */}
                    <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
                        {/* Triangle alert icon */}
                        <svg width="90" height="90" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mb-8 drop-shadow-[0_0_15px_rgba(255,207,35,0.5)]">
                            <path d="M10.29 3.86L1.82 18C1.64556 18.3024 1.55293 18.6453 1.55201 18.9945C1.55108 19.3437 1.64191 19.6871 1.81506 19.9905C1.98821 20.2939 2.23758 20.5463 2.53771 20.7218C2.83784 20.8973 3.17826 20.9897 3.525 20.99H20.475C20.8217 20.9897 21.1622 20.8973 21.4623 20.7218C21.7624 20.5463 22.0118 20.2939 22.1849 19.9905C22.3581 19.6871 22.4489 19.3437 22.448 18.9945C22.4471 18.6453 22.3544 18.3024 22.18 18L13.71 3.86C13.5317 3.56611 13.2807 3.32312 12.9812 3.15449C12.6817 2.98587 12.3437 2.89728 12 2.89728C11.6563 2.89728 11.3183 2.98587 11.0188 3.15449C10.7193 3.32312 10.4683 3.56611 10.29 3.86Z" stroke="#ffcf23" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12 9V13" stroke="#ffcf23" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M12 17H12.01" stroke="#ffcf23" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>

                        <h3 className="font-general text-[44px] font-bold text-white uppercase mb-8">
                            LOCK-IN YOUR PRICE OF $49.99
                        </h3>

                        <p className="font-general text-[24px] text-[#a8b3b4] mb-12">
                            The price will increase to $147 a month, it's your last chance.
                        </p>

                        <div className="flex flex-col gap-6 font-general text-[24px] text-[#a8b3b4]">
                            <p>
                                Hundreds of thousands of students have already joined <span className="text-white">THE REAL WORLD</span>
                                <br />and are on their way to financial freedom.
                            </p>
                            <p>
                                Join now before the price increases to $147 a month.
                                <br />Don't miss out on this opportunity.
                            </p>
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
            </div>
        </section>
    );
};
