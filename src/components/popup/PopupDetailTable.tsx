import {
	Box,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	Text,
	UseDisclosureReturn,
} from '@chakra-ui/react';
import { ColumnDef } from '@tanstack/react-table';
import * as React from 'react';

import TableDetailPengadaan from '@/components/table/TableDetail';

import { usePengadaanDetail } from '@/http/pengadaan/hooks/usePengadaanDetail';

import { PengadaanSync } from '@/types/pengadaan/pengadaan-sync';

export interface PopupDetailTableProps {
	nama_komponen: string;
	layoutDisclosure: UseDisclosureReturn;
	nsm: string;
	komponen_id: number;
}

const PopupDetailTable: React.FC<PopupDetailTableProps> = ({
	nama_komponen,
	layoutDisclosure,
	nsm,
	komponen_id,
}) => {
	const {
		data: pengadaanDetail,
		refetch: refecthDetail,
		isLoading: loadingPopupTable,
	} = usePengadaanDetail({
		nsm,
		komponen_id,
	});

	React.useEffect(() => {
		refecthDetail();
	}, [layoutDisclosure.isOpen, refecthDetail]);

	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const column = React.useMemo<ColumnDef<PengadaanSync>[]>(
		() => [
			{
				header: 'No',
				accessorKey: 'no',
				cell: ({ row }) => {
					return <Box>{row.index + 1}</Box>;
				},
			},
			{
				header: 'Kegiatan',
				accessorKey: 'nama_kegiatan',
				cell: ({ row }) => {
					const dataKegiatan = row.original.data;
					const namaKegiatan = dataKegiatan?.map((it) => it.nama_kegiatan);
					return <Box textAlign="left">{namaKegiatan}</Box>;
				},
			},
			{
				header: 'Komponen Biaya',
				accessorKey: 'nama_komponen_biaya',
				cell: () => {
					return <Box textAlign="left"></Box>;
				},
			},
		],
		[]
	);
	return (
		<Modal
			isOpen={layoutDisclosure.isOpen}
			onClose={layoutDisclosure.onClose}
			size="6xl"
			scrollBehavior="inside"
		>
			<ModalOverlay />
			<ModalContent>
				<ModalHeader>
					<Text fontSize="16px" fontWeight={700}>
						{nama_komponen}
					</Text>
				</ModalHeader>
				<ModalCloseButton />
				<ModalBody>
					<TableDetailPengadaan
						pengadaanData={pengadaanDetail ?? {}}
						isLoading={loadingPopupTable}
					/>
				</ModalBody>
			</ModalContent>
		</Modal>
	);
};

export default PopupDetailTable;
