import {
	Box,
	Center,
	Flex,
	HStack,
	Icon,
	Input,
	InputGroup,
	InputRightElement,
	Spinner,
	Table,
	TableContainer,
	Tbody,
	Td,
	Text,
	Th,
	Thead,
	Tr,
} from '@chakra-ui/react';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';
import * as React from 'react';
import { GoCalendar } from 'react-icons/go';

import PopupPerencanaanFormButton from '@/components/konstruksi/perencanaan/popup/PopupPerencanaanFormButton';
import PopupPerencanaanViewButton from '@/components/konstruksi/perencanaan/popup/PopupPerencanaanViewButton';

import { useGetPerencanaan } from '@/http/perencanaan/hooks/useGetPerencanaan';

import { perencanaanTypes } from '@/types/perencanaan/perencanaanTypes';

export interface PerencanaanMainProps {}

/**
 * Main component - dokumen perencanaan page
 * @date 26/06/2023 - 11:51:21
 *
 * @returns {*}
 */
const PerencanaanMain: React.FC<PerencanaanMainProps> = () => {
	const column: string[] = ['NO', 'JENIS DOKUMEN', 'STATUS', 'AKSI'];
	const fieldItem = [
		{ name: 'Gambar', title: 'gambar' },
		{ name: 'Rencana Anggaran Biaya (RAB)', title: 'rab' },
		{ name: 'Dokumen Rencana Kerja (RKS)', title: 'rks' },
		{ name: 'Dokumen Kurvas Jadwal', title: 'kurvas_jadwal' },
		{ name: 'Analisa Kerusakan', title: 'analisa_kerusakan' },
	];

	const { data, isLoading } = useGetPerencanaan();

	if (isLoading) {
		return (
			<Center h="350px">
				<Spinner />
			</Center>
		);
	}
	const dataPerencanaan = fieldItem.map((item) => ({
		...item,
		status: data?.[`url_${item?.title}` as keyof perencanaanTypes]
			? 'Ada'
			: 'Tidak Ada',
		url_perencanaan: data
			? data[`url_${item?.title}` as keyof perencanaanTypes]
			: '',
	}));

	return (
		<Box m={{ base: 4, md: 8 }}>
			<Flex align="center" flexDirection={['column', 'row']}>
				<Text mr={4} fontSize="sm" fontWeight={500}>
					Tanggal Terakhir Unggah Perencanaan
				</Text>
				<InputGroup w="auto">
					<Input
						rounded="md"
						px={2}
						py={1}
						fontSize="sm"
						isDisabled
						value={
							data
								? format(
										parseISO(data?.updated_at ?? data?.created_at ?? ''),
										'd MMMM yyyy',
										{
											locale: id,
										}
								  )
								: ''
						}
						_disabled={{
							color: 'black',
						}}
						placeholder="Tanggal unggah perencanaan"
					/>
					<InputRightElement pointerEvents="none">
						<Icon as={GoCalendar} color="gray.300" boxSize={4} />
					</InputRightElement>
				</InputGroup>
			</Flex>
			<TableContainer mt={8} w={{ base: 'full', lg: '60%' }}>
				<Table borderColor="gray.900" fontSize="sm">
					<Thead
						bg="bkba.600"
						textAlign="center"
						color="white"
						fontWeight={600}
					>
						<Tr color="white">
							{column?.map((col, index) => (
								<Th
									key={Number(index)}
									color="white"
									textAlign={col === 'AKSI' ? 'center' : 'initial'}
								>
									{col}
								</Th>
							))}
						</Tr>
					</Thead>
					<Tbody fontWeight={500}>
						{dataPerencanaan.map((item, index) => (
							<Tr
								key={Number(index)}
								borderBottom="1.5px solid"
								borderColor="gray.300"
							>
								<Td>{index + 1}</Td>
								<Td>{item.name}</Td>
								<Td>{item.status}</Td>
								<Td textAlign="center">
									<HStack align="center" justify="center">
										{item?.url_perencanaan && (
											<PopupPerencanaanViewButton dataItem={item} />
										)}
										<PopupPerencanaanFormButton perencanaanItem={item} />
									</HStack>
								</Td>
							</Tr>
						))}
					</Tbody>
				</Table>
			</TableContainer>
		</Box>
	);
};

export default PerencanaanMain;
