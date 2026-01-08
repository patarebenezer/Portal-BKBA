import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import {
	putKomitmenSuratTugas,
	PutKomitmenSuratTugasArgs,
} from '@/http/surat-tugas/fetch/putKomitmenSuratTugas';

export const usePutKomitmenSuratTugas = () => {
	const { errorToast, successToast } = useClientToast();

	return useMutation<string, AxiosError, PutKomitmenSuratTugasArgs>(
		(data) => {
			return putKomitmenSuratTugas({
				...data,
			});
		},
		{
			onSuccess: () => {
				successToast({
					title: 'Sukses',
					description: 'Komitmen kode etik berhasil disetujui',
				});
			},
			onError: () => {
				errorToast({
					title: 'gagal',
					description: 'Komitmen kode etik berhasil gagal disetujui',
				});
			},
		}
	);
};
