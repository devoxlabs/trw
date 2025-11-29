import React from 'react';

export const Goals: React.FC = () => {
    return (
        <section className="bg-gradient-to-b from-[#060f16] to-[#090f1b] overflow-hidden py-24 lg:pr-20">
            <div className="flex flex-col lg:flex-row items-center">
                {/* Text Content - Left Side */}
                <div className="w-full lg:w-1/2 pl-6 md:pl-12 lg:pl-20 pr-6 md:pr-12 lg:pr-12">
                    <div className="max-w-2xl">
                        <h2 className="font-general text-[40px] text-white leading-tight mb-12 uppercase">
                            <span className="font-normal">ACHIEVE YOUR </span>
                            <span className="font-bold">GOALS</span>
                        </h2>

                        <div className="flex flex-col gap-8 font-general text-[24px] text-[#989b99] leading-relaxed">
                            <p>
                                <span className="text-white font-bold">Money-making is a skill.</span> Like every other skill it can be learned, and the speed at which it is learned depends on your coaches and the learning environment you are taught in.
                            </p>
                            <p>
                                <span className="text-white font-bold">Our coaches know the business models they teach</span>, they know what it takes to be profitable, and they are the first to identify and utilize new disruptive technologies and strategies whenever they appear.
                            </p>
                            <p>
                                <span className="text-white font-bold">THE REAL WORLD</span> is the ultimate all-in-one learning platform guiding you from making your first dollar online to <span className="text-white font-bold">scaling into a multi-million dollar business.</span>
                            </p>
                            <p>
                                <span className="text-[#f1ca2f] font-bold">There is no better place on the planet</span> <span className="text-white font-bold">to learn how to make money online today.</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Image - Right Side */}
                <div className="w-full lg:w-1/2 relative h-[500px] lg:h-auto lg:self-stretch">
                    <img
                        src="/assets/img-assets/goals.avif"
                        alt="Achieve your goals"
                        className="w-full h-full object-cover object-left"
                    />
                </div>
            </div>
        </section>
    );
};
