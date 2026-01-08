import { Box, Center, Spinner } from '@chakra-ui/react';
import * as React from 'react';

import FormBody from '@/components/konstruksi/kegiatan/FormBody';
export interface KegiatanMainProps {}
import KegiatanData from '@/components/konstruksi/kegiatan/KegiatanData';

import { useGetKegiatanKonstruksi } from '@/http/kegiatan-konstruksi/hooks/useGetKegiatanKonstruksi';
/**
 * Main component - kegiatan konstruksi page
 * @date 26/06/2023 - 11:51:21
 *
 * @returns {*}
 */
const KegiatanMain: React.FC<KegiatanMainProps> = () => {
	const { data, isLoading } = useGetKegiatanKonstruksi();

	if (isLoading) {
		return (
			<Center h="350px">
				<Spinner />
			</Center>
		);
	}
	return (
		<Box
			mx={{ base: 4, md: 8 }}
			my={{ base: 2, md: 4 }}
			p={{ base: 2, md: 6 }}
			border="1px solid"
			borderColor="gray.200"
		>
			{data?.is_finished === 'yes' ? (
				<KegiatanData kegiatanItem={data} />
			) : (
				<FormBody kegiatanItem={data} />
			)}
		</Box>
	);
};

export default KegiatanMain;
