import { NextRequestWithAuth, withAuth } from 'next-auth/middleware';

export default withAuth(
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	function middleware(request: NextRequestWithAuth) {
		// logic for authentications
	},
	{
		callbacks: {
			authorized({ token }) {
				return !!token;
			},
		},
		pages: {
			error: '/login',
			signIn: '/login',
		},
	}
);

export const config = {
	matcher: ['/home'],
};
