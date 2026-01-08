import React from 'react';

import DashboardHome from '@/components/dashboard/DashboardHome';
import AdminLayout from '@/components/layouts/administrator/AdminLayout';

import { NextPageWithLayout } from '@/pages/page';

const AdminHomePage: NextPageWithLayout = () => {
	return <DashboardHome />;
};

AdminHomePage.getLayout = (page) => {
	return <AdminLayout pageTitle="Admin Dashboard">{page}</AdminLayout>;
};
export default AdminHomePage;
