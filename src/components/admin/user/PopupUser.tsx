import {
	Button,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Grid,
	GridItem,
	Input,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	Select,
	Text,
	UseDisclosureReturn,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { usePostUser } from '@/http/user/hooks/usePostUser';
import { usePutUser } from '@/http/user/hooks/usePutUser';

import { User } from '@/types/user/user';

export interface PopupDetailTableProps {
	layoutDisclosure: UseDisclosureReturn;
	userItem: User | null;
	onSuccess: () => void;
}

export interface UserParams {
	id?: string;
	name: string;
	username?: string;
	email: string;
	password: string;
	kode_role: string;
	phone: string;
	kode_instansi: string;
}

const PopupUser: React.FC<PopupDetailTableProps> = ({
	layoutDisclosure,
	userItem,
	onSuccess,
}) => {
	const schemaValidation = z.object({
		name: z.string().min(1, { message: 'masukkan nama lengkap' }),
		phone: z
			.string()
			.min(1, { message: 'masukkan nomor HP' })
			.regex(/^08[1-9]\d{6,9}$/, {
				message: 'nomer hp tidak valid',
			}),
		kode_instansi: z.string().min(1, { message: 'masukkan instansi' }),
		email: userItem
			? z.string().optional()
			: z.string().min(1, { message: 'masukkan email (username)' }),
		password: userItem
			? z.string().optional()
			: z
					.string()
					.min(4, { message: 'masukkan Kata sandi, minimal 4 karakter' }),
		kode_role: z.string().min(1, { message: 'pilih jabatan' }),
	});

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<UserParams>({
		resolver: zodResolver(schemaValidation),
	});

	const { mutateAsync: addUser, isLoading: submitAddLoading } = usePostUser();
	const { mutateAsync: editUser, isLoading: submitEditLoading } = usePutUser();

	const formSubmit = handleSubmit(async (data) => {
		if (userItem) {
			return await editUser(
				{ data: Object.assign(data, { id: userItem.id }) },
				{
					onSuccess: async () => {
						onSuccess();
						layoutDisclosure.onClose?.();
					},
				}
			);
		} else {
			return await addUser(
				{ data },
				{
					onSuccess: async () => {
						onSuccess();
						layoutDisclosure.onClose?.();
					},
				}
			);
		}
	});

	React.useEffect(() => {
		reset();
	}, [reset, layoutDisclosure]);

	return (
		<Modal
			isOpen={layoutDisclosure.isOpen}
			onClose={layoutDisclosure.onClose}
			size="3xl"
		>
			<ModalOverlay />
			<ModalContent>
				<ModalHeader borderBottom="1px solid" borderColor="gray.200">
					<Text fontSize="md">{userItem ? 'Ubah' : 'Tambah'} Pengguna</Text>
				</ModalHeader>
				<ModalCloseButton />
				<ModalBody mt={4}>
					<form onSubmit={formSubmit}>
						<Grid templateColumns="repeat(2, 1fr)" gap={4}>
							<GridItem w="100%">
								<FormControl isInvalid={!!errors.name}>
									<FormLabel
										htmlFor="name"
										fontSize="sm"
										fontWeight="normal"
										mb={0}
									>
										Nama Lengkap
									</FormLabel>
									<Input
										type="text"
										_focusVisible={{
											outline: 'none',
										}}
										{...register('name')}
										autoComplete="off"
										defaultValue={userItem?.name}
										fontSize="sm"
										placeholder="Masukkan nama lengkap"
									/>
									<FormErrorMessage>{errors?.name?.message}</FormErrorMessage>
								</FormControl>
							</GridItem>
							<GridItem w="100%">
								<FormControl isInvalid={!!errors.phone}>
									<FormLabel
										htmlFor="phone"
										fontSize="sm"
										fontWeight="normal"
										mb={0}
									>
										Nomor HP
									</FormLabel>
									<Input
										type="text"
										_focusVisible={{
											outline: 'none',
										}}
										{...register('phone')}
										autoComplete="off"
										defaultValue={userItem?.phone}
										fontSize="sm"
										placeholder="Masukkan nomor HP"
									/>
									<FormErrorMessage>{errors?.phone?.message}</FormErrorMessage>
								</FormControl>
							</GridItem>
							<GridItem w="100%">
								<FormControl isInvalid={!!errors.kode_instansi}>
									<FormLabel
										htmlFor="kode_instansi"
										fontSize="sm"
										fontWeight="normal"
										mb={0}
									>
										Instansi
									</FormLabel>
									<Select
										_focusVisible={{
											outline: 'none',
										}}
										{...register('kode_instansi')}
										autoComplete="off"
										defaultValue={userItem?.kode_instansi}
										borderColor="gray.300"
										placeholder="Pilih Instansi"
										fontSize="sm"
									>
										<option value="Kemenag RI">Kemenag RI</option>
										<option value="Lainnya">Lainnya</option>
									</Select>
									<FormErrorMessage>
										{errors?.kode_instansi?.message}
									</FormErrorMessage>
								</FormControl>
							</GridItem>
							<GridItem w="100%">
								<FormControl isInvalid={!!errors.kode_role}>
									<FormLabel
										htmlFor="kode_role"
										fontSize="sm"
										fontWeight="normal"
										mb={0}
									>
										Jabatan Pengguna
									</FormLabel>
									<Select
										_focusVisible={{
											outline: 'none',
										}}
										{...register('kode_role')}
										autoComplete="off"
										defaultValue={userItem?.kode_role}
										borderColor="gray.300"
										placeholder="Pilih Jabatan"
										fontSize="sm"
									>
										<option value="admin">Admin</option>
										<option value="pemeriksa">Pemeriksa</option>
									</Select>
									<FormErrorMessage>
										{errors?.kode_role?.message}
									</FormErrorMessage>
								</FormControl>
							</GridItem>
							<GridItem w="100%">
								<FormControl isInvalid={!!errors.email}>
									<FormLabel
										htmlFor="email"
										fontSize="sm"
										fontWeight="normal"
										mb={0}
									>
										Email (Username)
									</FormLabel>
									<Input
										type="text"
										_focusVisible={{
											outline: 'none',
										}}
										{...register('email')}
										autoComplete="off"
										defaultValue={userItem?.email}
										fontSize="sm"
										placeholder="Masukkan email (username) pengguna"
										disabled={!!userItem}
									/>
									<FormErrorMessage>{errors?.email?.message}</FormErrorMessage>
								</FormControl>
							</GridItem>
							<GridItem w="100%">
								<FormControl isInvalid={!!errors.password}>
									<FormLabel
										htmlFor="password"
										fontSize="sm"
										fontWeight="normal"
										mb={0}
									>
										{userItem
											? 'Atur ulang Kata sandi (Opsional)'
											: 'Kata sandi'}
									</FormLabel>
									<Input
										type="text"
										_focusVisible={{
											outline: 'none',
										}}
										{...register('password')}
										autoComplete="off"
										defaultValue={userItem?.password}
										fontSize="sm"
										placeholder="Masukkan Kata sandi"
									/>
									<FormErrorMessage>
										{errors?.password?.message}
									</FormErrorMessage>
								</FormControl>
							</GridItem>
						</Grid>
						<Flex w="full" justify="flex-end" my={6}>
							<Button
								bg="blue.600"
								color="white"
								colorScheme="blue"
								type="submit"
								fontWeight="normal"
								textAlign="center"
								isLoading={submitAddLoading || submitEditLoading}
							>
								{userItem ? 'Simpan' : 'Tambahkan'}
							</Button>
						</Flex>
					</form>
				</ModalBody>
			</ModalContent>
		</Modal>
	);
};

export default PopupUser;
