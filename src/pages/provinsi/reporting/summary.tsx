import React from 'react';

import AdminProvinsiLayout from '@/components/layouts/admin-provinsi/AdminProvinsiLayout';
import SummaryMain from '@/components/reporting/summary/SummaryMain';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Summary Reporting Page - admin provinsi
 * @date 16/06/2023 - 17:28:16
 *
 * @returns
 */
const AdminHomePage: NextPageWithLayout = () => {
	return <SummaryMain />;
};

AdminHomePage.getLayout = (page) => {
	return (
		<AdminProvinsiLayout pageTitle="Summary Reporting">
			{page}
		</AdminProvinsiLayout>
	);
};
export default AdminHomePage;
