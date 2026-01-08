import {
	Button,
	HStack,
	Icon,
	Table,
	TableContainer,
	Tbody,
	Td,
	Th,
	Thead,
	Tr,
} from '@chakra-ui/react';
import * as React from 'react';
import { FiDownload } from 'react-icons/fi';
import { IoEyeOutline } from 'react-icons/io5';

export interface TableMateriProps {}
/**
 * Table component - Table Materi Konstruksi page
 * @date 05/07/2023 - 13:51:21
 *
 * @returns {*}
 */
const TableMateri: React.FC<TableMateriProps> = () => {
	const column: string[] = ['NO', 'JENIS FORMAT', 'AKSI'];
	const fieldItem = [
		{ name: 'Format Rencana Anggaran Biaya (RAB)', title: 'rab' },
		{ name: 'Format Rencana Kerja dan Syarat-syarat (RKS)', title: 'rks' },
		{ name: 'Format Analisa Kerusakan', title: 'analisa_kerusakan' },
		{ name: 'Format Kop Gambar', title: 'kop_gambar' },
	];
	return (
		<TableContainer mt={2} w={{ base: 'full' }}>
			<Table borderColor="gray.900" fontSize="sm">
				<Thead bg="bkba.600" textAlign="center" color="white" fontWeight={600}>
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
					{fieldItem.map((item, index) => (
						<Tr
							key={Number(index)}
							borderBottom="1.5px solid"
							borderColor="gray.300"
						>
							<Td>{index + 1}</Td>
							<Td>{item.name}</Td>
							<Td textAlign="center">
								<HStack align="center" justify="center">
									<Button
										size="sm"
										border="1px solid"
										borderColor="gray.300"
										bg="white"
										fontWeight={500}
										rightIcon={
											<Icon as={IoEyeOutline} color="gray.600" fontSize={16} />
										}
									>
										Lihat
									</Button>
									<Button
										size="sm"
										border="1px solid"
										borderColor="gray.300"
										bg="white"
										fontWeight={500}
										rightIcon={
											<Icon as={FiDownload} color="gray.600" fontSize={16} />
										}
									>
										Unduh
									</Button>
								</HStack>
							</Td>
						</Tr>
					))}
				</Tbody>
			</Table>
		</TableContainer>
	);
};

export default TableMateri;
