import React from 'react';

import AdminPusatLayout from '@/components/layouts/admin-pusat/AdminPusatLayout';
import SummaryMain from '@/components/reporting/summary/SummaryMain';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Summary Reporting Page - admin pusat
 * @date 16/06/2023 - 17:28:32
 *
 * @returns
 */
const AdminHomePage: NextPageWithLayout = () => {
	return <SummaryMain />;
};

AdminHomePage.getLayout = (page) => {
	return (
		<AdminPusatLayout pageTitle="Summary Reporting">{page}</AdminPusatLayout>
	);
};
export default AdminHomePage;
