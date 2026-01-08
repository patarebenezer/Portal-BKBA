import React from 'react';

import { getSuratTugasFile } from '@/http/download/fetch/getSuratTugasFile';
import { clientLinkDownload } from '@/util/clientLinkDownload';

export const useDownloadSuratTugas = () => {
	const [isLoading, setIsLoading] = React.useState<boolean>(false);

	const downloadSuratTugas = async () => {
		setIsLoading(true);

		try {
			const blob = await getSuratTugasFile();
			const filename = 'surat-tugas.pdf';
			const file = new File([blob], filename, { type: blob.type });
			clientLinkDownload({ file, filename });
		} catch (error) {
			console.error(error);
		} finally {
			setIsLoading(false);
		}
	};

	return { downloadSuratTugas, isLoading };
};
