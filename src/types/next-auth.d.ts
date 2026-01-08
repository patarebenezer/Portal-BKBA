import { DefaultSession } from 'next-auth';

import { User } from '@/types/auth/user';

declare module 'next-auth' {
	/**
	 * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
	 */
	interface Session extends DefaultSession {
		id: string;
		accessToken?: string;
		user?: User;
	}
}

declare module 'next-auth/jwt' {
	/** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
	interface JWT {
		id: string;
		accessToken?: string;
		user?: User;
	}
}
