"use client"
import { fadeAnimation, heroAnimation, portfolioAnimation, scrollMovingText, textInvertAnim3 } from '@/hooks/useGsapAnimation';
import DesignStudioTextAreaTwo from '@/components/text-slider/DesignStudioTextAreaTwo';
import DesignStudioPortfolio from '@/components/portfolio/DesignStudioPortfolio';
import DesignStudioTextArea from '@/components/text-slider/DesignStudioTextArea';
import DesignStudioProject from '@/components/project/DesignStudioProject';
import DesignStudioHero from '@/components/hero-banner/DesignStudioHero';
import { useCursorAndBackground } from '@/hooks/useCursorAndBackground';
import DesignStudioAbout from '@/components/about/DesignStudioAbout';
import MainFooter from '@/layouts/footers/MainFooter';

import DesignStudioTeam from '@/components/team/DesignStudioTeam';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import useScrollSmooth from '@/hooks/useScrollSmooth';
import HomeMainHeader from '@/layouts/headers/HomeMainHeader';
import { useGSAP } from '@gsap/react';

import gsap from 'gsap';
import LiquidEther from '@/components/shared/LiquidEther/LiquidEther';

const DesignStudioMain = () => {
    // Initialize custom cursor and background styles
    useCursorAndBackground({ bgColor: "#000" });

    // Enable smooth scroll animations
    useScrollSmooth();

    useGSAP(() => {
        const ctx = gsap.context(() => {
            const timer = setTimeout(() => {
                heroAnimation();
                fadeAnimation();
                scrollMovingText();
                portfolioAnimation();
                textInvertAnim3();
            }, 300);

            return () => clearTimeout(timer);
        });

        return () => ctx.revert();
    });

    return (
        <div className="liro-dark">
            <div id="magic-cursor">
                <div id="ball"></div>
            </div>

            {/* Interactive Liquid Ether Background */}
            <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, pointerEvents: 'none' }}>
                <LiquidEther
                    colors={['#00ff7f', '#00d2ff', '#111013']}
                    mouseForce={20}
                    cursorSize={100}
                    autoDemo={true}
                    autoSpeed={0.5}
                    autoIntensity={2.2}
                    resolution={0.5}
                />
            </div>

            {/* Global Components */}
            <BackToTop />
            <HomeMainHeader />

            <div id="smooth-wrapper">
                <div id="smooth-content">
                    {/* Main Content Sections */}
                    <main>
                        <DesignStudioHero />
                        <DesignStudioTextArea />
                        <DesignStudioAbout />
                        <DesignStudioPortfolio />
                        <DesignStudioTextAreaTwo />
                        <DesignStudioProject />

                        <DesignStudioTeam />
                    </main>
                    <MainFooter />
                </div>
            </div>
        </div>
    );
};

export default DesignStudioMain;