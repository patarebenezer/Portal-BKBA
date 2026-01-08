import { Flex } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import { useRouter } from 'next/router';
import React from 'react';

import SidebarItem from '@/components/layouts/admins/SidebarMenu';
import SidebarItemCollapse from '@/components/layouts/admins/SidebarMenuCollapse';

import { openSideBar } from '@/store/main';

import { SidebarMenu } from '@/types/menus';
interface SidebarProps {
	sidebarLinks: SidebarMenu[];
}

const Sidebar: React.FC<SidebarProps> = ({ sidebarLinks }) => {
	const [isOpenSideBar] = useAtom(openSideBar);
	const router = useRouter();
	const isRouteHighlight = (pathname: string, subPathname: string) => {
		return (
			router.pathname === pathname || router.pathname.includes(subPathname)
		);
	};
	return (
		<Flex
			pos="sticky"
			w={!isOpenSideBar ? '60px' : '260px'}
			flexDir="column"
			bg="gray.200"
		>
			<Flex mt={30} flexDir="column" w="100%">
				{sidebarLinks &&
					sidebarLinks.map((link) => {
						const isHighlight = isRouteHighlight(
							link?.href ?? '',
							link?.path ?? ''
						);
						const activeColor = 'bkba.500';
						return (
							<Flex
								key={link.name}
								w="full"
								justify={!isOpenSideBar ? 'center' : 'flex-start'}
							>
								{link?.children ? (
									<SidebarItemCollapse
										isOpenSideBarCollapse={isOpenSideBar}
										sidebarCollapseItem={link}
										isHighlightCollapse={isHighlight}
										activeColorCollapse={activeColor}
									/>
								) : (
									<SidebarItem
										isHighlight={isHighlight}
										activeColor={activeColor}
										sidebarItem={link}
										isOpenSideBar={isOpenSideBar}
									/>
								)}
							</Flex>
						);
					})}
			</Flex>
		</Flex>
	);
};

export default Sidebar;
