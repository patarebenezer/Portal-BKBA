import { Flex, Icon, Link, Text, Tooltip } from '@chakra-ui/react';
import NextLink from 'next/link';

import { SidebarMenu } from '@/types/menus';

export interface SidebarItemProps {
	sidebarItem: SidebarMenu;
	isOpenSideBar: boolean;
	activeColor: string;
	isHighlight: boolean;
}

export const SidebarItem: React.FC<SidebarItemProps> = ({
	sidebarItem,
	isOpenSideBar,
	activeColor,
	isHighlight,
}) => {
	return (
		<Tooltip
			isDisabled={isOpenSideBar}
			hasArrow
			ml={2}
			placement="right"
			label={sidebarItem?.name}
		>
			<Link
				_hover={{
					color: activeColor,
				}}
				as={NextLink}
				href={sidebarItem?.href}
				pl={isOpenSideBar ? 4 : 0}
				borderLeft={isOpenSideBar ? '6px solid' : 0}
				color={isHighlight ? activeColor : ''}
				borderLeftColor={isHighlight ? activeColor : 'gray.200'}
				py={3}
			>
				<Flex align="center" gap={isOpenSideBar ? 4 : 0}>
					<Icon as={sidebarItem?.icon} fontSize="md" />
					<Text
						fontSize={{ base: '12px', md: '14px', lg: '14px' }}
						fontWeight="medium"
						display={!isOpenSideBar ? 'none' : 'flex'}
					>
						{sidebarItem?.name}
					</Text>
				</Flex>
			</Link>
		</Tooltip>
	);
};

export default SidebarItem;
