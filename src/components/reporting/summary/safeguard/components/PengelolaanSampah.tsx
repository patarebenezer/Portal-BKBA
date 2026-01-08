import { Flex, HStack, Stack, Text } from '@chakra-ui/react';
import * as React from 'react';

import { PengelolaanSampahData } from '@/types/reporting/safeguardData';

export interface PengelolaanSampahProps {
	pengelolaanSampahData: PengelolaanSampahData;
}

/**
 * sub components - pengelolaan sampah safeguard
 * @date 16/06/2023 - 17:21:16
 *
 * @param {{ pengelolaanSampahData: any; }} {
	pengelolaanSampahData,
}
 * @returns {*}
 */
const PengelolaanSampah: React.FC<PengelolaanSampahProps> = ({
	pengelolaanSampahData,
}) => {
	return (
		<Flex bg="gray.50" mb={6} rounded="md" flexDirection="column">
			<Text
				fontSize={{ base: '10px', md: '14px', lg: '16px' }}
				fontWeight={600}
				bg="gray.100"
				rounded="md"
				py={3}
				px={6}
			>
				5. {pengelolaanSampahData?.nama_item}
			</Text>
			<Stack spacing={2} p={6} fontSize="sm" fontWeight={400} w="full">
				<HStack>
					<Text w="30%">Madrasah Terdapat Sampah Elektronik</Text>
					<Text w="5%">:</Text>
					<Text>
						{pengelolaanSampahData?.data?.is_kelola_sampah === 'ya'
							? 'Ya'
							: 'Tidak'}
					</Text>
				</HStack>
				<HStack align="flex-start">
					<Text w="30%">Jenis Sampah Elektronik</Text>
					<Text w="5%">:</Text>
					<HStack align="start" wrap="wrap">
						{pengelolaanSampahData?.data?.jenis_sampah?.map(
							(jenisItem, index) => (
								<React.Fragment key={jenisItem.kode}>
									{index > 0 && ', '}
									<Text>
										{jenisItem.additional_info}
										afasf{' '}
									</Text>
								</React.Fragment>
							)
						)}
					</HStack>
				</HStack>
				<HStack align="flex-start">
					<Text textAlign="start" w="30%">
						Cara Pengelolaan Sampah Elektronik
					</Text>
					<Text w="5%">:</Text>
					<HStack align="start" wrap="wrap">
						{pengelolaanSampahData?.data?.cara_kelola?.map(
							(kelolaItem, index) => (
								<React.Fragment key={kelolaItem.kode}>
									{index > 0 && ', '}
									<Text>{kelolaItem.additional_info}</Text>
								</React.Fragment>
							)
						)}
					</HStack>
				</HStack>
			</Stack>
		</Flex>
	);
};

export default PengelolaanSampah;
