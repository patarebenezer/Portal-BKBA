import { Box, Link, TableContainer } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';

import { konsultanFilterAtom } from '@/store/konsultan';

import { toCapitalize } from '@/util/convertText';

import { AllMadrasahCianjur } from '@/types/konsultan/allMadrasahCianjur';
export interface TableProps {
	madrasahCianjurData: AllMadrasahCianjur[];
}

const TablePelaporan: React.FC<TableProps> = ({ madrasahCianjurData }) => {
	const [filter] = useAtom(konsultanFilterAtom);

	const column: string[] = [
		'No',
		'NSM',
		'Madrasah',
		'Konsultan Pendamping',
		'Jenjang',
		'Kecamatan',
		'Kelurahan',
		'Aksi',
	];

	const numberItem = () => {
		return (filter.page - 1) * filter.limit + 1;
	};

	return (
		<TableContainer
			w="full"
			borderTopLeftRadius="md"
			borderTopRightRadius="md"
			border="1.5px solid"
			borderColor="gray.300"
		>
			<Box as="table" width="full" borderTopLeftRadius="md">
				<Box as="thead" borderTopLeftRadius="md" bg="bkba.600">
					<Box as="tr" fontSize="sm">
						{column?.map((col, index) => (
							<Box as="th" px="6px" py="10px" key={Number(index)} color="white">
								{col}
							</Box>
						))}
					</Box>
				</Box>
				<Box as="tbody">
					{madrasahCianjurData.length ? (
						madrasahCianjurData?.map((item, index) => (
							<Box
								as="tr"
								bg={index % 2 === 0 ? 'white' : 'gray.100'}
								fontSize="sm"
								key={Number(index)}
							>
								<Box as="td" p={3} textAlign="center">
									{index + numberItem()}
								</Box>
								<Box as="td" p={3} textAlign="center">
									{item.nsm}
								</Box>
								<Box as="td" p={3} textAlign="left">
									{item.nama_madrasah}
								</Box>
								<Box as="td" p={3} textAlign="left">
									{toCapitalize(item.nama_konsultan)}
								</Box>
								<Box as="td" p={3} textAlign="center">
									{item.jenjang}
								</Box>
								<Box as="td" p={3} textAlign="left">
									{item.kecamatan}
								</Box>
								<Box as="td" p={3} textAlign="left">
									{item.kelurahan}
								</Box>
								<Box as="td" p={3} textAlign="center">
									<Link
										isExternal
										href={item.link_url_dokumen}
										color="green.700"
									>
										Detail
									</Link>
								</Box>
							</Box>
						))
					) : (
						<Box as="tr" fontSize="sm">
							<Box as="td" colSpan={column.length} p={3} textAlign="center">
								Data tidak ditemukan
							</Box>
						</Box>
					)}
				</Box>
			</Box>
		</TableContainer>
	);
};

export default TablePelaporan;
