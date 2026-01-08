import { Table, TableContainer, Th, Thead, Tr } from '@chakra-ui/react';
import * as React from 'react';

import AduanTableBody from '@/components/safeguard/aduan/AduanTableBody';

import { Aduan } from '@/types/safeguard/aduan/aduan';

export interface TableProps {
	aduanData: Aduan[];
}

/**
 * Table aduan data
 * @date 07/06/2023 - 09:41:05
 *
 * @param {{ aduanData: any; }} { aduanData }
 * @returns {*}
 */
const TableUser: React.FC<TableProps> = ({ aduanData }) => {
	const column: string[] = [
		'NO',
		'JUDUL PENGADUAN',
		'DESKRIPSI PENGADUAN',
		'LINGKUP',
		'LOKASI MADRASAH',
		'PELAPOR',
		'LAMPIRAN',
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
									textAlign="center"
									px={2}
									key={Number(index)}
									color="white"
								>
									{col}
								</Th>
							))}
						</Tr>
					</Thead>
					<AduanTableBody aduanData={aduanData} />
				</Table>
			</TableContainer>
		</>
	);
};

export default TableUser;
