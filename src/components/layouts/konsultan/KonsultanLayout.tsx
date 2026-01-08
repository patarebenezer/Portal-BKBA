import { useSession } from 'next-auth/react';
import * as React from 'react';
import { IoFileTrayFullOutline } from 'react-icons/io5';

import BKBAAppLayout from '@/components/layouts/admins/AppLayout';
import Header from '@/components/layouts/admins/Header';
import Sidebar from '@/components/layouts/admins/Sidebar';

import { SidebarMenu } from '@/types/menus';
export interface KonsultanLayoutProps {
	children: React.ReactNode;
	pageTitle?: string;
	overridePageTitle?: boolean;
}

const KonsultanLayout: React.FC<KonsultanLayoutProps> = ({
	children,
	pageTitle = 'Page',
	overridePageTitle,
}) => {
	const { data: sessionData } = useSession();
	const konsultanSidebarLinks: SidebarMenu[] = [
		{
			name: 'BKBA Cianjur',
			icon: IoFileTrayFullOutline,
			href: '/konsultan',
			path: 'konsultan',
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
			sidebar={<Sidebar sidebarLinks={konsultanSidebarLinks} />}
			pageTitle={pageTitle}
			overridePageTitle={overridePageTitle}
		>
			{children}
		</BKBAAppLayout>
	);
};

export default KonsultanLayout;
