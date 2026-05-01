import React, { useState } from 'react';
import Link from 'next/link';

interface PortfolioWebglHeaderProps {
    customClass?: string;
    logoBlack?: boolean;
    logoWidth?: number;
    logoHeight?: number;
}

const PortfolioWebglHeader: React.FC<PortfolioWebglHeaderProps> = (
    {
        customClass = 'header-transparent',
        logoBlack,
        logoWidth = 120

    }) => {
    const [openOffCanvas, setOpenOffCanvas] = useState(false);

    return (
        <>
            <div className={`tp-header-14-area ${customClass ? customClass : 'header-transparent'}`}>
                <div className="container container-1800">
                    <div className="row">
                        <div className="col-xl-12">
                            <div className="tp-header-14-wrapper d-flex align-items-center justify-content-between">
                                <div className="tp-header-14-left">
                                    <div className="tp-header-logo">
                                        <Link href="/">
                                            <span className="logo-text">Liro Studios</span>
                                        </Link>
                                    </div>
                                </div>
                                <div className="tp-header-14-right d-flex align-items-center">
                                    <div className="tp-header-14-info d-none d-md-block">
                                        <Link className="tp-line-white" href="mailto:hello@lirostudios.com">hello@lirostudios.com</Link>
                                    </div>
                                    <div className="tp-header-14-bar-wrap ml-20">
                                        <button onClick={() => setOpenOffCanvas(true)} className="tp-header-8-bar tp-offcanvas-open-btn">
                                            <span>Menu</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default PortfolioWebglHeader;
