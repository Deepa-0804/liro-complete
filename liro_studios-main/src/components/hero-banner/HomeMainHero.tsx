import heroVideoImg from "../../../public/assets/img/hero/hero.webp";
import heroAvater from "../../../public/assets/img/hero/hero-avatar.png";
import heroSvg from "../../../public/assets/img/hero/hero-svg-1.svg";
import bannerBg from "../../../public/assets/img/misc/bg-wrap-2.png";
import { ArrowSvg } from "@/svg";
import Image from "next/image";
import Link from "next/link";
 

const HomeMainHero = () => {
    return (
        <div className="tp-hero-area tp-hero-ptb tp-image-distortion p-relative fix z-index-1">
            <Image
                src={bannerBg}
                alt="hero-background"
                fill
                priority
                className="z-index--1"
                style={{ objectFit: 'cover' }}
            />
            <div className="container container-1750">
                <div className="row">
                    <div className="col-xl-9">
                        <div className="tp-hero-title-box">
                            <h1 className="tp-hero-title tp-char-animation">
                                <span>360</span> <br />
                                <span><Image className="tp-hero-video d-none d-xl-inline-block"
                                    src={heroVideoImg} 
                                    alt="hero-video-image" 
                                    priority 
                                    fetchPriority="high"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 295px" />Degree</span> Marketing
                            </h1>
                        </div>
                    </div>
                    <div className="col-xl-3">
                        <div className="tp-hero-content-wrap d-flex flex-xl-column justify-content-between">
                             <div className="tp-hero-info d-flex align-items-start justify-content-between tp_text_anim">
                                <div>
                                    <p>Liro Studios is the ultimate <br /> creative partner <br /> for ambitious brands.</p>
                                </div>
                                <span>
                                    <Link href="/" aria-label="Scroll Down">
                                        <ArrowSvg width="22" height="22" color="currentcolor" viewBox="0 0 22 22" pathValue="M1 21L21 1M21 1H1M21 1V21" />
                                        <ArrowSvg width="22" height="22" color="currentcolor" viewBox="0 0 22 22" pathValue="M1 21L21 1M21 1H1M21 1V21" />
                                    </Link>
                                </span>
                            </div>
                            <div className="tp-hero-more-info-wrap d-inline-flex justify-content-end tp_fade_anim" data-delay="1.5">
                                <div className="tp-hero-more-info p-relative mt-25" style={{ backgroundImage: `url(${heroSvg.src})` }}>
                                    <span className="tp-hero-line d-none d-sm-block"></span>
                                    <div className="tp-hero-avater d-flex align-items-center justify-content-between">
                                        <Image src={heroAvater} alt="Liro Studios Creative Team" priority />
                                        <span>Hariharan</span>
                                    </div>
                                    <p>“Exceptional design quality and strategic depth.”</p>
                                    <div className="tp-hero-link text-end">
                                        <Link href="/contact" aria-label="Contact Liro Studios for a free consultation">More</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomeMainHero;