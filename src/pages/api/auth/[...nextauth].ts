import NextAuth, { NextAuthOptions } from 'next-auth';
import { JWT } from 'next-auth/jwt';
import CredentialsProvider from 'next-auth/providers/credentials';

import { apiClientBKBA } from '@/http/api-client';
import { postLogin } from '@/http/auth/postLogin';

export const authOptions: NextAuthOptions = {
	session: {
		strategy: 'jwt',
	},
	providers: [
		CredentialsProvider({
			type: 'credentials',
			credentials: {
				username: { label: 'Username', type: 'text' },
				password: { label: 'Password', type: 'password' },
			},
			async authorize(credentials) {
				try {
					apiClientBKBA.defaults.baseURL =
						process.env.NEXT_PUBLIC_BKBA_BASE_API_URL;
					const loginResponse = await postLogin({
						data: {
							username: credentials?.username ?? '',
							password: credentials?.password ?? '',
						},
					});

					const data: JWT = {
						id: loginResponse?.user.id ?? '',
						accessToken: loginResponse?.accessToken,
						user: loginResponse?.user,
					};

					return data;
				} catch (error) {
					throw new Error(JSON.stringify({ error, status: false, ok: false }));
				}
			},
		}),
	],
	pages: {
		signIn: '/login',
		// error: '/login',
		// signOut: '/user/logout',
	},
	callbacks: {
		jwt({ token, user }) {
			return { ...token, ...user };
		},
		session({ session, token }) {
			return { ...session, ...token };
		},
	},
};

export default NextAuth(authOptions);
