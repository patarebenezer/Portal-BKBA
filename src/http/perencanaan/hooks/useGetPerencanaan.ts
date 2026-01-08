import { useQuery } from '@tanstack/react-query';

import { getApiPerencanaan } from '@/http/perencanaan/fetch/getApiPerencanaan';

export const useGetPerencanaan = () => {
	return useQuery(['dokumen-perencanaan'], () => getApiPerencanaan());
};
