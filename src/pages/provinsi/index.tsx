import React from 'react';

import DashboardMain from '@/components/dashboard/DashboardMain';
import AdminProvinsiLayout from '@/components/layouts/admin-provinsi/AdminProvinsiLayout';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Dashboard Page - admin provinsi
 * @date 16/06/2023 - 17:25:39
 *
 * @returns
 */
const AdminHomePage: NextPageWithLayout = () => {
	return <DashboardMain />;
};

AdminHomePage.getLayout = (page) => {
	return (
		<AdminProvinsiLayout pageTitle="Admin Provinsi Dashboard">
			{page}
		</AdminProvinsiLayout>
	);
};
export default AdminHomePage;
