import { Box, Button, HStack, TableContainer, Text } from '@chakra-ui/react';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';
import { useAtom } from 'jotai';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import * as React from 'react';
import { IoDownloadOutline, IoEyeOutline } from 'react-icons/io5';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import { initialFilterPemeriksa } from '@/store/pemeriksa';

import { getLaporanPDF } from '@/http/pemeriksa/fetch/getLaporanPDF';
import { toCapitalize } from '@/util/convertText';

import { AllRencanaPengadaan } from '@/types/pemeriksa/allRencanaPengadaan';
export interface TableProps {
	rencanaPengadaanData: AllRencanaPengadaan[];
}

const TableRencanaPengadaan: React.FC<TableProps> = ({
	rencanaPengadaanData,
}) => {
	const { errorToast } = useClientToast();
	const [isLoadingPdf, setIsLoadingPdf] = React.useState<boolean[]>([]);
	const { data: sessionData } = useSession();
	const role = sessionData?.user?.kode_role;
	const [filter] = useAtom(initialFilterPemeriksa);

	const column: string[] = [
		'No',
		'NSM',
		'Nama Madrasah',
		'Jenjang',
		'Kabupaten/Kota',
		'Provinsi',
		'Jenis Bantuan',
		'Status Pelaporan',
		'Tanggal Pelaporan',
		'Aksi',
	];
	const router = useRouter();
	const statusSpj = (item?: number) => {
		switch (item) {
			case 1:
				return (
					<Text
						bg="red.100"
						color="red.500"
						borderRadius="full"
						fontSize="xs"
						fontWeight="semibold"
						px={2}
					>
						Belum Mengisi
					</Text>
				);
			case 2:
				return (
					<Text
						bg="orange.100"
						color="orange.400"
						borderRadius="full"
						fontSize="xs"
						fontWeight="semibold"
						px={2}
					>
						Sedang Mengisi
					</Text>
				);
			default:
				return (
					<Text
						bg="green.100"
						color="green.700"
						borderRadius="full"
						fontSize="xs"
						fontWeight="semibold"
						px={2}
					>
						Selesai Mengisi
					</Text>
				);
		}
	};

	const numberItem = () => {
		return (filter.page - 1) * filter.limit + 1;
	};

	const handleDownloadPdf = async (nsm: string, id: number) => {
		const loadingPdf = isLoadingPdf.slice();
		loadingPdf[id] = true;
		setIsLoadingPdf(loadingPdf);
		const res = await getLaporanPDF({ params: { nsm } });
		try {
			if (res) {
				const tempLink = document.createElement('a');
				tempLink.href = res.url || '';
				tempLink.target = 'blank';
				tempLink.click();
			} else {
				errorToast({
					title: 'gagal',
					description: 'Unduh laporan gagal',
				});
			}
		} catch (error) {
			errorToast({
				title: 'gagal',
				// eslint-disable-next-line @typescript-eslint/no-explicit-any
				description: (error as any).message,
			});
		} finally {
			const loadingPdf = isLoadingPdf.slice();
			loadingPdf[id] = false;
			setIsLoadingPdf(loadingPdf);
		}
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
					{rencanaPengadaanData.length ? (
						rencanaPengadaanData?.map((item, index) => (
							<Box
								as="tr"
								bg={index % 2 === 0 ? 'white' : 'gray.100'}
								fontSize="sm"
								key={Number(index)}
							>
								<Box as="td" p={3} textAlign="center">
									{index + numberItem()}
								</Box>
								<Box as="td" p={3}>
									{item.nsm}
								</Box>
								<Box as="td" p={3}>
									{toCapitalize(item.nama_madrasah)}
								</Box>
								<Box as="td" p={3} textAlign="center">
									{item.jenjang?.toUpperCase()}
								</Box>
								<Box as="td" p={3}>
									{toCapitalize(item.nama_kab)}
								</Box>
								<Box as="td" p={3}>
									{toCapitalize(item.nama_prov)}
								</Box>
								<Box as="td" p={3}>
									{toCapitalize(item.jenis_bantuan, true)}
								</Box>
								<Box as="td" p={3} textAlign="center">
									{statusSpj(item.status_id)}
								</Box>
								<Box as="td" p={3} textAlign="center">
									{!!item.submited_at && item.status_id === 3
										? format(parseISO(item.submited_at || ''), 'd MMMM yyyy', {
												locale: id,
										  })
										: '-'}
								</Box>
								<Box as="td" p={3}>
									<HStack justify="center">
										<Button
											rightIcon={<IoEyeOutline />}
											size="xs"
											disabled={item.status_id === 1}
											fontWeight="normal"
											borderRadius="base"
											bg="white"
											border="1px solid"
											borderColor="gray.300"
											onClick={() => router.push(`/${role}/report/${item.nsm}`)}
										>
											Lihat
										</Button>
										<Button
											rightIcon={<IoDownloadOutline />}
											id={index.toString()}
											size="xs"
											disabled={item.status_id !== 3}
											fontWeight="normal"
											borderRadius="base"
											bg="white"
											border="1px solid"
											borderColor="gray.300"
											isLoading={isLoadingPdf[item?.id ?? 0]}
											onClick={() =>
												handleDownloadPdf(item?.nsm ?? '', item?.id ?? 0)
											}
										>
											Unduh
										</Button>
									</HStack>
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

export default TableRencanaPengadaan;
