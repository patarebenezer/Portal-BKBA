import { useQuery } from '@tanstack/react-query';

import { getReferensiTujuanAduan } from '@/http/aduan/fetch/getReferensiTujuanAduan';

export const useGetReferensiTujuanAduan = () => {
	return useQuery(['ref-jenis-sampah'], () => getReferensiTujuanAduan());
};
