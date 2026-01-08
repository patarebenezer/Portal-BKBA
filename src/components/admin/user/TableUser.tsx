import {
	Box,
	Button,
	HStack,
	TableContainer,
	useDisclosure,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';

import PopupDeleteUser from '@/components/admin/user/PopupDeleteUser';
import PopupViewUser from '@/components/admin/user/PopupViewUser';

import { initialFilterUser } from '@/store/user';

import { toCapitalize } from '@/util/convertText';

import { User } from '@/types/user/user';

export interface TableProps {
	userData: User[];
	onClickEdit: (tahun: User) => void;
}

const TableUser: React.FC<TableProps> = ({ userData, onClickEdit }) => {
	const [filter] = useAtom(initialFilterUser);

	const column: string[] = [
		'NO',
		'NAMA PENGGUNA',
		'USERNAME',
		'JABATAN PENGGUNA',
		'AKSI',
	];
	const popupDeleteUserDisclosure = useDisclosure();
	const popupViewUserDisclosure = useDisclosure();
	const [userItem, setuserItem] = React.useState<User | null>(null);

	const handleViewUser = (userItem: User) => {
		popupViewUserDisclosure.onOpen();
		setuserItem(userItem);
	};

	const handleDeleteUser = (userItem: User) => {
		popupDeleteUserDisclosure.onOpen();
		setuserItem(userItem);
	};

	const numberItem = () => {
		return (filter.page - 1) * filter.limit + 1;
	};

	return (
		<>
			<TableContainer
				w="full"
				borderTopLeftRadius="md"
				borderTopRightRadius="md"
				border="1.5px solid"
				borderColor="gray.300"
			>
				<Box as="table" width="full" borderTopLeftRadius="md">
					<Box as="thead" borderTopLeftRadius="md" bg="bkba.600">
						<Box as="tr" fontSize="sm">
							{column?.map((col, index) => (
								<Box
									fontSize="sm"
									as="th"
									py="10px"
									key={Number(index)}
									color="white"
								>
									{col}
								</Box>
							))}
						</Box>
					</Box>
					<Box as="tbody">
						{userData.length ? (
							userData?.map((item, index) => (
								<Box
									as="tr"
									bg={index % 2 === 0 ? 'white' : 'gray.100'}
									fontSize="sm"
									key={Number(index)}
								>
									<Box as="td" p={3} textAlign="center">
										{index + numberItem()}
									</Box>
									<Box as="td" p={3} textAlign="center">
										{item.name}
									</Box>
									<Box as="td" p={3} textAlign="center">
										{item.username}
									</Box>
									<Box as="td" p={3} textAlign="center">
										{toCapitalize(item.kode_role)}
									</Box>
									<Box as="td" p={3}>
										<HStack justify="center">
											<Button
												size="xs"
												fontWeight="normal"
												borderRadius="base"
												bg="white"
												w="70px"
												border="1px solid"
												borderColor="gray.300"
												onClick={() => handleViewUser(item)}
											>
												Lihat
											</Button>
											<Button
												size="xs"
												fontWeight="normal"
												borderRadius="base"
												bg="white"
												w="70px"
												border="1px solid"
												borderColor="gray.300"
												onClick={() => onClickEdit(item)}
											>
												Ubah
											</Button>
											<Button
												size="xs"
												fontWeight="normal"
												borderRadius="base"
												bg="white"
												w="70px"
												border="1px solid"
												borderColor="gray.300"
												onClick={() => handleDeleteUser(item)}
											>
												Hapus
											</Button>
										</HStack>
									</Box>
								</Box>
							))
						) : (
							<Box as="tr" fontSize="sm">
								<Box as="td" colSpan={column.length} p={3} textAlign="center">
									Data tidak ditemukan
								</Box>
							</Box>
						)}
					</Box>
				</Box>
			</TableContainer>
			<PopupDeleteUser
				layoutDisclosure={popupDeleteUserDisclosure}
				userData={userItem}
			/>
			<PopupViewUser
				layoutDisclosure={popupViewUserDisclosure}
				userData={userItem}
			/>
		</>
	);
};

export default TableUser;
