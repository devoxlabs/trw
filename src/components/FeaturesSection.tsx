"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Check } from 'lucide-react';

const features = [
    {
        id: 1,
        titlePrefix: "LEARN VITAL",
        titleBold: "LIFE LESSONS",
        icon: "/assets/img-assets/life-lesson-icon.webp",
        image: "/assets/img-assets/life-lessons.webp",
        items: [
            <>World-class <span className="font-bold text-white">custom built learning application</span></>,
            <>Scale from <span className="font-bold text-white">Zero to $10k/month</span> as fast as possible</>,
            <>Master the skills you need to <span className="font-bold text-white">maximise your income</span></>
        ]
    },
    {
        id: 2,
        titlePrefix: "JOIN A PRIVATE",
        titleBold: "NETWORK",
        icon: "/assets/img-assets/priv-net-icon.webp",
        image: "/assets/img-assets/priv-network.avif",
        items: [
            <><span className="font-bold text-white">Celebrate your wins</span> with people who understand</>,
            <>Make <span className="font-bold text-white">like-minded friends</span> on your journey</>,
            <><span className="font-bold text-white">Network with 113,000+ people</span></>
        ]
    },
    {
        id: 3,
        titlePrefix: "ACCESS TO",
        titleBold: "MULTIMILLIONAIRES",
        icon: "/assets/img-assets/multi-millionaire-icon.png",
        image: "/assets/img-assets/multi-millionaire.avif",
        items: [
            <>Mentors are <span className="font-bold text-white">hyper-successful</span> experts in their field</>,
            <>Get <span className="font-bold text-white">mentored every step</span> of your journey</>,
            <><span className="font-bold text-white">1-on-1 advice</span> from industry experts</>
        ]
    }
];

export const FeaturesSection: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const iconRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [progress, setProgress] = useState(0);
    const [lineMetrics, setLineMetrics] = useState({ top: 0, height: 0 });
    const [dotPositions, setDotPositions] = useState<number[]>([]);
    const [activeIndices, setActiveIndices] = useState<number[]>([]);

    useEffect(() => {
        const calculateMetrics = () => {
            if (!containerRef.current || iconRefs.current.length === 0) return;

            const containerRect = containerRef.current.getBoundingClientRect();
            const positions: number[] = [];

            iconRefs.current.forEach(icon => {
                if (icon) {
                    const iconRect = icon.getBoundingClientRect();
                    // Calculate center of the icon relative to the container
                    const top = iconRect.top + iconRect.height / 2 - containerRect.top;
                    positions.push(top);
                }
            });

            setDotPositions(positions);

            if (positions.length > 0) {
                const firstDotTop = positions[0];
                const lastDotTop = positions[positions.length - 1];

                setLineMetrics({
                    top: firstDotTop,
                    height: lastDotTop - firstDotTop
                });
            }
        };

        const handleScroll = () => {
            if (iconRefs.current.length === 0) return;

            const viewportCenter = window.innerHeight / 2;
            const newActiveIndices: number[] = [];

            // Check which icons are passed
            iconRefs.current.forEach((ref, index) => {
                if (!ref) return;
                const rect = ref.getBoundingClientRect();
                const iconCenter = rect.top + rect.height / 2;

                if (iconCenter <= viewportCenter + 20) {
                    newActiveIndices.push(index);
                }
            });
            setActiveIndices(newActiveIndices);

            // Calculate progress bar height
            const firstIcon = iconRefs.current[0];
            const lastIcon = iconRefs.current[features.length - 1];

            if (firstIcon && lastIcon) {
                const firstRect = firstIcon.getBoundingClientRect();
                const lastRect = lastIcon.getBoundingClientRect();

                const firstDotCenter = firstRect.top + firstRect.height / 2;
                const lastDotCenter = lastRect.top + lastRect.height / 2;
                const totalDistance = lastDotCenter - firstDotCenter;

                // Progress is how far the viewport center has moved past the first dot
                const scrolledDistance = viewportCenter - firstDotCenter;

                let newProgress = (scrolledDistance / totalDistance) * 100;
                newProgress = Math.max(0, Math.min(100, newProgress));
                setProgress(newProgress);
            }
        };

        // Initial calculation
        calculateMetrics();
        handleScroll();

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', calculateMetrics);

        // Recalculate after a short delay to ensure layout is stable
        setTimeout(calculateMetrics, 100);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', calculateMetrics);
        };
    }, []);

    return (
        <section id="features" className="bg-[#0a101c] text-neutral-400 py-32 overflow-hidden relative">
            <div ref={containerRef} className="container mx-auto px-4 max-w-7xl relative">

                {/* Vertical Line Container */}
                <div
                    className="absolute left-1/2 w-[2px] bg-[#6d7176] -translate-x-1/2 hidden md:block"
                    style={{
                        top: lineMetrics.top,
                        height: lineMetrics.height
                    }}
                >
                    {/* Progress Fill */}
                    <div
                        className="absolute top-0 left-0 w-full bg-[#fabb33] transition-all duration-75 ease-linear"
                        style={{ height: `${progress}%` }}
                    ></div>
                </div>

                {/* Dots Container */}
                {dotPositions.map((top, index) => (
                    <div
                        key={`dot-${index}`}
                        className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full border-4 border-[#0a101c] z-10 hidden md:block transition-colors duration-300 ${activeIndices.includes(index) ? 'bg-white' : 'bg-[#6d7176]'}`}
                        style={{ top: top }}
                    ></div>
                ))}

                <div className="relative flex flex-col gap-40">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className="relative flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0"
                        >
                            {/* Left Side (Image) */}
                            <div className="w-full md:w-5/12 flex justify-center md:order-1">
                                <div className="relative w-full max-w-md aspect-square">
                                    <Image
                                        src={feature.image}
                                        alt={feature.titlePrefix}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            </div>

                            {/* Spacer for Center Line */}
                            <div className="hidden md:block md:w-2/12 md:order-2"></div>

                            {/* Right Side (Text) */}
                            <div className="w-full md:w-5/12 flex flex-col justify-center md:order-3 md:text-left items-start">
                                <div className="flex items-center gap-6 mb-8 flex-row">
                                    <div
                                        ref={el => { iconRefs.current[index] = el; }}
                                        className="relative w-20 h-20 shrink-0"
                                    >
                                        <Image src={feature.icon} alt="Icon" fill className="object-contain" />
                                    </div>
                                    <h3 className="font-general text-[32px] text-white uppercase leading-tight">
                                        {feature.titlePrefix} <span className="font-bold">{feature.titleBold}</span>
                                    </h3>
                                </div>

                                <ul className="flex flex-col gap-8 items-start">
                                    {feature.items.map((item, i) => (
                                        <li key={i} className="flex items-start gap-6 flex-row text-left">
                                            <div className="mt-1 shrink-0">
                                                <Check size={48} className="text-[#fabb33] stroke-[3]" />
                                            </div>
                                            <p className="font-general text-[24px] leading-snug font-light">
                                                {item}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="flex flex-col items-center gap-6 z-30 mt-40">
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
