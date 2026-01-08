import {
	Box,
	Button,
	HStack,
	Switch,
	TableContainer,
	useDisclosure,
} from '@chakra-ui/react';
import * as React from 'react';

import PopupDeleteTahunAnggaran from '@/components/admin/year/PopupDeleteTahunAnggaran';

import { useTahunAnggaran } from '@/http/tahun/hooks/useGetTahunAnggaran';
import { usePatchTahunAnggaranDefault } from '@/http/tahun/hooks/usePatchTahunAnggaranDefault';

import { TahunAnggaran } from '@/types/tahun/tahunAnggaran';

export interface TableProps {
	tahunAnggaranData: TahunAnggaran[];
	onClickEdit: (tahun: TahunAnggaran) => void;
}

const TableTahunAnggaran: React.FC<TableProps> = ({
	tahunAnggaranData,
	onClickEdit,
}) => {
	const column: string[] = ['NO', 'TAHUN ANGGARAN', 'AKTIVASI', 'AKSI'];
	const popupDeleteTahunDisclosure = useDisclosure();
	const { refetch } = useTahunAnggaran();
	const [tahunItem, setTahunItem] = React.useState<TahunAnggaran | null>(null);

	const { mutate: setDefaultTahunAnggaran } = usePatchTahunAnggaranDefault();

	const handleSetDefault = (isActive: boolean, tahunId: number) => {
		return setDefaultTahunAnggaran(
			{ id: tahunId, isActive: isActive },
			{
				onSuccess: () => {
					refetch();
				},
			}
		);
	};

	const handlePopupDelete = (item: TahunAnggaran) => {
		setTahunItem(item);
		popupDeleteTahunDisclosure.onOpen();
	};

	return (
		<>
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
								<Box
									fontSize="sm"
									as="th"
									py="10px"
									key={Number(index)}
									color="white"
								>
									{col}
								</Box>
							))}
						</Box>
					</Box>
					<Box as="tbody">
						{tahunAnggaranData.length ? (
							tahunAnggaranData?.map((item, index) => (
								<Box
									as="tr"
									bg={index % 2 === 0 ? 'white' : 'gray.100'}
									fontSize="sm"
									key={Number(index)}
								>
									<Box as="td" p={3} textAlign="center">
										{index + 1}
									</Box>
									<Box as="td" p={3} textAlign="center">
										{item.tahun}
									</Box>
									<Box as="td" p={3} textAlign="center">
										<Switch
											colorScheme="green"
											size="md"
											isChecked={item.is_active}
											onChange={(e) =>
												handleSetDefault(e.target.checked, item.id)
											}
										/>
									</Box>
									<Box as="td" p={3}>
										<HStack justify="center">
											<Button
												size="xs"
												fontWeight="normal"
												borderRadius="base"
												bg="white"
												w="70px"
												border="1px solid"
												borderColor="gray.300"
												onClick={() => onClickEdit(item)}
											>
												Ubah
											</Button>
											<Button
												size="xs"
												fontWeight="normal"
												borderRadius="base"
												bg="white"
												w="70px"
												border="1px solid"
												borderColor="gray.300"
												onClick={() => handlePopupDelete(item)}
											>
												Hapus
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
			<PopupDeleteTahunAnggaran
				tahunItem={tahunItem}
				layoutDisclosure={popupDeleteTahunDisclosure}
			/>
		</>
	);
};

export default TableTahunAnggaran;
