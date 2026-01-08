import React from 'react';

import MadrasahLayout from '@/components/layouts/madrasah/MadrasahLayout';
import MadrasahHome from '@/components/madrasah/MadrasahHome';

import { NextPageWithLayout } from '@/pages/page';

const MadrasahReportPage: NextPageWithLayout = () => {
	return <MadrasahHome />;
};

MadrasahReportPage.getLayout = (page) => {
	return <MadrasahLayout pageTitle="Madrasah">{page}</MadrasahLayout>;
};
export default MadrasahReportPage;
