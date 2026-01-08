import { Box } from '@chakra-ui/react';
import * as React from 'react';

import CardDownload from '@/components/general/card_download/CardDownload';

import { useDownloadIdentifikasiMonitring } from '@/http/download/hooks/useDownloadIdentifikasiMonitoringFile';

export interface IdentifikasiMonitoringProps {}

/**
 * Identifikasi Monitoring Download page
 * @date 07/06/2023 - 12:58:47
 *
 * @returns {*}
 */
const IdentifikasiMonitoringDownload: React.FC<
	IdentifikasiMonitoringProps
> = () => {
	const { downloadIdentifikasiMonitring, isLoading } =
		useDownloadIdentifikasiMonitring();
	return (
		<Box mx={{ base: 4, md: 8 }} my={{ base: 2, md: 4 }} gap={2}>
			<CardDownload
				title="Formulir_Identifikasi_dan_Monitoring"
				onClick={downloadIdentifikasiMonitring}
				loading={isLoading}
			/>
		</Box>
	);
};

export default IdentifikasiMonitoringDownload;
