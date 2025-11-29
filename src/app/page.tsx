import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { FeaturesSection } from '@/components/FeaturesSection';
import { Campuses } from '@/components/Campuses';
import { Testimonials } from '@/components/Testimonials';
import { Interviews } from '@/components/Interviews';
import { Access } from '@/components/Access';
import { Goals } from '@/components/Goals';
import { Choice } from '@/components/Choice';
import { FAQ } from '@/components/FAQ';
import { ChatWidget } from '@/components/ChatWidget';
import { Footer } from '@/components/Footer';

export default function Home() {
    return (
        <div className="bg-black min-h-screen text-white selection:bg-trw-brand selection:text-black font-sans">
            <Navbar />

            <main>
                <Hero />
                <FeaturesSection />

                <Campuses />

                <Testimonials />
                <Interviews />
                <Access />
                <Goals />
                <Choice />
                <FAQ />
            </main>

            <Footer />
            <ChatWidget />
        </div>
    );
}
