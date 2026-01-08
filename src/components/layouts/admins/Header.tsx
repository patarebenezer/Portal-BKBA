import { Flex, IconButton, Stack, useColorModeValue } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import Image from 'next/image';
import * as React from 'react';
import { FiMenu } from 'react-icons/fi';

import AvatarMenu from '@/components/layouts/admins/AvatarMenu';

import { openSideBar } from '@/store/main';

export interface HeaderProps {
	showToggle?: boolean;
	titleName?: string;
	descName?: string;
}

const Header: React.FC<HeaderProps> = ({
	showToggle = false,
	titleName,
	descName,
}) => {
	const [isOpenSideBar, setIsOpenSidebar] = useAtom(openSideBar);
	return (
		<Flex
			height="63px"
			alignItems="center"
			bg={useColorModeValue('white', 'gray.900')}
			borderBottomWidth="1.5px"
			borderBottomColor={useColorModeValue('gray.200', 'gray.700')}
			justifyContent="space-between"
		>
			<Flex cursor="pointer">
				{showToggle && (
					<IconButton
						aria-label="open menu"
						icon={<FiMenu fontSize={14} />}
						ml={2}
						boxSize={8}
						onClick={() => setIsOpenSidebar(!isOpenSideBar)}
					/>
				)}
				<Stack ml={showToggle ? '20px' : '40px'}>
					<Image
						src="/images/bkba-logo.svg"
						width={250}
						height={250}
						alt="Logo"
					/>
				</Stack>
			</Flex>
			<Stack mr={showToggle ? '0px' : '4px'}>
				<AvatarMenu descName={descName} titleName={titleName} />
			</Stack>
		</Flex>
	);
};

export default Header;
