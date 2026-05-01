"use client"
import { animationParagraph, fadeAnimation, splitTextAnimation } from '@/hooks/useGsapAnimation';
import ITSolutionTestimonial from '@/components/testimonial/ITSolutionTestimonial';
import ITSolutionComparison from '@/components/comparison/ITSolutionComparison';
import ITSolutionBenifit from '@/components/benefits/ITSolutionBenifit';
import { useCursorAndBackground } from '@/hooks/useCursorAndBackground';
import { useParallax } from '@/components/shared/Parallax/useParallax';
import ITSolutionProject from '@/components/project/ITSolutionProject';
import ITSolutionBrandTwo from '@/components/brand/ITSolutionBrandTwo';
import ITSolutionHero from '@/components/hero-banner/ITSolutionHero';
import ITSolutionFeature from '@/components/features/ITSolutionFaq';
import MainFooter from '@/layouts/footers/MainFooter';
import ITSolutionBrand from '@/components/brand/ITSolutionBrand';
import ITSolutionAbout from '@/components/about/ITSolutionAbout';
import HomeMainHeader from '@/layouts/headers/HomeMainHeader';
import BackToTop from '@/components/shared/BackToTop/BackToTop';
import ITSolutionStep from '@/components/step/ITSolutionStep';
import SearchArea from '@/components/search-area/SearchArea';
import ITSolutionFaq from '@/components/faq/ITSolutionFaq';
import useScrollSmooth from '@/hooks/useScrollSmooth';
import { useGSAP } from '@gsap/react';

const ITSolutionMain = () => {
    // Initialize custom cursor and background styles
    useCursorAndBackground({ bgColor: "#08041D" });

    // Enable smooth scroll animations
    useScrollSmooth();

    //parallax animation
    useParallax();

    useGSAP(() => {
        const timer = setTimeout(() => {
            fadeAnimation();
            animationParagraph();
            splitTextAnimation()
        }, 100);
        return () => clearTimeout(timer);
    });

    return (
        <div className="it-solution-wrapper">
            <div id="magic-cursor">
                <div id="ball"></div>
            </div>

            {/* Global Components */}
            <BackToTop />
            <SearchArea />
            <HomeMainHeader />

            <div id="smooth-wrapper" style={{ backgroundColor: "#0E0F11" }}>
                <div id="smooth-content">
                    {/* Main Content Sections */}
                    <main>
                        <ITSolutionHero />
                        <ITSolutionStep />
                        <ITSolutionBrand />
                        <ITSolutionFeature />
                        <ITSolutionAbout />
                        <ITSolutionProject />
                        <ITSolutionBrandTwo />
                        <ITSolutionTestimonial />
                        <ITSolutionComparison />
                        <ITSolutionBenifit />
                        <ITSolutionFaq />
                    </main>
                    <MainFooter />
                </div>
            </div>

            <style dangerouslySetInnerHTML={{ __html: `
                .it-solution-wrapper {
                    background-color: #0E0F11 !important;
                }
                .it-solution-wrapper .tp-section-title-platform.platform-text-black,
                .it-solution-wrapper .tp-section-subtitle-platform.platform-text-black,
                .it-solution-wrapper .it-hero-title,
                .it-solution-wrapper .it-hero-subtitle,
                .it-solution-wrapper .it-hero-content p,
                .it-solution-wrapper .it-feature-title,
                .it-solution-wrapper .it-feature-content p,
                .it-solution-wrapper .it-about-title-box h4,
                .it-solution-wrapper .it-about-title-box p,
                .it-solution-wrapper .it-step-title-box h4,
                .it-solution-wrapper .it-step-title-box p,
                .it-solution-wrapper .it-step-title-box span,
                .it-solution-wrapper .it-project-title,
                .it-solution-wrapper .it-project-content span,
                .it-solution-wrapper .it-testimonial-content p,
                .it-solution-wrapper .it-testimonial-content span,
                .it-solution-wrapper .it-benifit-title-box h4,
                .it-solution-wrapper .it-benifit-title-box span,
                .it-solution-wrapper .app-faq-heading h3,
                .it-solution-wrapper .app-faq-heading span,
                .it-solution-wrapper .it-cta-title,
                .it-solution-wrapper .it-cta-content p {
                    color: #FFFFFF !important;
                }
                .it-solution-wrapper .tp-section-subtitle-platform.platform-text-black {
                    color: #FFFFFF !important;
                }
                .it-solution-wrapper .it-project-content span {
                    border-color: rgba(255, 255, 255, 0.1) !important;
                }
                .it-solution-wrapper .it-hero-shape-2 {
                    filter: none !important;
                }
                .it-solution-wrapper .it-feature-shape-1,
                .it-solution-wrapper .it-about-shape-1,
                .it-solution-wrapper .it-about-shape-2 {
                    filter: none !important;
                }
                .it-solution-wrapper .it-step-area.paste-bg-2 {
                    background-color: #124E40 !important;
                }
                .it-solution-wrapper .it-step-area.paste-bg-2 .tp-section-title-platform,
                .it-solution-wrapper .it-step-area.paste-bg-2 .tp-section-subtitle-platform,
                .it-solution-wrapper .it-step-area.paste-bg-2 .tp_text_anim p,
                .it-solution-wrapper .it-step-area.paste-bg-2 .accordion-buttons span,
                .it-solution-wrapper .it-step-area.paste-bg-2 .accordion-buttons i,
                .it-solution-wrapper .it-step-area.paste-bg-2 .accordion-body p {
                    color: #ffffff !important;
                }
            ` }} />
        </div>
    );
};

export default ITSolutionMain;
