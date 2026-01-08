import { Box } from '@chakra-ui/react';
import Head from 'next/head';
import * as React from 'react';

export interface AppLayoutProps {
	children: React.ReactNode;
	pageTitle?: string;
	overridePageTitle?: boolean;
}

const BaseLayout: React.FC<AppLayoutProps> = ({
	children,
	pageTitle = '~Page Title~',
	overridePageTitle,
}) => {
	const pageTitleFormatted = overridePageTitle
		? pageTitle
		: `BKBA | ${pageTitle}`;
	return (
		<Box
			display="grid"
			w="full"
			minH="100vh"
			gridTemplateRows="min-content 1fr min-content"
		>
			<Head>
				<title>{pageTitleFormatted}</title>
			</Head>
			<main>{children}</main>
		</Box>
	);
};

export default BaseLayout;
