import { Table, TableContainer, Th, Thead, Tr } from '@chakra-ui/react';
import * as React from 'react';

import PelaporanMadrasahTableBody from '@/components/reporting/pelaporan-madrasah/PelaporanMadrasahTableBody';

import { PelaporanMadrasah } from '@/types/reporting/madrasah/pelaporanMadrasah';
export interface PelaporanMadrasahTableProps {
	pelaporanMadrasahData: PelaporanMadrasah[];
}

/**
 * Table header - pelaporan madrasah
 * @date 06/06/2023 - 13:06:00
 *
 * @param {{ pelaporanMadrasahData: any; }} { pelaporanMadrasahData }
 * @returns {*}
 */
const PelaporanMadrasahTable: React.FC<PelaporanMadrasahTableProps> = ({
	pelaporanMadrasahData,
}) => {
	const column: string[] = [
		'NO',
		'NSM',
		'NAMA MADRASAH',
		'JENJANG',
		'STATUS PELAPORAN',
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
					<PelaporanMadrasahTableBody
						pelaporanMadrasahData={pelaporanMadrasahData}
					/>
				</Table>
			</TableContainer>
		</>
	);
};

export default PelaporanMadrasahTable;
