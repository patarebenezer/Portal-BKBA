import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	deleteTahunAnggaran,
	DeleteTahunAnggaranArgs,
} from '@/http/tahun/fetch/deleteTahunAnggaran';

export const useDeleteTahunAnggaran = () => {
	const { errorToast, successToast } = useClientToast();

	return useMutation<string, AxiosError, DeleteTahunAnggaranArgs['data']>(
		(data) => {
			return deleteTahunAnggaran(data);
		},
		{
			onSuccess: () => {
				successToast({
					title: 'Sukses',
					description: 'Hapus tahun anggaran Berhasil',
				});
			},
			onError: () => {
				errorToast({
					title: 'gagal',
					description: 'Hapus tahun anggaran gagal',
				});
			},
		}
	);
};
