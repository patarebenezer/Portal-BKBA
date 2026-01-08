import { Table, TableContainer, Th, Thead, Tr } from '@chakra-ui/react';
import * as React from 'react';

import PelaporanProvinsiTableBody from '@/components/reporting/pelaporan-provinsi/PelaporanProvinsiTableBody';

import { PelaporanProvinsi } from '@/types/reporting/provinsi/pelaporanProvinsi';
export interface PelaporanProvinsiTableProps {
	pelaporanProvinsiData: PelaporanProvinsi[];
}

/**
 * Table Main Kecelakaan kerja page
 * @date 06/06/2023 - 13:06:00
 *
 * @param {{ pelaporanProvinsiData: any; }} { pelaporanProvinsiData }
 * @returns {*}
 */
const PelaporanProvinsiTable: React.FC<PelaporanProvinsiTableProps> = ({
	pelaporanProvinsiData,
}) => {
	const column: string[] = [
		'NO',
		'PROVINSI',
		'BELUM',
		'PROSES',
		'SELESAI',
		'PROGRESS',
		'AKSI',
	];

	return (
		<>
			<TableContainer w="full">
				<Table width="full" borderTopLeftRadius="md">
					<Thead borderTopLeftRadius="md" bg="bkba.600">
						<Tr fontSize="xs">
							{column?.map((col, index) => (
								<Th
									py="10px"
									px={2}
									key={Number(index)}
									color="white"
									textAlign="center"
								>
									{col}
								</Th>
							))}
						</Tr>
					</Thead>
					<PelaporanProvinsiTableBody
						pelaporanProvinsiData={pelaporanProvinsiData}
					/>
				</Table>
			</TableContainer>
		</>
	);
};

export default PelaporanProvinsiTable;
