import React from 'react';

import AdminProvinsiLayout from '@/components/layouts/admin-provinsi/AdminProvinsiLayout';
import PelaporanKabkoMain from '@/components/reporting/pelaporan-kabko/PelaporanKabkoMain';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Reporting Page - admin provinsi
 * @date 16/06/2023 - 17:26:59
 *
 * @returns
 */
const AdminHomePage: NextPageWithLayout = () => {
	return <PelaporanKabkoMain />;
};

AdminHomePage.getLayout = (page) => {
	return (
		<AdminProvinsiLayout pageTitle="Reporting Provinsi">
			{page}
		</AdminProvinsiLayout>
	);
};
export default AdminHomePage;
