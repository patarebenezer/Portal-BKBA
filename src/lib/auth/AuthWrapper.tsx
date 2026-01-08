import { Box, Spinner } from '@chakra-ui/react';
import { useRouter } from 'next/router';
import { useSession } from 'next-auth/react';
import * as React from 'react';

import { checkRoles, rolesRouteMap } from '@/lib/auth/allowedRoles';

import { apiClientBKBA, setClientToken } from '@/http/api-client';

import { UserRole } from '@/types/auth/role';

const AuthWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
	const { data: sessionData, status } = useSession();
	const router = useRouter();
	const defaultUserRole = sessionData?.user?.kode_role as UserRole;

	const roleMapToCheck = rolesRouteMap.find((item) =>
		router.pathname.startsWith(item.path)
	);

	if (status === 'loading') {
		return (
			<Box w="100vw" h="100vh" display="grid" placeItems="center">
				<Spinner />
			</Box>
		);
	}

	if (
		!!defaultUserRole &&
		!!roleMapToCheck &&
		!checkRoles({ defaultUserRole, rolesToCheck: roleMapToCheck.roles })
	) {
		router.push('/login');
	}

	if (status === 'authenticated') {
		setClientToken(apiClientBKBA, sessionData.accessToken ?? '');
	}

	return <>{children}</>;
};

export default AuthWrapper;
