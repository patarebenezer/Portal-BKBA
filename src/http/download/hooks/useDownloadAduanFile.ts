import React from 'react';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import { getAduanFile } from '@/http/download/fetch/getAduanFile';
import { clientLinkDownload } from '@/util/clientLinkDownload';

export const useDownloadAduan = () => {
	const [isLoading, setIsLoading] = React.useState<boolean>(false);
	const { errorToast } = useClientToast();

	const downloadAduan = async (id: string) => {
		setIsLoading(true);

		try {
			const blob = await getAduanFile(id);
			const filename = 'aduan.pdf';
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

	return { downloadAduan, isLoading };
};
