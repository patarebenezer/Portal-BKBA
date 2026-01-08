import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	patchTahunAnggaran,
	PatchTahunAnggaranArgs,
} from '@/http/tahun/fetch/patchTahunAnggaran';

export const usePatchTahunAnggaran = () => {
	const { errorToast, successToast } = useClientToast();

	return useMutation<string, AxiosError, PatchTahunAnggaranArgs['data']>(
		(data) => {
			return patchTahunAnggaran(data);
		},
		{
			onSuccess: () => {
				successToast({
					title: 'Sukses',
					description: 'Ubah tahun anggaran Berhasil',
				});
			},
			onError: () => {
				errorToast({
					title: 'gagal',
					description: 'Ubah tahun anggaran gagal',
				});
			},
		}
	);
};
