import { useQuery } from '@tanstack/react-query';

import { getFotoKonstruksi } from '@/http/foto-konstruksi/fetch/getFotoKonstruksi';

export const useGetFotoKonstruksi = () => {
	return useQuery(['foto-konstruksi'], () => getFotoKonstruksi());
};
