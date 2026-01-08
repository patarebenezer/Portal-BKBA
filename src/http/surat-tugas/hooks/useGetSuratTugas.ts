import { useQuery } from '@tanstack/react-query';

import { getSuratTugas } from '@/http/surat-tugas/fetch/getSuratTugas';

export const useGetSuratTugas = () => {
	return useQuery(['surat-tugas'], () => getSuratTugas());
};
