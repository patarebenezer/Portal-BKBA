import { Flex, Stack, Text } from '@chakra-ui/react';
import * as React from 'react';

import { IdentifikasiData } from '@/types/reporting/safeguardData';
export interface IdentfikasiMonitoringProps {
	identifikasiData: IdentifikasiData;
}

/**
 * sub components - identifikasi dan monitoring safeguard
 * @date 16/06/2023 - 17:20:17
 *
 * @param {{ identifikasiData: any; }} {
	identifikasiData,
}
 * @returns {*}
 */
const IdentfikasiMonitoring: React.FC<IdentfikasiMonitoringProps> = ({
	identifikasiData,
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
				4. {identifikasiData?.nama_item}
			</Text>
			<Stack p={6}>
				<Text fontSize="sm">
					{identifikasiData.data ? 'Sudah Mengisi' : 'Belum Mengisi'}
				</Text>
			</Stack>
		</Flex>
	);
};

export default IdentfikasiMonitoring;
