import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	postTahunAnggaran,
	PostTahunAnggaranArgs,
} from '@/http/tahun/fetch/postTahunAnggaran';

export const usePostTahunAnggaran = () => {
	const { errorToast, successToast } = useClientToast();

	return useMutation<string, AxiosError, PostTahunAnggaranArgs['data']>(
		(data) => {
			return postTahunAnggaran({
				data,
			});
		},
		{
			onSuccess: () => {
				successToast({
					title: 'Sukses',
					description: 'Tambah tahun anggaran berhasil',
				});
			},
			onError: () => {
				errorToast({
					title: 'gagal',
					description: 'Tambah tahun anggaran gagal',
				});
			},
		}
	);
};
