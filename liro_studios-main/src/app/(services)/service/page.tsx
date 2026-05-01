import ServiceFourMain from '@/pages/services/service-main/Service';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: "Liro-Studios - Service",
};

const page = () => {
    return (
        <ServiceFourMain />
    );
};

export default page;