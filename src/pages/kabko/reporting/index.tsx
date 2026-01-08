import React from 'react';

import AdminKabkoLayout from '@/components/layouts/admin-kabko/AdminKabkoLayout';
import PelaporanMadrasahMain from '@/components/reporting/pelaporan-madrasah/PelaporanMadrasahMain';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Reporting Page - admin kabko
 * @date 16/06/2023 - 17:26:15
 *
 * @returns
 */
const AdminHomePage: NextPageWithLayout = () => {
	return <PelaporanMadrasahMain />;
};

AdminHomePage.getLayout = (page) => {
	return (
		<AdminKabkoLayout pageTitle="Reporting Kab/Kota">{page}</AdminKabkoLayout>
	);
};
export default AdminHomePage;
