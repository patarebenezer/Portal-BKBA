import { Box, Flex, Grid, GridItem, Text } from '@chakra-ui/react';
import * as React from 'react';

import { AduanData } from '@/types/reporting/safeguardData';

export interface AduanProps {
	aduanData: AduanData;
}

/**
 * sub components - aduan safeguard
 * @date 16/06/2023 - 17:18:38
 *
 * @param {{ aduanData: any; }} { aduanData }
 * @returns {*}
 */
const Aduan: React.FC<AduanProps> = ({ aduanData }) => {
	return (
		<Flex bg="gray.50" mb={4} rounded="md" flexDirection="column">
			<Text
				fontSize={{ base: '10px', md: '14px', lg: '16px' }}
				fontWeight={600}
				bg="gray.100"
				rounded="md"
				py={3}
				px={6}
			>
				7. {aduanData?.nama_item}
			</Text>
			<Box w="full" p={6} fontSize="xs">
				<Grid
					gap={12}
					gridTemplateColumns="0.2fr 1fr 1fr 1fr 1fr"
					p="2"
					color="white"
					fontWeight={600}
					bg="bkba.600"
					justifyItems="center"
				>
					<GridItem>NO</GridItem>
					<GridItem>SALURAN ADUAN</GridItem>
					<GridItem>DESKRIPSI PENGADUAN</GridItem>
					<GridItem>RELEVANSI</GridItem>
					<GridItem>PENYELESAIAN</GridItem>
				</Grid>
				{aduanData?.data?.map((aduanItem, index) => {
					return (
						<Grid
							columnGap={12}
							bg={index % 2 === 0 ? 'gray.100' : 'white'}
							gridTemplateColumns="0.2fr 1fr 1fr 1fr 1fr"
							p="2"
							key={aduanItem.id}
							justifyItems="center"
						>
							<GridItem>{index + 1}</GridItem>
							<GridItem>{aduanItem.media_aduan_relation?.nama}</GridItem>
							<GridItem>{aduanItem.deskripsi_aduan}</GridItem>
							<GridItem>{aduanItem.is_relevan ? 'Ya' : 'Tidak'}</GridItem>
							<GridItem>{aduanItem.respon_aduan}</GridItem>
						</Grid>
					);
				})}
			</Box>
		</Flex>
	);
};

export default Aduan;
