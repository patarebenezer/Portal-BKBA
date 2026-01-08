import { Box, Flex, Grid, GridItem, Text } from '@chakra-ui/react';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';
import * as React from 'react';

import { KecelekaanKerjaData } from '@/types/reporting/safeguardData';

export interface KecelakaanKerjaProps {
	kecelakaanKerjaData: KecelekaanKerjaData;
}

/**
 * sub components - kecelakaan kerja safeguard
 * @date 16/06/2023 - 17:20:35
 *
 * @param {{ kecelakaanKerjaData: any; }} {
	kecelakaanKerjaData,
}
 * @returns {*}
 */
const KecelakaanKerja: React.FC<KecelakaanKerjaProps> = ({
	kecelakaanKerjaData,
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
				6. {kecelakaanKerjaData?.nama_item}
			</Text>
			<Box w="full" p={6} fontSize="xs">
				<Grid
					gap={12}
					gridTemplateColumns="0.2fr 1fr 1fr 1fr 1fr 1fr"
					p="2"
					color="white"
					fontWeight={600}
					bg="bkba.600"
					justifyItems="center"
				>
					<GridItem>NO</GridItem>
					<GridItem>KATEGORI</GridItem>
					<GridItem>WAKTU KEJADIAN</GridItem>
					<GridItem>URAIAN KEJADIAN</GridItem>
					<GridItem>HARI KERJA HILANG</GridItem>
					<GridItem>TINDAK LANJUT</GridItem>
				</Grid>
				{kecelakaanKerjaData?.data?.map((kecelakaanKerjaItem, index) => {
					return (
						<Grid
							columnGap={12}
							bg={index % 2 === 0 ? 'gray.100' : 'white'}
							gridTemplateColumns="0.2fr 1fr 1fr 1fr 1fr 1fr"
							p="2"
							key={kecelakaanKerjaItem.id}
							justifyItems="center"
						>
							<GridItem>{index + 1}</GridItem>
							<GridItem>{kecelakaanKerjaItem.kategori}</GridItem>
							<GridItem>
								{kecelakaanKerjaItem?.waktu_kejadian
									? format(
											parseISO(kecelakaanKerjaItem.waktu_kejadian),
											'd MMMM yyyy HH:mm',
											{
												locale: id,
											}
									  )
									: '-'}
							</GridItem>
							<GridItem>{kecelakaanKerjaItem.kejadian}</GridItem>
							<GridItem>
								{kecelakaanKerjaItem.is_hari_kerja === 'ya' ? 'Ya' : 'Tidak'}
							</GridItem>
							<GridItem>{kecelakaanKerjaItem.tindak_lanjut}</GridItem>
						</Grid>
					);
				})}
			</Box>
		</Flex>
	);
};

export default KecelakaanKerja;
