import { apiClientBKBA } from '@/http/api-client';

import { perencanaanTypes } from '@/types/perencanaan/perencanaanTypes';
import { Response } from '@/types/responses/Response';

export type APIResponse = Response<perencanaanTypes>;

export const getApiPerencanaan = async () => {
	const result = await apiClientBKBA.get<APIResponse>(
		'/konstruksi/dokumen-perencanaan'
	);
	return result.data.data;
};
