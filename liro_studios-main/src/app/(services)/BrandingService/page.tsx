
import BrandingService from '@/pages/services/Branding/BrandingService';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Liro-Studios - Branding & Identity",
};

const page = () => {
    return (
        <BrandingService />
    );
};

export default page;



