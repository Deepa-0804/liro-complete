"use client"
import { designProjectAnimation, fadeAnimation, revalEffectAnimation, scrollMovingText, textInvertAnim2, textRightScrollAnimation } from '@/hooks/useGsapAnimation';
import PortfolioMertoProject from '@/components/project/PortfolioMertoProject';
import CreativeAgencyBrand from '@/components/brand/CreativeAgencyBrand';
import { useCursorAndBackground } from '@/hooks/useCursorAndBackground';
import MainFooter from '@/layouts/footers/MainFooter';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import HomeMainHeader from '@/layouts/headers/HomeMainHeader';
import useScrollSmooth from '@/hooks/useScrollSmooth';
import { useGSAP } from '@gsap/react';


const PortfolioMetroMain = () => {
    // Initialize custom cursor and optional background styles
    useCursorAndBackground({ bgColor: '#111013' });

    // Enable smooth scroll animations
    useScrollSmooth();



    useGSAP(() => {
        const timer = setTimeout(() => {
            textRightScrollAnimation();
            designProjectAnimation();
            revalEffectAnimation();
            scrollMovingText();
            fadeAnimation();
            textInvertAnim2()
        }, 100)
        return () => clearTimeout(timer);
    });

    return (
        <div className="portfolio-metro-wrapper">
            <div id="magic-cursor" className='cursor-white-bg'>
                <div id="ball"></div>
            </div>

            {/* Global Components */}
            <BackToTop />
            <HomeMainHeader />

            <div id="smooth-wrapper">
                <div id="smooth-content">
                    {/* Main Content Sections */}
                    <main>
                        <PortfolioMertoProject />
                        <CreativeAgencyBrand spacingCls='pb-50' subtitleTextColor=''/>
                    </main>
                    <MainFooter />
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .portfolio-metro-wrapper {
                    background-color: #111013 !important;
                    min-height: 100vh;
                }
                .portfolio-metro-wrapper .design-project-title a, 
                .portfolio-metro-wrapper .design-project-content span,
                .portfolio-metro-wrapper .tp-portfolio-metro-social a,
                .portfolio-metro-wrapper .tp-section-title-dirtyline,
                .portfolio-metro-wrapper .tp_text_invert_2,
                .portfolio-metro-wrapper .tp_text_invert_2 div,
                .portfolio-metro-wrapper .tp-portfolio-metro-shape span {
                    color: #ffffff !important;
                }
                .portfolio-metro-wrapper .tp-portfolio-metro-social a {
                    border-color: rgba(255, 255, 255, 0.1) !important;
                }
                .portfolio-metro-wrapper .tp-btn-sky-border {
                    color: #ffffff !important;
                    border-color: rgba(255, 255, 255, 0.2) !important;
                }
                .portfolio-metro-wrapper .tp-btn-sky-border:hover {
                    background-color: #ffffff !important;
                    color: #111013 !important;
                }
                .portfolio-metro-wrapper .des-brand-title-box h3 {
                    color: #ffffff !important;
                }
            ` }} />
        </div>
    );
};

export default PortfolioMetroMain;
