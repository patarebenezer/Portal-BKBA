import {
	Box,
	Button,
	Center,
	Flex,
	Grid,
	GridItem,
	Icon,
	Spinner,
	Text,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import React from 'react';
import { HiBadgeCheck } from 'react-icons/hi';
import {
	IoCloseCircle,
	IoDownloadOutline,
	IoReloadCircleSharp,
} from 'react-icons/io5';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import { initialFilterPemeriksa } from '@/store/pemeriksa';

import { getReportPengadaan } from '@/http/pemeriksa/fetch/getReportPengadaan';
import { useRencanaPengadaanDashboard } from '@/http/pemeriksa/hooks/useRencanaPengadaanDashboard';

const ChartBKBAReportProgress = dynamic(
	() => import('@/components/dashboard/ChartBKBAReportProgress'),
	{
		ssr: false,
	}
);

const ChartTotalBKBA = dynamic(
	() => import('@/components/dashboard/ChartTotalBKBA'),
	{
		ssr: false,
	}
);

const DashboardHome = () => {
	const { data: rencanaPengadaanDashboard, isLoading } =
		useRencanaPengadaanDashboard();
	const { data: sessionData } = useSession();
	const [isReportPengadaan, setIsReportPengadaan] = React.useState(false);
	const [_, setFilter] = useAtom(initialFilterPemeriksa);
	const { errorToast } = useClientToast();
	const router = useRouter();
	const role = sessionData?.user?.kode_role ?? '';
	const reportPage = role === 'admin' ? '/admin/report' : '/pemeriksa/report';

	const handleClickBelumMengisi = () => {
		setFilter((prev) => ({ ...prev, status_id: '1', page: 1 }));
		router.push(reportPage);
	};
	const handleClickSedangMengisi = () => {
		setFilter((prev) => ({ ...prev, status_id: '2', page: 1 }));
		router.push(reportPage);
	};
	const handleClickSelesaiPelaporan = () => {
		setFilter((prev) => ({ ...prev, status_id: '3', page: 1 }));
		router.push(reportPage);
	};

	const handleGetReportPengadaan = async () => {
		setIsReportPengadaan(true);
		const res = await getReportPengadaan();
		try {
			if (res) {
				const tempLink = document.createElement('a');
				tempLink.href = res.url || '';
				tempLink.target = 'blank';
				tempLink.click();
			} else {
				errorToast({
					title: 'gagal',
					description: 'Export laporan gagal',
				});
			}
		} catch (error) {
			errorToast({
				title: 'gagal',
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				description: (error as any).message,
			});
		} finally {
			setIsReportPengadaan(false);
		}
	};

	return (
		<Box as="section" m="30px" bg="white" borderRadius={6}>
			<Flex
				alignItems="center"
				justifyContent="space-between"
				flexDirection={['column', 'row']}
				w="full"
				mb={8}
			>
				<Text
					fontSize={{ base: '12px', md: '14px', lg: '16px' }}
					fontWeight={600}
				>
					Dashboard
				</Text>
				<Button
					fontSize={{ base: '10px', md: '14px', lg: '14px' }}
					fontWeight={500}
					color="white"
					borderColor="green.700"
					border="1px solid"
					bg="green.600"
					_hover={{ bg: 'green.700' }}
					h={{ base: '30px', md: '40px', lg: '40px' }}
					onClick={() => handleGetReportPengadaan()}
					isLoading={isReportPengadaan}
				>
					Export Status Laporan
					<Icon as={IoDownloadOutline} ml={2} boxSize={4} />
				</Button>
			</Flex>
			{isLoading ? (
				<Center h="200px">
					<Spinner />
				</Center>
			) : (
				<Grid
					h="200px"
					templateRows="repeat(2, 1fr)"
					templateColumns="repeat(6, 1fr)"
					gap={8}
				>
					<GridItem
						colSpan={3}
						border="1.5px solid"
						borderColor="gray.300"
						borderRadius="md"
					>
						<ChartBKBAReportProgress />
					</GridItem>
					<GridItem
						colSpan={3}
						border="1.5px solid"
						borderColor="gray.300"
						borderRadius="md"
					>
						<ChartTotalBKBA />
					</GridItem>
					<GridItem
						colSpan={2}
						border="1.5px solid"
						borderColor="gray.300"
						borderRadius="md"
						cursor="pointer"
						onClick={handleClickBelumMengisi}
					>
						<Box py="29px" px="39px" color="white" flexDir="column">
							<Icon as={IoCloseCircle} boxSize={6} color="red" />
							<Text color="gray.800" fontWeight="semibold" fontSize="28px">
								{rencanaPengadaanDashboard?.belum_mengisi}
							</Text>
							<Text
								color="gray.600"
								fontSize="sm"
								fontWeight="semibold"
								lineHeight="24px"
							>
								Belum Mengisi
							</Text>
							<Text color="gray.500" fontSize="xs" lineHeight="24px">
								{rencanaPengadaanDashboard?.belum_mengisi_percentage} dari total
								penerima BKBA belum mengisi
							</Text>
						</Box>
					</GridItem>
					<GridItem
						colSpan={2}
						border="1.5px solid"
						borderColor="gray.300"
						borderRadius="md"
						cursor="pointer"
						onClick={handleClickSedangMengisi}
					>
						<Box py="29px" px="39px" color="white" flexDir="column">
							<Icon as={IoReloadCircleSharp} boxSize={6} color="orange" />
							<Text color="gray.800" fontWeight="semibold" fontSize="28px">
								{rencanaPengadaanDashboard?.sedang_mengisi}
							</Text>
							<Text
								color="gray.600"
								fontSize="sm"
								fontWeight="semibold"
								lineHeight="24px"
							>
								Sedang Mengisi
							</Text>
							<Text color="gray.500" fontSize="xs" lineHeight="24px">
								{rencanaPengadaanDashboard?.sedang_mengisi_percentage} dari
								total penerima BKBA sedang mengisi
							</Text>
						</Box>
					</GridItem>
					<GridItem
						colSpan={2}
						border="1.5px solid"
						borderColor="gray.300"
						borderRadius="md"
						cursor="pointer"
						onClick={handleClickSelesaiPelaporan}
					>
						<Box py="29px" px="39px" color="white" flexDir="column">
							<Icon as={HiBadgeCheck} boxSize={6} color="green" />
							<Text color="gray.800" fontWeight="semibold" fontSize="28px">
								{rencanaPengadaanDashboard?.selesai_spj}
							</Text>
							<Text
								color="gray.600"
								fontSize="sm"
								fontWeight="semibold"
								lineHeight="24px"
							>
								Selesai Pelaporan
							</Text>
							<Text color="gray.500" fontSize="xs" lineHeight="24px">
								{rencanaPengadaanDashboard?.selesai_spj_percentage} dari total
								penerima BKBA selesai pelaporan
							</Text>
						</Box>
					</GridItem>
				</Grid>
			)}
		</Box>
	);
};

export default DashboardHome;
