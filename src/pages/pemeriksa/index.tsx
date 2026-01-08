import React from 'react';

import DashboardHome from '@/components/dashboard/DashboardHome';
import PemeriksaLayout from '@/components/layouts/pemeriksa/PemeriksaLayout';

import { NextPageWithLayout } from '@/pages/page';
const PemeriksaHomePage: NextPageWithLayout = () => {
	return <DashboardHome />;
};

PemeriksaHomePage.getLayout = (page) => {
	return (
		<PemeriksaLayout pageTitle="Pemeriksa Dashboard">{page}</PemeriksaLayout>
	);
};
export default PemeriksaHomePage;
