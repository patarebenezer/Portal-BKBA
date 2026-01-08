import React from 'react';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import { getKecelakaanKerjaFile } from '@/http/download/fetch/getKecelakaanKerjaFile';
import { clientLinkDownload } from '@/util/clientLinkDownload';

export const useDownloadKecelakaanKerja = () => {
	const [isLoading, setIsLoading] = React.useState<boolean>(false);
	const { errorToast } = useClientToast();

	const downloadKecelakaanKerja = async () => {
		setIsLoading(true);

		try {
			const blob = await getKecelakaanKerjaFile();
			const filename = 'kecelakaan-kerja.pdf';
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

	return { downloadKecelakaanKerja, isLoading };
};
