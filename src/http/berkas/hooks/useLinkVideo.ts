import { useQuery } from '@tanstack/react-query';

import {
	getLinkVideo,
	GetLinkVideoArgs,
} from '@/http/berkas/fetch/getLinkVideo';

export const useLinkVideo = (params: GetLinkVideoArgs['params']) => {
	return useQuery(['link-video'], () => getLinkVideo({ params }));
};
