import React from 'react';

import { getKomitmenMadrasahFile } from '@/http/download/fetch/getKomitmenMadrasahFile';
import { clientLinkDownload } from '@/util/clientLinkDownload';

export const useDownloadKomitmenMadrasah = () => {
	const [isLoading, setIsLoading] = React.useState<boolean>(false);

	const downloadKomitmenMadrasah = async () => {
		setIsLoading(true);

		try {
			const blob = await getKomitmenMadrasahFile();
			const filename = 'komitmen-madrasah.pdf';
			const file = new File([blob], filename, { type: blob.type });
			clientLinkDownload({ file, filename });
		} catch (error) {
			console.error(error);
		} finally {
			setIsLoading(false);
		}
	};

	return { downloadKomitmenMadrasah, isLoading };
};
