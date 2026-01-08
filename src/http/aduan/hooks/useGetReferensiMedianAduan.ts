import { useQuery } from '@tanstack/react-query';

import { getReferensiMediaAduan } from '@/http/aduan/fetch/getReferensiMediaAduan';

export const useGetReferensiMediaAduan = () => {
	return useQuery(['ref-kelola-sampah'], () => getReferensiMediaAduan());
};
