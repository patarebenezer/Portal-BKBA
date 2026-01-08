import { Box, Spinner } from '@chakra-ui/react';
/* eslint-disable no-console */
import { useQuery } from '@tanstack/react-query';
import * as React from 'react';

import { apiClientBKBA } from '@/http/api-client';
import { getENVVars } from '@/http/getENVVars';

export const useENVVars = () => {
	const query = useQuery(['env-vars'], () => getENVVars(), {
		staleTime: Infinity,
		cacheTime: 1000 * 60 * 60,
		onSuccess: (data) => {
			console.log('API ENV VARS');
			console.table(data);

			const BKBA_API_URL = data.NEXT_PUBLIC_BKBA_BASE_API_URL ?? '';

			apiClientBKBA.defaults.baseURL = BKBA_API_URL;
		},
	});

	return {
		...query,
	};
};

export interface ENVVarsProps {}

const ENVVars: React.FC<React.PropsWithChildren<ENVVarsProps>> = ({
	children,
}) => {
	const { isLoading: isLoadingEnvVars } = useENVVars();

	if (isLoadingEnvVars) {
		return (
			<Box w="100vw" h="100vh" display="grid" placeItems="center">
				<Spinner />
			</Box>
		);
	}

	return <>{children}</>;
};

export default ENVVars;
