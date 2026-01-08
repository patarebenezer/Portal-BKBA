import {
	Box,
	Center,
	Flex,
	HStack,
	Menu,
	MenuButton,
	MenuItem,
	MenuList,
	Text,
	useColorModeValue,
	VStack,
} from '@chakra-ui/react';
import { signOut, useSession } from 'next-auth/react';
import { FiChevronDown } from 'react-icons/fi';

interface AvatarMenuProps {
	titleName?: string;
	descName?: string;
}

export const AvatarMenu: React.FC<AvatarMenuProps> = ({
	titleName,
	descName,
}) => {
	const { data: sessionData } = useSession();

	const getInitialName = (name: string): string => {
		if (name === '') {
			return '-';
		} else {
			const temp: Array<string> = name.split(/\s/);
			if (temp.length >= 2) {
				return temp[0].slice(0, 1) + temp[temp.length - 1].slice(0, 1);
			} else {
				return name.slice(0, 2);
			}
		}
	};
	const initial: string = getInitialName(
		titleName ? titleName : sessionData?.user?.nama ?? ''
	);

	return (
		<HStack spacing={{ base: '0', md: '6' }}>
			<Flex alignItems="center" pr="8">
				<Menu>
					<MenuButton
						py={2}
						transition="all 0.3s"
						_focus={{ boxShadow: 'none' }}
					>
						<HStack>
							<VStack
								display={{ base: 'none', md: 'flex' }}
								alignItems="flex-start"
								spacing="1px"
								mx="4"
							>
								<Text fontSize="sm">
									{titleName || sessionData?.user?.nama}
								</Text>
								<Text fontSize="xs" color="gray.600">
									{descName || sessionData?.user?.nsm}
								</Text>
							</VStack>

							<Box width="38px" height="38px" position="relative">
								<Center width="38px" height="38px" bg="bkba.600" rounded="full">
									<Text color="white">{initial.toUpperCase()}</Text>
								</Center>
							</Box>

							<Box display={{ base: 'none', md: 'flex' }}>
								<FiChevronDown />
							</Box>
						</HStack>
					</MenuButton>
					<MenuList
						bg={useColorModeValue('white', 'gray.900')}
						borderColor={useColorModeValue('gray.200', 'gray.700')}
					>
						<MenuItem onClick={() => signOut({ callbackUrl: '/login' })}>
							Keluar
						</MenuItem>
					</MenuList>
				</Menu>
			</Flex>
		</HStack>
	);
};

export default AvatarMenu;
