import React from 'react';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import { getIdentifikasiMonitringFile } from '@/http/download/fetch/getIdentifikasiMonitoringFile';
import { clientLinkDownload } from '@/util/clientLinkDownload';

export const useDownloadIdentifikasiMonitring = () => {
	const [isLoading, setIsLoading] = React.useState<boolean>(false);
	const { errorToast } = useClientToast();

	const downloadIdentifikasiMonitring = async () => {
		setIsLoading(true);

		try {
			const blob = await getIdentifikasiMonitringFile();
			const filename = 'identifikasi-monitoring.pdf';
			const file = new File([blob], filename, { type: blob.type });
			clientLinkDownload({ file, filename });
		} catch (error) {
			errorToast({
				title: 'Gagal',
				description: error as string,
			});
		} finally {
			setIsLoading(false);
		}
	};

	return { downloadIdentifikasiMonitring, isLoading };
};
