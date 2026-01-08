import { Box, Skeleton } from '@chakra-ui/react';
import * as React from 'react';

import { formatRupiah } from '@/util/formatCurrency';

import { Pengadaan } from '@/types/pengadaan/detailPangadaan';

export interface TableProps {
	pengadaanData: Pengadaan | null;
	isLoading: boolean;
}

const TableDetailPengadaan: React.FC<TableProps> = ({
	pengadaanData,
	isLoading,
}) => {
	const column: string[] = [
		'No',
		'Kegiatan',
		'Komponen biaya',
		'Satuan',
		'Harga Satuan',
		'Dana Realisasi',
	];

	const tBodies = pengadaanData?.data?.map((dataKegiatan, index) => {
		const dataRows = dataKegiatan?.data?.map(
			(detailKegiatanItem, detailKegiatanItemIndex) => {
				return (
					<Box
						as="tr"
						key={Number(detailKegiatanItemIndex)}
						bg={
							detailKegiatanItemIndex % 2 === 0 && !!dataKegiatan.data
								? 'gray.100'
								: 'white'
						}
						border="1.5px solid"
						borderColor="gray.300"
					>
						{detailKegiatanItemIndex === 0 && (
							<Box
								as="td"
								w="4%"
								textAlign="center"
								bg="white"
								rowSpan={
									Array.isArray(dataKegiatan.data)
										? dataKegiatan.data.length + 1
										: 1
								}
							>
								{index + 1}
							</Box>
						)}
						{detailKegiatanItemIndex === 0 && (
							<Box
								as="td"
								w="20%"
								bg="white"
								px={3}
								border="1.5px solid #CBD5E0"
								rowSpan={
									Array.isArray(dataKegiatan.data)
										? dataKegiatan.data.length + 1
										: 1
								}
							>
								{dataKegiatan.nama_kegiatan}
							</Box>
						)}
						<Box py={1.5} px={3} as="td" w="30%">
							{detailKegiatanItem.nama_komponen_biaya}
						</Box>
						<Box
							py={1.5}
							px={3}
							as="td"
							w="6%"
							border="1.5px solid #CBD5E0"
							textAlign="center"
						>
							{detailKegiatanItem.qty}
						</Box>
						<Box py={1.5} px={3} as="td" w="10%">
							{formatRupiah(Number(detailKegiatanItem.harga_satuan))}
						</Box>
						<Box py={1.5} px={3} as="td" w="10%" border="1.5px solid #CBD5E0">
							{formatRupiah(Number(detailKegiatanItem.dana_realisasi))}
						</Box>
					</Box>
				);
			}
		);
		return (
			<Box as="tbody" key={Number(index)}>
				{dataRows}
			</Box>
		);
	});

	return (
		<Skeleton isLoaded={!isLoading}>
			<Box marginBottom={4} width="full" bg="red" fontSize="small">
				<Box
					as="table"
					width="full"
					border="1.5px solid"
					borderColor="gray.300"
				>
					<Box as="thead" bg="bkba.600">
						<Box as="tr" fontSize="sm">
							{column?.map((col, index) => (
								<Box
									as="th"
									py="8px"
									border="1.5px solid #E5E7EB"
									key={Number(index)}
									color="white"
								>
									{col}
								</Box>
							))}
						</Box>
					</Box>
					{tBodies}
				</Box>
			</Box>
		</Skeleton>
	);
};

export default TableDetailPengadaan;
