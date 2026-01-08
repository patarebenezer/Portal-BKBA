import { HStack, Tbody, Td, Text, Tr } from '@chakra-ui/react';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';
import { useAtom } from 'jotai';
import * as React from 'react';

import PopupDeleteButton from '@/components/safeguard/kecelakaan-kerja/popup/PopupDeleteButton';
import PopupEditButton from '@/components/safeguard/kecelakaan-kerja/popup/PopupEditButton';

import { initialFilterKecelakaanKerja } from '@/store/safeguard/kecelakaanKerja';

import { KecelakaanKerja } from '@/types/safeguard/kecelakaan-kerja/kecelakaanKerja';

export interface TableBodyProps {
	kecelakaanKerjaData: KecelakaanKerja[];
}

/**
 * Table body - Kecelakaan kerja page
 * @date 06/06/2023 - 13:06:31
 *
 * @param {{ kecelakaanKerjaData: any; }} {
	kecelakaanKerjaData,
}
 * @returns {*}
 */
const KecelakaanKerjaTableBody: React.FC<TableBodyProps> = ({
	kecelakaanKerjaData,
}) => {
	const [filter] = useAtom(initialFilterKecelakaanKerja);

	const numberItem = () => {
		return (filter.page - 1) * filter.limit + 1;
	};

	return (
		<Tbody>
			{kecelakaanKerjaData?.length ? (
				kecelakaanKerjaData?.map((item, index) => (
					<Tr
						bg={index % 2 === 0 ? 'gray.100' : 'white'}
						fontSize="sm"
						key={Number(index)}
					>
						<Td w="4%" p={3} textAlign="center">
							{index + numberItem()}
						</Td>
						<Td p={3} textAlign="center">
							<Text whiteSpace="pre-wrap">
								{item?.waktu_kejadian
									? format(parseISO(item.waktu_kejadian), 'd MMMM yyyy HH:mm', {
											locale: id,
									  })
									: '-'}
							</Text>
						</Td>
						<Td p={3} textAlign="center">
							{item?.kategori}
						</Td>
						<Td p={3}>
							<Text whiteSpace="pre-wrap">{item?.kejadian}</Text>
						</Td>
						<Td p={3} textAlign="center">
							{item?.is_hari_kerja === 'ya' ? 'Ya' : 'Tidak'}
						</Td>
						<Td p={3}>
							<Text whiteSpace="pre-wrap">{item?.tindak_lanjut}</Text>
						</Td>
						<Td p={3}>
							<HStack justify="center">
								<PopupEditButton kecelakaanKerjaItem={item} />
								<PopupDeleteButton kecelakaanKerjaItem={item} />
							</HStack>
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

export default KecelakaanKerjaTableBody;
