import { useQuery } from '@tanstack/react-query';

import { getReferensiJenisSampah } from '@/http/pengelolaan-sampah/fetch/getReferensiJenisSampah';

export const useGetReferensiJenisSampah = () => {
	return useQuery(['ref-jenis-sampah'], () => getReferensiJenisSampah());
};
