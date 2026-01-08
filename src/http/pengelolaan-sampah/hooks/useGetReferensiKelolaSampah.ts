import { useQuery } from '@tanstack/react-query';

import { getReferensiKelolaSampah } from '@/http/pengelolaan-sampah/fetch/getReferensiKelolaSampah';

export const useGetReferensiKelolaSampah = () => {
	return useQuery(['ref-kelola-sampah'], () => getReferensiKelolaSampah());
};
