import { useSession } from 'next-auth/react';
import * as React from 'react';
import { IoSchoolOutline } from 'react-icons/io5';
import { VscDashboard } from 'react-icons/vsc';

import BKBAAppLayout from '@/components/layouts/admins/AppLayout';
import Header from '@/components/layouts/admins/Header';
import Sidebar from '@/components/layouts/admins/Sidebar';

import { SidebarMenu } from '@/types/menus';
export interface PemeriksaLayoutProps {
	children: React.ReactNode;
	pageTitle?: string;
	overridePageTitle?: boolean;
}

const PemeriksaLayout: React.FC<PemeriksaLayoutProps> = ({
	children,
	pageTitle = 'Page',
	overridePageTitle,
}) => {
	const { data: sessionData } = useSession();
	const pemeriksaSidebarLinks: SidebarMenu[] = [
		{
			name: 'Dashboard',
			icon: VscDashboard,
			href: '/pemeriksa',
			path: 'dashboard',
		},
		{
			name: 'Pelaporan Madrasah',
			icon: IoSchoolOutline,
			href: '/pemeriksa/report',
			path: 'report',
		},
	];
	return (
		<BKBAAppLayout
			header={
				<Header
					showToggle={true}
					descName={sessionData?.user?.nama_role ?? ''}
				/>
			}
			sidebar={<Sidebar sidebarLinks={pemeriksaSidebarLinks} />}
			pageTitle={pageTitle}
			overridePageTitle={overridePageTitle}
		>
			{children}
		</BKBAAppLayout>
	);
};

export default PemeriksaLayout;
