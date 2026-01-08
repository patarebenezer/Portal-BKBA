import React from 'react';

import AdminProvinsiLayout from '@/components/layouts/admin-provinsi/AdminProvinsiLayout';
import PelaporanMadrasahMain from '@/components/reporting/pelaporan-madrasah/PelaporanMadrasahMain';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Progress Reporting Page
 * @date 16/06/2023 - 17:28:44
 *
 * @returns
 */
const AdminHomePage: NextPageWithLayout = () => {
	return <PelaporanMadrasahMain />;
};

AdminHomePage.getLayout = (page) => {
	return (
		<AdminProvinsiLayout pageTitle="Progress Madrasah">
			{page}
		</AdminProvinsiLayout>
	);
};
export default AdminHomePage;
