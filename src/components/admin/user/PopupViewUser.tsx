import {
	HStack,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	Stack,
	Text,
	UseDisclosureReturn,
} from '@chakra-ui/react';
import * as React from 'react';

import { toCapitalize } from '@/util/convertText';

import { User } from '@/types/user/user';

export interface PopupDetailTableProps {
	layoutDisclosure: UseDisclosureReturn;
	userData: User | null;
}

const PopupViewUser: React.FC<PopupDetailTableProps> = ({
	layoutDisclosure,
	userData,
}) => {
	return (
		<Modal
			isOpen={layoutDisclosure.isOpen}
			onClose={layoutDisclosure.onClose}
			size="md"
			scrollBehavior="inside"
		>
			<ModalOverlay />
			<ModalContent rounded="md">
				<ModalHeader py={3} borderBottom="1px solid" borderColor="gray.300">
					<Text fontSize="md">Profil Pengguna</Text>
				</ModalHeader>
				<ModalCloseButton />
				<ModalBody fontSize="16px" my={2}>
					<Stack spacing={1}>
						<HStack>
							<Text w="30%">Nama lengkap</Text>
							<Text w="5%">:</Text>
							<Text>{userData?.name}</Text>
						</HStack>
						<HStack>
							<Text w="30%">Nomor HP</Text>
							<Text w="5%">:</Text>
							<Text>{userData?.phone}</Text>
						</HStack>
						<HStack>
							<Text w="30%">Instansi</Text>
							<Text w="5%">:</Text>
							<Text>{userData?.kode_instansi}</Text>
						</HStack>
						<HStack>
							<Text w="30%">Email</Text>
							<Text w="5%">:</Text>
							<Text>{userData?.email}</Text>
						</HStack>
						<HStack>
							<Text w="30%">Jabatan</Text>
							<Text w="5%">:</Text>
							<Text>{toCapitalize(userData?.kode_role)}</Text>
						</HStack>
					</Stack>
				</ModalBody>
			</ModalContent>
		</Modal>
	);
};

export default PopupViewUser;
