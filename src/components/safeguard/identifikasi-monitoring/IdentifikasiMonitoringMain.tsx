import { Box, Flex, Spinner } from '@chakra-ui/react';
import React from 'react';

import FormBody from '@/components/safeguard/identifikasi-monitoring/FormBody';
import IdentifikasiMonitoringDownload from '@/components/safeguard/identifikasi-monitoring/IdentifikasiMonitoringDownload';

import { useGetIdentifikasiMonitoring } from '@/http/identifikasi-monitoring/hooks/useGetIdentifikasiMonitoring';

export interface IdentifikasiMonitoringMainProps {}

/**
 * Identifikasi Monitoring Main Component Page
 * @date 07/06/2023 - 13:04:20
 *
 * @returns {*}
 */
const IdentifikasiMonitoringMain: React.FC<
	IdentifikasiMonitoringMainProps
> = () => {
	const { data, isLoading } = useGetIdentifikasiMonitoring();
	return (
		<Box>
			{isLoading ? (
				<Flex justifyContent="center" pb={10}>
					<Spinner />
				</Flex>
			) : data?.is_finished === 'yes' ? (
				<IdentifikasiMonitoringDownload />
			) : (
				<FormBody identifikasiData={data} />
			)}
		</Box>
	);
};

export default IdentifikasiMonitoringMain;
