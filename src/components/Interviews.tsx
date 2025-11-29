import React from 'react';
import { VideoPlayer } from './VideoPlayer';
import Image from 'next/image';

const interviews = [
    {
        id: 'nox',
        skill: 'BUSINESS MASTERY',
        name: 'Nox, 35',
        flagUrl: 'https://flagcdn.com/w40/us.png',
        revenue: '$200,000/month',
        description: "Nox had $3,000 to his name when he joined The Real World... He now generates $200,000/month as a business consultant.",
        video: '/assets/video-assets/interview1.mp4',
        poster: '/assets/bg-images/hero-bg.avif' // Using a placeholder poster for now
    },
    {
        id: 'mena',
        skill: 'CONTENT CREATION',
        name: 'Mena, 34',
        flagUrl: 'https://flagcdn.com/w40/gh.png',
        revenue: '$2k+/month',
        description: "The Real World's positive impact on her boyfriend led Mena to join... Now, she makes over $2,000/month due to the lessons she applied from the Content Creation Campus.",
        video: '/assets/video-assets/interview2.mp4',
        poster: '/assets/bg-images/hero-bg.avif'
    },
    {
        id: 'alex',
        skill: 'COPYWRITING',
        name: 'Alex, 15',
        flagUrl: 'https://flagcdn.com/w40/pl.png',
        revenue: '$9k/month',
        description: "15-year-old Alex has earned €75,000 using resources available to him through The Real World... He now assists young men in overcoming laziness by sharing lessons from his successful Copywriting journey.",
        video: '/assets/video-assets/interview3.mp4',
        poster: '/assets/bg-images/hero-bg.avif'
    }
];

export const Interviews: React.FC = () => {
    return (
        <section id="interviews" className="py-24 bg-[#050e15]">
            <div className="container mx-auto px-4 max-w-[60%] 2xl:max-w-[1400px]">
                <div className="flex flex-col items-center text-center mb-16">
                    <span className="font-inter text-[20px] font-normal tracking-[0.2em] text-neutral-400 uppercase mb-4">
                        OUR STUDENTS ARE LEVELING UP
                    </span>
                    <h2 className="font-inter text-[50px] text-white font-normal uppercase tracking-wide leading-none">
                        STUDENT INTERVIEWS
                    </h2>
                </div>

                <div className="flex flex-col gap-8">
                    {interviews.map((interview) => (
                        <div key={interview.id} className="bg-[#0a141d] rounded-xl overflow-hidden flex flex-col lg:flex-row border border-white/5">
                            {/* Left Details */}
                            <div className="flex-1 p-8 md:p-12 flex flex-col justify-center items-start text-left">
                                <h3 className="font-sans text-[#e2b740] text-[20px] font-normal uppercase tracking-wider mb-4">
                                    {interview.skill}
                                </h3>

                                <div className="flex items-center gap-3 mb-4">
                                    <span className="font-general text-white text-[48px] font-bold">
                                        {interview.name}
                                    </span>
                                    <div className="relative w-8 h-6 rounded overflow-hidden">
                                        <Image
                                            src={interview.flagUrl}
                                            alt="Flag"
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>

                                <div className="mb-6">
                                    <span className="font-inter text-[#9ca5ac] text-[28px] font-normal mr-2">
                                        New revenue:
                                    </span>
                                    <span className="font-inter text-white text-[28px] font-bold">
                                        {interview.revenue}
                                    </span>
                                </div>

                                <p className="font-sans text-[#5a636a] text-[20px] font-normal leading-relaxed max-w-xl">
                                    {interview.description}
                                </p>
                            </div>

                            {/* Right Video */}
                            <div className="flex-1 bg-black relative min-h-[300px] lg:min-h-full">
                                <div className="w-full h-full">
                                    <VideoPlayer
                                        src={interview.video}
                                        poster={interview.poster}
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="flex flex-col items-center gap-6 mt-20">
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
        </section>
    );
};
