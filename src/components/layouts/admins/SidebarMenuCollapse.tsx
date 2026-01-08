import {
	Collapse,
	Flex,
	Icon,
	Link,
	Popover,
	PopoverArrow,
	PopoverBody,
	PopoverContent,
	PopoverTrigger,
	Portal,
	Stack,
	Text,
	useDisclosure,
} from '@chakra-ui/react';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { MdKeyboardArrowDown } from 'react-icons/md';

import { SidebarMenu } from '@/types/menus';

interface SidebarItemCollapseProps {
	sidebarCollapseItem: SidebarMenu;
	activeColorCollapse: string;
	isHighlightCollapse: boolean;
	isOpenSideBarCollapse: boolean;
}

export const SidebarItemCollapse: React.FC<SidebarItemCollapseProps> = ({
	sidebarCollapseItem,
	activeColorCollapse,
	isOpenSideBarCollapse,
	isHighlightCollapse,
}) => {
	const router = useRouter();
	const { isOpen, onToggle } = useDisclosure();

	return (
		<Stack fontSize={{ base: '12px', md: '14px', lg: '14px' }} w="full">
			<Flex
				align="center"
				justify={isOpenSideBarCollapse ? 'space-between' : 'center'}
				onClick={onToggle}
				cursor="pointer"
				_hover={{
					color: activeColorCollapse,
				}}
				py={3}
				pl={isOpenSideBarCollapse ? 4 : 0}
				borderLeft={isOpenSideBarCollapse ? '6px solid' : 0}
				color={isHighlightCollapse ? activeColorCollapse : ''}
				borderLeftColor={isHighlightCollapse ? activeColorCollapse : 'gray.200'}
			>
				<Popover placement="right" trigger="hover">
					<PopoverTrigger>
						<Flex align="center" gap={isOpenSideBarCollapse ? 4 : 0}>
							<Icon as={sidebarCollapseItem.icon} fontSize="md" />
							<Text
								fontSize={{ base: '12px', md: '14px', lg: '14px' }}
								fontWeight="medium"
								display={!isOpenSideBarCollapse ? 'none' : 'flex'}
							>
								{sidebarCollapseItem.name}
							</Text>
						</Flex>
					</PopoverTrigger>
					<Portal>
						<PopoverContent
							bg="blackAlpha.900"
							color="white"
							border={0}
							display={isOpenSideBarCollapse ? 'none' : ''}
							ml={2}
							w="auto"
						>
							<PopoverArrow bg="blackAlpha.900" border={0} />
							<PopoverBody>
								{sidebarCollapseItem.children &&
									sidebarCollapseItem.children.map((child: SidebarMenu) => (
										<Link
											textDecoration="none"
											key={child.name}
											href={child.href}
											as={NextLink}
										>
											<Text fontSize={{ base: '12px', md: '14px', lg: '14px' }}>
												{child.name}
											</Text>
										</Link>
									))}
							</PopoverBody>
						</PopoverContent>
					</Portal>
				</Popover>
				<Icon
					display={!isOpenSideBarCollapse ? 'none' : 'flex'}
					as={MdKeyboardArrowDown}
					transition="all .25s ease-in-out"
					transform={isOpen ? 'rotate(180deg)' : ''}
					boxSize={5}
					mr={2}
				/>
			</Flex>

			<Collapse
				in={isOpen && isOpenSideBarCollapse}
				hidden={!isOpenSideBarCollapse}
				animateOpacity
				style={{ marginTop: '0!important' }}
			>
				<Stack ml={7} borderLeft={1} borderStyle="solid" borderColor="gray.400">
					{sidebarCollapseItem.children &&
						sidebarCollapseItem.children.map((child: SidebarMenu) => {
							const isHighlightChildren =
								router.pathname === child.href ||
								router.pathname.includes(child?.path ?? '');
							return (
								<Link
									p={1}
									key={child.name}
									href={child.href}
									_hover={{
										color: activeColorCollapse,
									}}
									as={NextLink}
									color={isHighlightChildren ? activeColorCollapse : ''}
								>
									<Text
										ml={2}
										fontSize={{ base: '12px', md: '14px', lg: '14px' }}
										fontWeight="medium"
									>
										{child.name}
									</Text>
								</Link>
							);
						})}
				</Stack>
			</Collapse>
		</Stack>
	);
};

export default SidebarItemCollapse;
