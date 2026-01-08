import { Box, Flex } from '@chakra-ui/react';
import { AnimatePresence, motion } from 'framer-motion';
import Head from 'next/head';
import { useRouter } from 'next/router';
import * as React from 'react';

export interface BKBAAppLayoutProps {
	children: React.ReactNode;
	sidebar?: React.ReactNode;
	header?: React.ReactNode;
	pageTitle?: string;
	overridePageTitle?: boolean;
	bgColorContent?: string;
}

const BKBAAppLayout: React.FC<BKBAAppLayoutProps> = ({
	children,
	sidebar,
	header,
	pageTitle = 'Page',
	overridePageTitle,
	bgColorContent = 'white',
}) => {
	const pageTitleFormatted = overridePageTitle
		? pageTitle
		: `BKBA | ${pageTitle}`;

	const { asPath } = useRouter();

	const variants = {
		hidden: { opacity: 0, x: -200, y: 0 },
		enter: { opacity: 1, x: 0, y: 0 },
		exit: { opacity: 0, x: 0, y: -100 },
	};

	return (
		<Box w="full" h="100vh" bgColor="gray.100">
			<Head>
				<title>{pageTitleFormatted}</title>
			</Head>
			<Flex flexDirection="column">
				<Box w="full" h="63px">
					{header}
				</Box>
				<Flex w="full" h="calc(100vh - 63px)">
					{sidebar}
					<Box h="full" w="full" bg={bgColorContent} overflow={{ md: 'auto' }}>
						<AnimatePresence
							exitBeforeEnter
							initial={false}
							onExitComplete={() => window.scrollTo(0, 0)}
						>
							<motion.div
								key={asPath}
								variants={variants}
								initial="hidden"
								animate="enter"
								exit="exit"
								transition={{ type: 'linear' }}
							>
								{children}
							</motion.div>
						</AnimatePresence>
					</Box>
				</Flex>
			</Flex>
		</Box>
	);
};

export default BKBAAppLayout;
