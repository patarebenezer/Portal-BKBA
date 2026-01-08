import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	patchTahunAnggaranDefault,
	PatchTahunAnggaranDefaultArgs,
} from '@/http/tahun/fetch/patchTahunAnggaranDefault';

export const usePatchTahunAnggaranDefault = () => {
	const { errorToast, successToast } = useClientToast();

	return useMutation<string, AxiosError, PatchTahunAnggaranDefaultArgs['data']>(
		(data) => {
			return patchTahunAnggaranDefault(data);
		},
		{
			onSuccess: () => {
				successToast({
					title: 'Sukses',
					description: 'Set aktivasi tahun anggaran berhasil',
				});
			},
			onError: () => {
				errorToast({
					title: 'gagal',
					description: 'Set aktivasi tahun anggaran gagal',
				});
			},
		}
	);
};
