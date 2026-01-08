import { useSession } from 'next-auth/react';
import * as React from 'react';
import { IoSchoolOutline } from 'react-icons/io5';
import { VscDashboard } from 'react-icons/vsc';

import BKBAAppLayout from '@/components/layouts/admins/AppLayout';
import Header from '@/components/layouts/admins/Header';
import Sidebars from '@/components/layouts/admins/Sidebar';

import { SidebarMenu } from '@/types/menus';

export interface AdminKabkoLayoutProps {
	children: React.ReactNode;
	pageTitle?: string;
	overridePageTitle?: boolean;
}

const AdminKabkoLayout: React.FC<AdminKabkoLayoutProps> = ({
	children,
	pageTitle = 'Page',
	overridePageTitle,
}) => {
	const { data: sessionData } = useSession();
	const adminSidebarLinks: SidebarMenu[] = [
		{
			name: 'Dashboard',
			icon: VscDashboard,
			href: '/kabko',
			path: 'dashboard',
		},
		{
			name: 'Pelaporan Madrasah',
			icon: IoSchoolOutline,
			href: '/kabko/reporting',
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

export default AdminKabkoLayout;
