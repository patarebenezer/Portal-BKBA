import { Table, TableContainer, Th, Thead, Tr } from '@chakra-ui/react';
import * as React from 'react';

import KecelakaanKerjaTableBody from '@/components/safeguard/kecelakaan-kerja/KecelakaanKerjaTableBody';

import { KecelakaanKerja } from '@/types/safeguard/kecelakaan-kerja/kecelakaanKerja';

export interface TableProps {
	kecelakaanKerjaData: KecelakaanKerja[];
}

/**
 * Table Main Kecelakaan kerja page
 * @date 06/06/2023 - 13:06:00
 *
 * @param {{ kecelakaanKerjaData: any; }} { kecelakaanKerjaData }
 * @returns {*}
 */
const TableUser: React.FC<TableProps> = ({ kecelakaanKerjaData }) => {
	const column: string[] = [
		'NO',
		'WAKTU KEJADIAN',
		'KATEGORI',
		'URAIAN KEJADIAN',
		'HARI KERJA HILANG',
		'TINDAK LANJUT',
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
					<KecelakaanKerjaTableBody kecelakaanKerjaData={kecelakaanKerjaData} />
				</Table>
			</TableContainer>
		</>
	);
};

export default TableUser;
