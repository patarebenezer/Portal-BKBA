import { HStack, Stack, Text, VStack } from '@chakra-ui/react';
import * as React from 'react';

import { PengelolaanSampah } from '@/types/safeguard/pengelolaan-sampah/pengelolaanSampah';
export interface PengelolaanSampahProps {
	pengelolaanItem?: PengelolaanSampah;
}

/**
 * Component for displaying Pengelolaan sampah data
 * @date 05/06/2023 - 18:54:36
 *
 * @param {{ pengelolaanItem: any; }} {
	pengelolaanItem,
}
 * @returns {*}
 */
const PengelolaanSampahData: React.FC<PengelolaanSampahProps> = ({
	pengelolaanItem,
}) => {
	return (
		<Stack spacing={2} my={4} fontSize="sm" fontWeight={400}>
			<HStack>
				<Text w="30%">Madrasah Terdapat Sampah Elektronik</Text>
				<Text w="5%">:</Text>
				<Text>
					{pengelolaanItem?.is_kelola_sampah === 'ya' ? 'Ya' : 'Tidak'}
				</Text>
			</HStack>
			<HStack align="flex-start">
				<Text w="30%">Jenis Sampah Elektronik</Text>
				<Text w="5%">:</Text>
				<VStack align="start" spacing={0}>
					{pengelolaanItem?.jenis_sampah?.map((jenisItem) => (
						<Text key={jenisItem.kode}>{jenisItem.additional_info}</Text>
					))}
				</VStack>
			</HStack>
			<HStack align="flex-start">
				<Text textAlign="start" w="30%">
					Cara Pengelolaan Sampah Elektronik
				</Text>
				<Text w="5%">:</Text>
				<VStack align="start" spacing={0}>
					{pengelolaanItem?.cara_kelola?.map((kelolaItem) => (
						<Text textAlign="start" key={kelolaItem.kode}>
							{kelolaItem.additional_info}
						</Text>
					))}
				</VStack>
			</HStack>
		</Stack>
	);
};

export default PengelolaanSampahData;
