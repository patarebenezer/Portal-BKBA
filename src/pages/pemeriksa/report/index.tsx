import {
	Box,
	Button,
	Center,
	Flex,
	Icon,
	Input,
	InputGroup,
	InputRightElement,
	Select,
	Spinner,
	Text,
	useDisclosure,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React from 'react';
import { GrPowerReset } from 'react-icons/gr';
import { HiSearch } from 'react-icons/hi';
import { IoFilter } from 'react-icons/io5';
import { useDebounce } from 'react-use';

import PemeriksaLayout from '@/components/layouts/pemeriksa/PemeriksaLayout';
import PaginationPelaporan from '@/components/pemeriksa/PaginationPelaporan';
import TablePelaporan from '@/components/pemeriksa/TablePelaporan';
import PopupFilter from '@/components/popup/PopupFilter';

import {
	initialFilterPemeriksa,
	tempSelectedFilterKabKota,
} from '@/store/pemeriksa';

import { useAllRencanaPengadaan } from '@/http/pemeriksa/hooks/useAllRencanaPengadaan';
import { useTahunAnggaran } from '@/http/tahun/hooks/useGetTahunAnggaran';
import { NextPageWithLayout } from '@/pages/page';
const PemeriksaReportPage: NextPageWithLayout = () => {
	const [filter, setFilter] = useAtom(initialFilterPemeriksa);
	const [_, setSelectedKabKota] = useAtom(tempSelectedFilterKabKota);
	const [search, setSearch] = React.useState<string>('');
	const filterDisclosure = useDisclosure();
	const { data: rencanaPengadaanData, isLoading } =
		useAllRencanaPengadaan(filter);
	const { data: tahunAnggaranData } = useTahunAnggaran();
	const sortedTahunAnggaranData = tahunAnggaranData?.sort((a, b) =>
		a.tahun > b.tahun ? -1 : 1
	);

	const isFilter =
		filter?.jenjang?.length || filter?.kab?.length || filter?.prov?.length;

	useDebounce(
		() => {
			setFilter((prev) => ({ ...prev, search: search, page: 1 }));
		},
		1000,
		[search]
	);

	const handleResetFilter = () => {
		setFilter(initialFilterPemeriksa.init);
		setSelectedKabKota([]);
		setSearch('');
	};

	return (
		<Box as="section" w="auto" m="30px" bg="white" borderRadius={6}>
			<Flex alignItems="center" w="auto" justifyContent="space-between" mb={4}>
				<Text
					fontSize={{ base: '12px', md: '14px', lg: '16px' }}
					fontWeight={600}
				>
					Pelaporan Madrasah
				</Text>
				<Flex
					gap={4}
					justify="center"
					alignItems="flex-start"
					flexDirection={{
						base: 'column',
						sm: 'column',
						lg: 'row',
						xl: 'row',
					}}
				>
					<Box>
						<InputGroup>
							<Input
								className="Input"
								bg="white"
								fontSize="sm"
								value={search}
								onChange={(e) => setSearch(e.target.value)}
								w={{ base: 'auto', lg: '300px' }}
								variant="outline"
								_placeholder={{
									color: 'gray',
								}}
								placeholder="Cari NSM/ Nama Madrasah"
							/>
							<InputRightElement pointerEvents="none">
								<Icon as={HiSearch} color="gray.500" boxSize={5} />
							</InputRightElement>
						</InputGroup>
					</Box>
					<Select
						fontSize="sm"
						w="180px"
						value={filter.status_id}
						id="status"
						placeholder="Status Pengisian"
						onChange={(e) =>
							setFilter((prev) => ({ ...prev, status_id: e.target.value }))
						}
					>
						<option value="1">Belum Mengisi</option>
						<option value="2">Sedang Mengisi</option>
						<option value="3">Selesai Mengisi</option>
					</Select>
					<Select
						fontSize="sm"
						w="120px"
						value={filter.tahun}
						id="tahun"
						placeholder="Pilih Tahun"
						onChange={(e) =>
							setFilter((prev) => ({ ...prev, tahun: e.target.value }))
						}
					>
						{sortedTahunAnggaranData
							?.filter((item) => item.is_active)
							.map((tahunItem, index) => {
								return (
									<option key={Number(index)} value={tahunItem.tahun}>
										{tahunItem.tahun}
									</option>
								);
							})}
					</Select>
					<Box>
						<Button
							rightIcon={<IoFilter />}
							color={isFilter ? 'green.600' : 'gray.700'}
							variant="outline"
							fontWeight="normal"
							fontSize="sm"
							onClick={filterDisclosure.onOpen}
						>
							Filter
						</Button>
					</Box>
					<Button
						rightIcon={<GrPowerReset />}
						colorScheme="gray"
						variant="outline"
						fontWeight="normal"
						fontSize="sm"
						onClick={handleResetFilter}
					>
						Reset
					</Button>
				</Flex>
			</Flex>
			{isLoading ? (
				<Center h="350px">
					<Spinner />
				</Center>
			) : (
				<>
					{/* table */}
					<TablePelaporan
						rencanaPengadaanData={rencanaPengadaanData?.data || []}
					/>
					{/* pagination */}
					<Box py={4}>
						<PaginationPelaporan
							paginationData={rencanaPengadaanData?.meta || {}}
						/>
					</Box>
				</>
			)}
			<PopupFilter filterDisclosure={filterDisclosure} />
		</Box>
	);
};

PemeriksaReportPage.getLayout = (page) => {
	return <PemeriksaLayout pageTitle="Pemeriksa Report">{page}</PemeriksaLayout>;
};
export default PemeriksaReportPage;
