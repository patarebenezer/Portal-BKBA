import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	deleteFotoBerkasSpj,
	DeleteFotoBerkasSpjArgs,
} from '@/http/berkas/fetch/deleteFotoBerkasSpj';

export const useDeleteFotoBerkasSpj = () => {
	const { errorToast, successToast } = useClientToast();

	const mutation = useMutation<boolean, AxiosError, DeleteFotoBerkasSpjArgs>(
		(args) => {
			return deleteFotoBerkasSpj({
				...args,
			});
		},
		{
			onSuccess: () => {
				successToast({
					title: 'Foto Nota Transaksi Terhapus',
					description: 'Foto Nota Transaksi berhasil dihapus',
				});
			},
			onError: () => {
				errorToast({
					title: 'Foto Tidak Terhapus',
					description: 'Foto gagal untuk dihapus',
				});
			},
		}
	);
	return { ...mutation };
};
