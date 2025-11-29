'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface FAQItemProps {
    question: string;
    answer: React.ReactNode;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="last:border-none">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full py-6 flex items-center justify-between text-left group"
            >
                <span className="font-inter text-[16px] font-semibold text-white transition-colors duration-300">
                    {question}
                </span>
                <div className={`relative w-6 h-6 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 1V13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M1 7H13" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100 mb-6' : 'max-h-0 opacity-0'}`}
            >
                <div className="font-inter text-[#62696f] text-[16px] leading-[24px] font-semibold">
                    {answer}
                </div>
            </div>
        </div>
    );
};

export const FAQ: React.FC = () => {
    const faqData = [
        {
            question: "Is the program suitable for women?",
            answer: (
                <>
                    <p className="mb-4">THE REAL WORLD is suitable for any person, regardless of gender, who aspires to learn.</p>
                    <p>Additionally THE REAL WORLD has a very large female membership base, many of whom have made out to be some of our greatest success stories.</p>
                </>
            )
        },
        {
            question: "How quickly will I make my money back?",
            answer: (
                <>
                    <p className="mb-4">It depends on how seriously you take The Real World. But many students made their money back in a couple of weeks.</p>
                    <p className="mb-4">Note: Everything taught within The Real World is for educational purposes only. It is up to each student to implement and do the work.</p>
                    <p>The Real World team doesn't guarantee any profits or financial success.</p>
                </>
            )
        },
        {
            question: "Do I need money once I'm inside TRW?",
            answer: (
                <>
                    <p className="mb-4">Not necessarily.</p>
                    <p>Once inside The Real World, many of our students chose Copywriting, Social Media & Client Aquisition, Content Creation + AI and Fitness, which are businesses without money requirements, and saw great success!</p>
                </>
            )
        },
        {
            question: "Does my age really not matter?",
            answer: (
                <>
                    <p className="mb-4">No, but we encourage anyone under the age of 18 to consult a parent or guardian before signing up for TRW.</p>
                    <p>Instead of getting the newest videogames just to find them boring in a week, you can join our community, start your business and shock your friends and family by becoming the kid who's leveling up in real life.</p>
                </>
            )
        },
        {
            question: "I know nothing about the skills you teach. Is it a problem?",
            answer: (
                <>
                    <p className="mb-4">Of course not.</p>
                    <p className="mb-4">This is a mentoring program, and you are here to learn from us.</p>
                    <p>Just follow our step-by-step lessons and guidance, and you will start a profitable business.</p>
                </>
            )
        },
        {
            question: "I live in X country. Is it a problem?",
            answer: (
                <>
                    <p className="mb-4">Not at all.</p>
                    <p className="mb-4">At The Real World, we teach you how to make money, so it doesn't matter where you are.</p>
                    <p>Your location will only change the currency of your earnings.</p>
                </>
            )
        },
        {
            question: "I don't have a lot of time available, can I still apply?",
            answer: (
                <>
                    <p className="mb-4">The methods we teach are designed for rapid execution.</p>
                    <p>So all you need is a minimum of 30 minutes a day to listen to your professors and apply what you've learned.</p>
                </>
            )
        },
        {
            question: "Still have questions?",
            answer: (
                <p>Click the orange circle in the bottom right of your screen. Ask anything about The Real World in the Live Chat.</p>
            )
        }
    ];

    return (
        <section className="bg-[#050e15] py-24">
            <div className="container mx-auto px-4 max-w-4xl">
                <h2 className="font-general text-[36px] font-normal text-white text-center uppercase mb-16">
                    FREQUENTLY ASKED <span className="font-semibold">QUESTIONS</span>
                </h2>

                <div className="flex flex-col">
                    {faqData.map((item, index) => (
                        <FAQItem key={index} question={item.question} answer={item.answer} />
                    ))}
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
