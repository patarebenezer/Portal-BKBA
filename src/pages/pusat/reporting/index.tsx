import React from 'react';

import AdminPusatLayout from '@/components/layouts/admin-pusat/AdminPusatLayout';
import PelaporanProvinsiMain from '@/components/reporting/pelaporan-provinsi/PelaporanProvinsiMain';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Reporting Page - admin pusat
 * @date 16/06/2023 - 17:27:21
 *
 * @returns
 */
const AdminHomePage: NextPageWithLayout = () => {
	return <PelaporanProvinsiMain />;
};

AdminHomePage.getLayout = (page) => {
	return (
		<AdminPusatLayout pageTitle="Reporting Pusat">{page}</AdminPusatLayout>
	);
};
export default AdminHomePage;
