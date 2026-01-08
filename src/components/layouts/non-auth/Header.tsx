import { Box, Container, Flex } from '@chakra-ui/react';
import * as React from 'react';

import BaseLink from '@/components/links/BaseLink';

export interface HeaderProps {}

/**
 * Header for non-auth
 * @date 9/16/2022 - 1:44:42 PM
 * @author Indra Lukmana
 *
 */
const Header: React.FC<HeaderProps> = () => {
	return (
		<Box bg="green.800">
			<Container
				maxW="6xl"
				py={10}
				as="header"
				display="flex"
				justifyContent="space-between"
			>
				<Flex alignItems="center">
					<BaseLink href="/">Home</BaseLink>
				</Flex>
			</Container>
		</Box>
	);
};

export default Header;
