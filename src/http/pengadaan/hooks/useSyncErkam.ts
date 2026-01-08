import { useQuery } from '@tanstack/react-query';

import {
	getSyncErkam,
	GetSyncErkamArgs,
} from '@/http/pengadaan/fetch/getSyncErkam';

/**
 * Fetch function for get sync erkam
 * @date 12/08/2022 - 2:25:03 PM
 * @author Noor Qidam
 */
export const useSyncErkam = (params: GetSyncErkamArgs['params']) => {
	return useQuery(['sync-erkam', params], () => getSyncErkam({ params }));
};
