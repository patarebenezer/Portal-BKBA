import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import { postVideo, PostVideoArgs } from '@/http/berkas/fetch/postLinkVideo';

export const usePostVideo = () => {
	const { errorToast, successToast } = useClientToast();

	return useMutation<string, AxiosError, PostVideoArgs['data']>(
		(data) => {
			return postVideo({
				data,
			});
		},
		{
			onSuccess: () => {
				successToast({
					title: 'Sukses',
					description: 'Link Video berhasil disimpan',
				});
			},
			onError: () => {
				errorToast({
					title: 'gagal',
					description: 'Link Video gagal disimpan',
				});
			},
		}
	);
};
