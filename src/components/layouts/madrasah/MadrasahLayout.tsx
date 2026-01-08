import { useSession } from 'next-auth/react';
import * as React from 'react';
import { BiBuildings, BiCheckShield } from 'react-icons/bi';
import { IoDocumentTextOutline } from 'react-icons/io5';

import BKBAAppLayout from '@/components/layouts/admins/AppLayout';
import Header from '@/components/layouts/admins/Header';
import Sidebar from '@/components/layouts/admins/Sidebar';

import { SidebarMenu } from '@/types/menus';

export interface MadrasahLayoutProps {
	children: React.ReactNode;
	pageTitle?: string;
	overridePageTitle?: boolean;
}

const MadrasahLayout: React.FC<MadrasahLayoutProps> = ({
	children,
	pageTitle = '~Page Title~',
	overridePageTitle,
}) => {
	const { data: sessionData } = useSession();
	const madrasahSidebarLinks: SidebarMenu[] = [
		{
			name: 'Realisasi BKBA',
			icon: IoDocumentTextOutline,
			href: '/madrasah',
			path: 'report',
		},
		{
			name: 'Safeguard',
			icon: BiCheckShield,
			path: 'safeguard',
			children: [
				{
					name: 'Bukti Kotak Aduan',
					href: '/madrasah/safeguard',
					path: 'kotak-aduan',
				},
				{
					name: 'Surat Tugas Pekerja Konstruksi',
					href: '/madrasah/safeguard/surat-tugas',
					path: 'surat-tugas',
				},
				{
					name: 'Brief Panduan K4 & Kode Etik',
					href: '/madrasah/safeguard/brief-panduan',
					path: 'brief-panduan',
				},
				{
					name: 'Identikasi & Monitoring Dampak Lingkungan & Sosial',
					href: '/madrasah/safeguard/identifikasi-monitoring',
					path: 'identifikasi-monitoring',
				},
				{
					name: 'Pengelolaan Sampah Elektronik (BKBA)',
					href: '/madrasah/safeguard/pengelolaan-sampah',
					path: 'pengelolaan-sampah',
				},
				{
					name: 'Kecelakaan Kerja',
					href: '/madrasah/safeguard/kecelakaan-kerja',
					path: 'kecelakaan-kerja',
				},
				{
					name: 'Aduan',
					href: '/madrasah/safeguard/aduan',
					path: 'aduan',
				},
			],
		},
		{
			name: 'Konstruksi',
			icon: BiBuildings,
			path: 'konstruksi',
			children: [
				{
					name: 'Materi',
					href: '/madrasah/konstruksi/materi',
					path: 'materi',
				},
				{
					name: 'Informasi Kegiatan Konstruksi',
					href: '/madrasah/konstruksi/kegiatan',
					path: 'kegiatan',
				},
				{
					name: 'Dokumen Perencanaan',
					href: '/madrasah/konstruksi/perencanaan',
					path: 'perencanaan',
				},
				{
					name: 'Foto',
					href: '/madrasah/konstruksi/foto',
					path: 'foto',
				},
			],
		},
	];
	return (
		<BKBAAppLayout
			header={<Header titleName={sessionData?.user?.nama_sekolah ?? ''} />}
			pageTitle={pageTitle}
			sidebar={<Sidebar sidebarLinks={madrasahSidebarLinks} />}
			overridePageTitle={overridePageTitle}
		>
			{children}
		</BKBAAppLayout>
	);
};

export default MadrasahLayout;
