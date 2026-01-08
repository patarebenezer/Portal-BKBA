import React from 'react';

import DashboardMain from '@/components/dashboard/DashboardMain';
import AdminPusatLayout from '@/components/layouts/admin-pusat/AdminPusatLayout';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Dashboard Page - admin pusat
 * @date 16/06/2023 - 17:25:57
 *
 * @returns
 */
const AdminHomePage: NextPageWithLayout = () => {
	return <DashboardMain />;
};

AdminHomePage.getLayout = (page) => {
	return (
		<AdminPusatLayout pageTitle="Admin Pusat Dashboard">
			{page}
		</AdminPusatLayout>
	);
};
export default AdminHomePage;
