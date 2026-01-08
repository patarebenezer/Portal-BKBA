import {
	Box,
	Button,
	Center,
	Flex,
	Icon,
	Spinner,
	Text,
	useDisclosure,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import React from 'react';
import { BiPlusCircle } from 'react-icons/bi';

import PaginationUser from '@/components/admin/user/PaginationUser';
import PopupUser from '@/components/admin/user/PopupUser';
import TableUser from '@/components/admin/user/TableUser';
import AdminLayout from '@/components/layouts/administrator/AdminLayout';

import { initialFilterUser } from '@/store/user';

import { useGetUsers } from '@/http/user/hooks/useGetUsers';
import { NextPageWithLayout } from '@/pages/page';

import { User } from '@/types/user/user';

const AdminHomePage: NextPageWithLayout = () => {
	const [filter] = useAtom(initialFilterUser);
	const [userItem, setuserItem] = React.useState<User | null>(null);

	const popupUserDisclosure = useDisclosure();
	const { data: userData, isLoading, refetch } = useGetUsers(filter);

	const handleEditUser = (userItem: User) => {
		setuserItem(userItem);
		popupUserDisclosure.onOpen();
	};

	const handleAddUser = () => {
		setuserItem(null);
		popupUserDisclosure.onOpen();
	};
	return (
		<Box as="section" m="30px" bg="white" borderRadius={6}>
			<Flex
				alignItems="center"
				justifyContent="space-between"
				flexDirection={['column', 'row']}
				w="full"
				mb={5}
			>
				<Text
					fontSize={{ base: '12px', md: '14px', lg: '16px' }}
					fontWeight={600}
				>
					Pengaturan Pengguna
				</Text>
				<Button
					fontSize={{ base: '10px', md: '14px', lg: '14px' }}
					fontWeight={500}
					color="white"
					borderColor="blue.700"
					border="1px solid"
					bg="blue.600"
					_hover={{ bg: 'blue.700' }}
					h={{ base: '30px', md: '40px', lg: '40px' }}
					onClick={() => handleAddUser()}
				>
					Tambah Baru
					<Icon as={BiPlusCircle} ml={2} />
				</Button>
			</Flex>
			{isLoading ? (
				<Center h="350px">
					<Spinner />
				</Center>
			) : (
				<>
					{/* table */}
					<TableUser
						userData={userData?.data || []}
						onClickEdit={(userItem) => handleEditUser(userItem)}
					/>
					{/* pagination */}
					<Box py={4}>
						<PaginationUser paginationData={userData?.meta || {}} />
					</Box>
				</>
			)}
			<PopupUser
				onSuccess={() => refetch()}
				layoutDisclosure={popupUserDisclosure}
				userItem={userItem}
			/>
		</Box>
	);
};

AdminHomePage.getLayout = (page) => {
	return <AdminLayout pageTitle="User Setting">{page}</AdminLayout>;
};
export default AdminHomePage;
