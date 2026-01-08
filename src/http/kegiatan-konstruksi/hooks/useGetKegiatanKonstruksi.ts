import { useQuery } from '@tanstack/react-query';

import { getKegiatanKonstruksi } from '@/http/kegiatan-konstruksi/fetch/getKegiatanKonstruksi';

export const useGetKegiatanKonstruksi = () => {
	return useQuery(['kegiatan-konstruksi'], () => getKegiatanKonstruksi());
};
