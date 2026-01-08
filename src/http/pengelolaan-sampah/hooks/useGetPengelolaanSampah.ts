import { useQuery } from '@tanstack/react-query';

import { getPengelolaanSampah } from '@/http/pengelolaan-sampah/fetch/getPengelolaanSampah';

export const useGetPengelolaanSampah = () => {
	return useQuery(['pengelolaan-sampah'], () => getPengelolaanSampah());
};
