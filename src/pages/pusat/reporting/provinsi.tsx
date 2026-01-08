import React from 'react';

import AdminPusatLayout from '@/components/layouts/admin-pusat/AdminPusatLayout';
import PelaporanKabkoMain from '@/components/reporting/pelaporan-kabko/PelaporanKabkoMain';

import { NextPageWithLayout } from '@/pages/page';

/**
 * Progress Reporting Page
 * @date 16/06/2023 - 17:29:38
 *
 * @returns
 */
const AdminHomePage: NextPageWithLayout = () => {
	return <PelaporanKabkoMain />;
};

AdminHomePage.getLayout = (page) => {
	return <AdminPusatLayout pageTitle="Progress Kabko">{page}</AdminPusatLayout>;
};
export default AdminHomePage;
