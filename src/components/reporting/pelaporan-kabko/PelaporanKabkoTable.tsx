import { Table, TableContainer, Th, Thead, Tr } from '@chakra-ui/react';
import * as React from 'react';

import PelaporanKabkoTableBody from '@/components/reporting/pelaporan-kabko/PelaporanKabkoTableBody';

import { PelaporanKabko } from '@/types/reporting/kabko/pelaporanKabko';
export interface PelaporanKabkoTableProps {
	pelaporanKabkoData: PelaporanKabko[];
}

/**
 * Table header - pelaporan kabko
 * @date 06/06/2023 - 13:06:00
 *
 * @param {{ pelaporanKabkoData: any; }} { pelaporanKabkoData }
 * @returns {*}
 */
const PelaporanKabkoTable: React.FC<PelaporanKabkoTableProps> = ({
	pelaporanKabkoData,
}) => {
	const column: string[] = [
		'NO',
		'KABUPATEN/KOTA',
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
					<PelaporanKabkoTableBody pelaporanKabkoData={pelaporanKabkoData} />
				</Table>
			</TableContainer>
		</>
	);
};

export default PelaporanKabkoTable;
