import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	postPengadaan,
	PostPengadaanArgs,
} from '@/http/pengadaan/fetch/postPengadaan';

export const usePostPengadaan = () => {
	const { errorToast, successToast } = useClientToast();

	return useMutation<string, AxiosError, PostPengadaanArgs['data']>(
		(data) => {
			return postPengadaan({
				data,
			});
		},
		{
			onSuccess: () => {
				successToast({
					title: 'Sukses',
					description: 'submit pelaporan berhasil',
				});
			},
			onError: () => {
				errorToast({
					title: 'gagal',
					description: 'submit pelaporan gagal',
				});
			},
		}
	);
};
