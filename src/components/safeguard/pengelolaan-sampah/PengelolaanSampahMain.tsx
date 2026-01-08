import { Box, Divider, Flex, Spinner, Text } from '@chakra-ui/react';
import * as React from 'react';

import PengelolaanSampahData from '@/components/safeguard/pengelolaan-sampah/PengelolaanSampahData';
import PengelolaanSampahForm from '@/components/safeguard/pengelolaan-sampah/PengelolaanSampahForm';

import { useGetPengelolaanSampah } from '@/http/pengelolaan-sampah/hooks/useGetPengelolaanSampah';
import { useGetReferensiJenisSampah } from '@/http/pengelolaan-sampah/hooks/useGetReferensiJenisSampah';
import { useGetReferensiKelolaSampah } from '@/http/pengelolaan-sampah/hooks/useGetReferensiKelolaSampah';
export interface PengelolaanSampahMainProps {}

/**
 * Main component - pengelolaan sampah page
 * @date 05/06/2023 - 18:51:05
 *
 * @returns {*}
 */
const PengelolaanSampahMain: React.FC<PengelolaanSampahMainProps> = () => {
	const { data: pengelolaanSampahData, isLoading: pengelolaanSampahLoading } =
		useGetPengelolaanSampah();
	const { data: refJenisSampahData, isLoading: refJenisSampahLoading } =
		useGetReferensiJenisSampah();
	const { data: refKelolaSampahData, isLoading: refKelolaSampahLoading } =
		useGetReferensiKelolaSampah();

	const loadingData =
		pengelolaanSampahLoading || refJenisSampahLoading || refKelolaSampahLoading;

	return (
		<Box
			mx={{ base: 4, md: 8 }}
			my={{ base: 2, md: 4 }}
			p={{ base: 2, md: 6 }}
			border="1px solid"
			borderColor="gray.200"
		>
			<Text fontSize="16px" fontWeight={600} lineHeight="20px" mb={4}>
				{!loadingData && !pengelolaanSampahData && 'Form'} Pengelolaan Sampah
				Elektronik
			</Text>
			<Divider borderColor="gray.300" borderWidth="1px" />
			{loadingData ? (
				<Flex justifyContent="center" pb={10}>
					<Spinner />
				</Flex>
			) : pengelolaanSampahData ? (
				<PengelolaanSampahData pengelolaanItem={pengelolaanSampahData} />
			) : (
				<PengelolaanSampahForm
					pengelolaanItem={pengelolaanSampahData}
					listJenisSampah={refJenisSampahData}
					listPengelolaanSampah={refKelolaSampahData}
				/>
			)}
		</Box>
	);
};

export default PengelolaanSampahMain;
