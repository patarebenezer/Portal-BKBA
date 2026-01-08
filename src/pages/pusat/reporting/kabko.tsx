import React from 'react';

import AdminPusatLayout from '@/components/layouts/admin-pusat/AdminPusatLayout';
import PelaporanMadrasahMain from '@/components/reporting/pelaporan-madrasah/PelaporanMadrasahMain';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Progress Reporting Page
 * @date 16/06/2023 - 17:29:27
 *
 * @returns
 */
const AdminHomePage: NextPageWithLayout = () => {
	return <PelaporanMadrasahMain />;
};

AdminHomePage.getLayout = (page) => {
	return (
		<AdminPusatLayout pageTitle="Progress Madrasah">{page}</AdminPusatLayout>
	);
};
export default AdminHomePage;
