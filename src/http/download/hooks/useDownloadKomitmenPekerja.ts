import React from 'react';

import { getKomitmenPekerjaFile } from '@/http/download/fetch/getKomitmenPekerjaFile';
import { clientLinkDownload } from '@/util/clientLinkDownload';

export const useDownloadKomitmenPekerja = () => {
	const [isLoading, setIsLoading] = React.useState<boolean>(false);

	const downloadKomitmenPekerja = async () => {
		setIsLoading(true);

		try {
			const blob = await getKomitmenPekerjaFile();
			const filename = 'komitmen-pekerja.pdf';
			const file = new File([blob], filename, { type: blob.type });
			clientLinkDownload({ file, filename });
		} catch (error) {
			console.error(error);
		} finally {
			setIsLoading(false);
		}
	};

	return { downloadKomitmenPekerja, isLoading };
};
