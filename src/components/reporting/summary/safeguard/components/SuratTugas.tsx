import { Box, Flex, Grid, GridItem, Text } from '@chakra-ui/react';
import * as React from 'react';

import { SuratTugasData } from '@/types/reporting/safeguardData';

export interface SuratTugasProps {
	suratTugasData: SuratTugasData;
}

/**
 * sub components - surat tugas safeguard
 * @date 16/06/2023 - 17:21:32
 *
 * @param {{ suratTugasData: any; }} { suratTugasData }
 * @returns {*}
 */
const SuratTugas: React.FC<SuratTugasProps> = ({ suratTugasData }) => {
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
				2. {suratTugasData?.nama_item}
			</Text>
			<Box w="full" p={6} fontSize="xs">
				<Grid
					gap={12}
					gridTemplateColumns="0.2fr 1fr 1fr 1fr"
					p="2"
					color="white"
					fontWeight={600}
					bg="bkba.600"
					justifyItems="center"
				>
					<GridItem>NO</GridItem>
					<GridItem>NAMA PEKERJA</GridItem>
					<GridItem>ALAMAT</GridItem>
					<GridItem>NOMOR HANDPHONE</GridItem>
				</Grid>
				{suratTugasData?.data.map((pekerjaItem, index) => {
					return (
						<Grid
							columnGap={12}
							bg={index % 2 === 0 ? 'gray.100' : 'white'}
							gridTemplateColumns="0.2fr 1fr 1fr 1fr"
							p="2"
							key={pekerjaItem.id}
							justifyItems="center"
						>
							<GridItem>{index + 1}</GridItem>
							<GridItem>{pekerjaItem.nama}</GridItem>
							<GridItem>{pekerjaItem.alamat}</GridItem>
							<GridItem>{pekerjaItem.no_hp}</GridItem>
						</Grid>
					);
				})}
			</Box>
		</Flex>
	);
};

export default SuratTugas;
