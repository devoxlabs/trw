import React from 'react';

export const Access: React.FC = () => {
    return (
        <section className="py-24 bg-[#090f1b]">
            <div className="container mx-auto px-4">
                <div className="flex justify-center items-center gap-6">
                    {/* Unlocked Lock Icon */}
                    <svg
                        width="55"
                        height="55"
                        viewBox="0 0 24 24"
                        fill="white"
                        xmlns="http://www.w3.org/2000/svg"
                        className="mb-2"
                    >
                        <path d="M7 8V6C7 3.23858 9.23858 1 12 1C14.7614 1 17 3.23858 17 6V8H18C19.1046 8 20 8.89543 20 10V20C20 21.1046 19.1046 22 18 22H6C4.89543 22 4 21.1046 4 20V10C4 8.89543 4.89543 8 6 8H7ZM12 17C13.1046 17 14 16.1046 14 15C14 13.8954 13.1046 13 12 13C10.8954 13 10 13.8954 10 15C10 16.1046 10.8954 17 12 17ZM9 8H15V6C15 4.34315 13.6569 3 12 3C10.3431 3 9 4.34315 9 6V8Z" />
                    </svg>

                    <h2 className="font-inter text-[55px] text-white leading-none uppercase tracking-wide">
                        <span className="font-normal">YOU WILL GET </span>
                        <span className="font-bold">ACCESS TO</span>
                    </h2>
                </div>

                <div className="flex flex-col gap-32 mt-24 w-full max-w-[90%] lg:max-w-[50%] 2xl:max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
                    {/* Row 1: Step-by-Step Learning */}
                    <div className="flex flex-col lg:flex-row items-center gap-0">
                        <div className="w-full lg:w-[50%] relative">
                            <img src="/assets/img-assets/access1.avif" alt="Step by step learning" className="w-full h-auto object-contain" />
                        </div>
                        <div className="w-full lg:w-[50%]">
                            <h3 className="font-general text-[28px] font-bold text-white uppercase mb-6">
                                STEP-BY-STEP LEARNING
                            </h3>
                            <p className="font-general text-[#9ca5ac] text-[24px] leading-relaxed mb-8">
                                You will get <span className="text-white font-bold">access to 100+ video courses</span> and well-structured tutorials covering everything from the fundamentals of modern business to <span className="text-white font-bold">niche money-making strategies</span>.
                            </p>
                            <div className="flex flex-col gap-4">
                                <div className="bg-[#151f2e] p-6 rounded-xl flex items-center gap-5 border border-white/5">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                                        <path d="M20 6L9 17L4 12" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span className="text-white font-medium text-[20px]">Easy-to-follow program for financial success</span>
                                </div>
                                <div className="bg-[#151f2e] p-6 rounded-xl flex items-center gap-5 border border-white/5">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                                        <path d="M20 6L9 17L4 12" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span className="text-white font-medium text-[20px]">New high income skills</span>
                                </div>
                                <div className="bg-[#151f2e] p-6 rounded-xl flex items-center gap-5 border border-white/5">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                                        <path d="M20 6L9 17L4 12" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span className="text-white font-medium text-[20px]">Hyper advanced learning application</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Row 2: Daily Live Sessions */}
                    <div className="flex flex-col lg:flex-row-reverse items-center gap-0">
                        <div className="w-full lg:w-[50%] relative">
                            <img src="/assets/img-assets/access2.avif" alt="Daily live sessions" className="w-full h-auto object-contain" />
                        </div>
                        <div className="w-full lg:w-[50%]">
                            <h3 className="font-general text-[28px] font-bold text-white uppercase mb-6">
                                DAILY LIVE SESSIONS WITH MILLIONAIRE COACHES
                            </h3>
                            <div className="flex flex-col gap-6 font-general text-[#9ca5ac] text-[24px] leading-relaxed">
                                <p>
                                    Each of our <span className="text-white font-bold">professors have made over $1M USD profit</span> using the methods they teach inside of our curriculum.
                                </p>
                                <p>
                                    They are hyper-motivated, <span className="text-white font-bold">experienced professionals</span> who will provide you with organized coursework, daily new lessons and constant <span className="text-white font-bold">mentoring throughout your entrepreneurship</span>.
                                </p>
                                <p>
                                    From learning how to make your first dollar, <span className="text-white font-bold">to scaling to a multi million dollar business, THE REAL WORLD is unmatched</span>.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Row 3: Exclusive Community */}
                    <div className="flex flex-col lg:flex-row items-center gap-0">
                        <div className="w-full lg:w-[50%] relative">
                            <img src="/assets/img-assets/access3.avif" alt="Exclusive community" className="w-full h-auto object-contain" />
                        </div>
                        <div className="w-full lg:w-[50%]">
                            <h3 className="font-general text-[28px] font-bold text-white uppercase mb-6">
                                AN EXCLUSIVE COMMUNITY WITH 113K+ LIKE-MINDED STUDENTS
                            </h3>
                            <p className="font-general text-[#9ca5ac] text-[24px] leading-relaxed mb-8">
                                Our online community is a supportive, high-focus environment. Everyone is on the same mission: acquiring an abundance of wealth.
                            </p>
                            <div className="flex flex-col gap-4">
                                <div className="bg-[#151f2e] p-6 rounded-xl flex items-center gap-5 border border-white/5">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                                        <path d="M20 6L9 17L4 12" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span className="text-white font-medium text-[20px]">
                                        Network with <span className="font-bold">113,000+ people on the same mission</span>
                                    </span>
                                </div>
                                <div className="bg-[#151f2e] p-6 rounded-xl flex items-center gap-5 border border-white/5">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                                        <path d="M20 6L9 17L4 12" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span className="text-white font-medium text-[20px]">
                                        Make <span className="font-bold">like-minded friends</span> on your financial journey
                                    </span>
                                </div>
                                <div className="bg-[#151f2e] p-6 rounded-xl flex items-center gap-5 border border-white/5">
                                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
                                        <path d="M20 6L9 17L4 12" stroke="#fbbf24" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <span className="text-white font-medium text-[20px]">
                                        Celebrate <span className="font-bold">your wins</span> with people who understand ambition
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* CTA Section */}
                    <div className="flex flex-col items-center gap-6">
                        <button className="bg-gradient-to-r from-[#ffa92e] to-[#e0a917] text-black font-sans font-black text-xl md:text-2xl px-12 py-4 rounded-lg hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(255,169,46,0.3)] uppercase tracking-wide">
                            Join The Real World
                        </button>
                        <div className="flex items-center gap-2 text-lg md:text-xl font-medium mt-2">
                            <span className="text-white font-bold text-3xl">$</span>
                            <span className="text-neutral-400">Lock-in your price before it increases.</span>
                            <span className="text-[#e2b740]">Act fast.</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
