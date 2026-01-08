import { useSession } from 'next-auth/react';
import * as React from 'react';
import { BiUser } from 'react-icons/bi';
import { IoSchoolOutline } from 'react-icons/io5';
import { RiSettings4Line } from 'react-icons/ri';
import { VscDashboard } from 'react-icons/vsc';

import BKBAAppLayout from '@/components/layouts/admins/AppLayout';
import Header from '@/components/layouts/admins/Header';
import Sidebars from '@/components/layouts/admins/Sidebar';

import { SidebarMenu } from '@/types/menus';

export interface AdminLayoutProps {
	children: React.ReactNode;
	pageTitle?: string;
	overridePageTitle?: boolean;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({
	children,
	pageTitle = 'Page',
	overridePageTitle,
}) => {
	const { data: sessionData } = useSession();
	const adminSidebarLinks: SidebarMenu[] = [
		{
			name: 'Dashboard',
			icon: VscDashboard,
			href: '/admin',
			path: 'dashboard',
		},
		{
			name: 'Pelaporan Madrasah',
			icon: IoSchoolOutline,
			href: '/admin/report',
			path: 'report',
		},
		{
			name: 'Pengaturan T.A.',
			icon: RiSettings4Line,
			href: '/admin/year-setting',
			path: 'year',
		},
		{
			name: 'Pengaturan Pengguna',
			icon: BiUser,
			href: '/admin/user-setting',
			path: 'user',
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

export default AdminLayout;
