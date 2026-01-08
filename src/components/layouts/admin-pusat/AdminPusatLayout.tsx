import { useSession } from 'next-auth/react';
import * as React from 'react';
import { IoSchoolOutline } from 'react-icons/io5';
import { VscDashboard } from 'react-icons/vsc';

import BKBAAppLayout from '@/components/layouts/admins/AppLayout';
import Header from '@/components/layouts/admins/Header';
import Sidebars from '@/components/layouts/admins/Sidebar';

import { SidebarMenu } from '@/types/menus';

export interface AdminPusatLayoutProps {
	children: React.ReactNode;
	pageTitle?: string;
	overridePageTitle?: boolean;
}

const AdminPusatLayout: React.FC<AdminPusatLayoutProps> = ({
	children,
	pageTitle = 'Page',
	overridePageTitle,
}) => {
	const { data: sessionData } = useSession();
	const adminSidebarLinks: SidebarMenu[] = [
		{
			name: 'Dashboard',
			icon: VscDashboard,
			href: '/pusat',
			path: 'dashboard',
		},
		{
			name: 'Pelaporan Madrasah',
			icon: IoSchoolOutline,
			href: '/pusat/reporting',
			path: 'reporting',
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
			sidebar={<Sidebars sidebarLinks={adminSidebarLinks} />}
			pageTitle={pageTitle}
			overridePageTitle={overridePageTitle}
		>
			{children}
		</BKBAAppLayout>
	);
};

export default AdminPusatLayout;
