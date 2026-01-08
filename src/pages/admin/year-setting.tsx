import {
	Box,
	Button,
	Center,
	Flex,
	Icon,
	Spinner,
	Text,
	useDisclosure,
} from '@chakra-ui/react';
import React from 'react';
import { BiPlusCircle } from 'react-icons/bi';

import PopupTahunAnggaran from '@/components/admin/year/PopupTahunAnggaran';
import TableTahunAnggaran from '@/components/admin/year/TableTahunAnggaran';
import AdminLayout from '@/components/layouts/administrator/AdminLayout';

import { useTahunAnggaran } from '@/http/tahun/hooks/useGetTahunAnggaran';
import { NextPageWithLayout } from '@/pages/page';

import { TahunAnggaran } from '@/types/tahun/tahunAnggaran';

const AdminHomePage: NextPageWithLayout = () => {
	const { data: tahunAnggaranData, isLoading } = useTahunAnggaran();
	const [tahunAnggaran, setTahunAnggaran] = React.useState<number | null>(null);
	const [tahunId, setTahunId] = React.useState<number | null>(null);
	const popupTahunDisclosure = useDisclosure();

	const handleEditTahunAnggaran = (item: TahunAnggaran) => {
		setTahunAnggaran(item.tahun);
		setTahunId(item.id);
		popupTahunDisclosure.onOpen();
	};

	const handleAddTahunAnggaran = () => {
		setTahunAnggaran(null);
		setTahunId(null);
		popupTahunDisclosure.onOpen();
	};

	const sortedTahunAnggaranData = tahunAnggaranData?.sort((a, b) => {
		if (a.tahun < b.tahun) {
			return 1;
		}
		if (a.tahun > b.tahun) {
			return -1;
		}
		return 0;
	});
	return (
		<Box as="section" m="30px" bg="white" w="60%" borderRadius={6}>
			<Flex
				alignItems="center"
				justifyContent="space-between"
				flexDirection={['column', 'row']}
				w="full"
				mb={5}
			>
				<Text
					fontSize={{ base: '12px', md: '14px', lg: '16px' }}
					fontWeight={600}
				>
					Pengaturan Tahun Anggaran
				</Text>
				<Button
					fontSize={{ base: '10px', md: '14px', lg: '14px' }}
					fontWeight={500}
					color="white"
					borderColor="blue.700"
					border="1px solid"
					bg="blue.600"
					_hover={{ bg: 'blue.700' }}
					h={{ base: '30px', md: '40px', lg: '40px' }}
					onClick={handleAddTahunAnggaran}
				>
					Tambah Baru
					<Icon as={BiPlusCircle} ml={2} />
				</Button>
			</Flex>
			{isLoading ? (
				<Center h="350px">
					<Spinner />
				</Center>
			) : (
				<TableTahunAnggaran
					onClickEdit={(tahunAnggaranItem) =>
						handleEditTahunAnggaran(tahunAnggaranItem)
					}
					tahunAnggaranData={sortedTahunAnggaranData || []}
				/>
			)}
			<PopupTahunAnggaran
				layoutDisclosure={popupTahunDisclosure}
				tahun={tahunAnggaran}
				tahunId={tahunId}
			/>
		</Box>
	);
};

AdminHomePage.getLayout = (page) => {
	return <AdminLayout pageTitle="Budget Year Setting">{page}</AdminLayout>;
};
export default AdminHomePage;
