import React from 'react';

import DashboardMain from '@/components/dashboard/DashboardMain';
import AdminKabkoLayout from '@/components/layouts/admin-kabko/AdminKabkoLayout';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Dashboard Page - admin kabko
 * @date 16/06/2023 - 17:24:28
 *
 * @returns
 */
const AdminHomePage: NextPageWithLayout = () => {
	return <DashboardMain />;
};

AdminHomePage.getLayout = (page) => {
	return (
		<AdminKabkoLayout pageTitle="Admin Kab/Kota Dashboard">
			{page}
		</AdminKabkoLayout>
	);
};
export default AdminHomePage;
