import { useQuery } from '@tanstack/react-query';

import { getTahunAnggaran } from '@/http/tahun/fetch/getTahunAnggaran';

export const useTahunAnggaran = () => {
	return useQuery(['tahun-anggaran'], () => getTahunAnggaran());
};
