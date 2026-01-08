import { NextApiRequest, NextApiResponse } from 'next';

import { ENVVars } from '@/types/ENVVars';
export default async function handler(
	_req: NextApiRequest,
	res: NextApiResponse<{ envVars: ENVVars }>
) {
	const envVars: ENVVars = {
		NEXT_PUBLIC_BKBA_BASE_API_URL: process.env.NEXT_PUBLIC_BKBA_BASE_API_URL,
		NEXT_PUBLIC_RECAPTCHA_KEY: process.env.NEXT_PUBLIC_RECAPTCHA_KEY,
		NEXT_PUBLIC_DEPLOYMENT_VERSION: process.env
			.NEXT_PUBLIC_DEPLOYMENT_VERSION as ENVVars['NEXT_PUBLIC_DEPLOYMENT_VERSION'],
	};

	return res.status(200).json({ envVars });
}
