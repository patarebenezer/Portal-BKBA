import { ChakraProvider } from '@chakra-ui/react';
import type { DehydratedState } from '@tanstack/react-query';
import {
	Hydrate,
	QueryClient,
	QueryClientProvider,
} from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Provider as JotaiProvider } from 'jotai';
import { NextPageContext } from 'next';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { SessionProvider } from 'next-auth/react';
import React from 'react';

import '@fontsource/inter/variable-full.css';

import AuthWrapper from '@/lib/auth/AuthWrapper';
import ENVVars from '@/lib/env-vars/ENVVariables';

import { NextPageWithLayout } from '@/pages/page';
import { theme } from '@/theme';

type PageProps = {
	dehydratedState?: DehydratedState;
};

type AppPropsWithLayout<P = {}> = {
	err?: NextPageContext['err'];
	Component: NextPageWithLayout;
} & AppProps<P>;

const AppHead = () => {
	return (
		<Head>
			<link rel="shortcut icon" href="/favicon/favicon.png" />
			<link
				rel="apple-touch-icon"
				sizes="180x180"
				href="/favicon/apple-touch-icon.png"
			/>
			<link
				rel="icon"
				type="image/png"
				sizes="32x32"
				href="/favicon/favicon-32x32.png"
			/>
			<link
				rel="icon"
				type="image/png"
				sizes="16x16"
				href="/favicon/favicon-16x16.png"
			/>
		</Head>
	);
};

function MyApp({ Component, pageProps }: AppPropsWithLayout<PageProps>) {
	// Use the layout defined at the page level, if available
	const getLayout = Component.getLayout || ((page) => page);
	const [queryClient] = React.useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: {
						refetchOnWindowFocus: false,
						refetchOnReconnect: false,
					},
				},
			})
	);

	return (
		<QueryClientProvider client={queryClient}>
			<Hydrate state={pageProps.dehydratedState}>
				<SessionProvider>
					<JotaiProvider>
						<ChakraProvider theme={theme}>
							<ENVVars>
								<AppHead />
								<AuthWrapper>
									{getLayout(<Component {...pageProps} />)}
								</AuthWrapper>
							</ENVVars>
						</ChakraProvider>
					</JotaiProvider>
				</SessionProvider>
			</Hydrate>
			<ReactQueryDevtools position="top-right" />
		</QueryClientProvider>
	);
}

export default MyApp;
