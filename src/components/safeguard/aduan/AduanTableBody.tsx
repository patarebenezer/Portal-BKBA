import { Flex, Tbody, Td, Text, Tr, VStack } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';

import DownloadButton from '@/components/safeguard/aduan/popup/DownloadButton';
import EditButton from '@/components/safeguard/aduan/popup/EditButton';
import PopupDeleteButton from '@/components/safeguard/aduan/popup/PopupDeleteButton';
import PopupViewButton from '@/components/safeguard/aduan/popup/PopupViewButton';

import { initialFilterAduan } from '@/store/safeguard/aduan';

import { Aduan } from '@/types/safeguard/aduan/aduan';

export interface TableBodyProps {
	aduanData: Aduan[];
}

/**
 * Table body aduan page
 * @date 07/06/2023 - 09:42:07
 *
 * @param {{ aduanData: any; }} { aduanData }
 * @returns {*}
 */
const AduanTableBody: React.FC<TableBodyProps> = ({ aduanData }) => {
	const [filter] = useAtom(initialFilterAduan);

	const numberItem = () => {
		return (filter.page - 1) * filter.limit + 1;
	};

	return (
		<Tbody>
			{aduanData?.length ? (
				aduanData?.map((item, index) => (
					<Tr
						bg={index % 2 === 0 ? 'gray.100' : 'white'}
						fontSize="sm"
						key={Number(index)}
					>
						<Td w="4%" p={3} textAlign="center">
							{index + numberItem()}
						</Td>
						<Td p={3} w="10%" textAlign="center">
							<Text whiteSpace="pre-wrap">{item?.judul_aduan}</Text>
						</Td>
						<Td p={3}>
							<Text whiteSpace="pre-wrap">{item?.deskripsi_aduan}</Text>
						</Td>
						<Td p={3}>
							<VStack justify="center" spacing={0}>
								<Text>{item?.tujuan_aduan_relation?.nama}</Text>
								<Text>{item?.lingkup_aduan}</Text>
							</VStack>
						</Td>
						<Td p={3}>
							<Text whiteSpace="pre-wrap">{`${item?.alamat_madrasah}, ${item.nama_kabkota}, ${item.nama_provinsi}`}</Text>
						</Td>
						<Td p={3}>
							<VStack justify="center" spacing={0}>
								<Text>{item?.nama_pengadu}</Text>
								<Text textColor="gray.500">{item?.pekerjaan_pengadu}</Text>
								<Text textColor="gray.500">{item?.nomor_hp_pengadu}</Text>
							</VStack>
						</Td>
						<Td p={3} textAlign="center">
							{item?.lampiran_aduan ? (
								<PopupViewButton aduanItem={item} />
							) : (
								'-'
							)}
						</Td>
						<Td w="10%" p={3} gap={4} textAlign="center">
							<VStack justify="center" spacing={2}>
								<Flex flexDir="row" gap={2}>
									<EditButton aduanId={item?.id} />
									<PopupDeleteButton aduanItem={item} />
								</Flex>
								<DownloadButton aduanItem={item} />
							</VStack>
						</Td>
					</Tr>
				))
			) : (
				<Tr fontSize="sm">
					<Td colSpan={7} p={3} textAlign="center">
						Tidak ada data
					</Td>
				</Tr>
			)}
		</Tbody>
	);
};

export default AduanTableBody;
