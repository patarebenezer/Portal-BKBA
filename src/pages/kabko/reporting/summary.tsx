import React from 'react';

import AdminKabkoLayout from '@/components/layouts/admin-kabko/AdminKabkoLayout';
import SummaryMain from '@/components/reporting/summary/SummaryMain';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Summary Reporting Page - admin kabko
 * @date 16/06/2023 - 17:27:49
 *
 * @returns
 */
const AdminHomePage: NextPageWithLayout = () => {
	return <SummaryMain />;
};

AdminHomePage.getLayout = (page) => {
	return (
		<AdminKabkoLayout pageTitle="Summary Reporting">{page}</AdminKabkoLayout>
	);
};
export default AdminHomePage;
