import { useQuery } from '@tanstack/react-query';

import { getBriefPanduan } from '@/http/brief-panduan/fetch/getBriefPanduan';

export const useGetBriefPanduan = () => {
	return useQuery(['brief-panduan'], () => getBriefPanduan());
};
