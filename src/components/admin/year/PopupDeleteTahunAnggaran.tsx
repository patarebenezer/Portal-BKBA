import {
	Button,
	Flex,
	HStack,
	Icon,
	Modal,
	ModalBody,
	ModalContent,
	ModalFooter,
	ModalHeader,
	ModalOverlay,
	Text,
	UseDisclosureReturn,
} from '@chakra-ui/react';
import * as React from 'react';
import { TiWarningOutline } from 'react-icons/ti';

import { useDeleteTahunAnggaran } from '@/http/tahun/hooks/useDeleteTahunAnggaran';
import { useTahunAnggaran } from '@/http/tahun/hooks/useGetTahunAnggaran';

import { TahunAnggaran } from '@/types/tahun/tahunAnggaran';

export interface PopupDetailTableProps {
	layoutDisclosure: UseDisclosureReturn;
	tahunItem: TahunAnggaran | null;
}

const PopupDeleteTahunAnggaran: React.FC<PopupDetailTableProps> = ({
	layoutDisclosure,
	tahunItem,
}) => {
	const { mutate: deleteTahunAnggaran } = useDeleteTahunAnggaran();
	const { refetch } = useTahunAnggaran();

	const handleDeleteTahunAnggaran = () => {
		return deleteTahunAnggaran(
			{ tahun: tahunItem?.tahun ?? 0 },
			{
				onSuccess: () => {
					refetch();
					layoutDisclosure.onClose();
				},
			}
		);
	};
	return (
		<Modal
			isOpen={layoutDisclosure.isOpen}
			onClose={layoutDisclosure.onClose}
			size="lg"
			scrollBehavior="inside"
		>
			<ModalOverlay />
			<ModalContent rounded="md">
				<ModalHeader pb={0}>
					<HStack>
						<Flex p={1} bg="red.100" rounded="full">
							<Icon
								as={TiWarningOutline}
								bg="red.100"
								fontWeight="bold"
								color="red.500"
								boxSize={4}
							/>
						</Flex>
						<Text fontSize="md">Hapus Tahun Anggaran {tahunItem?.tahun}</Text>
					</HStack>
				</ModalHeader>
				<ModalBody ml={8} mr={2} py={3} fontSize="14px">
					<Text textAlign="justify">
						Apakah Anda yakin ingin menghapus tahun anggaran {tahunItem?.tahun}{' '}
						pada portal BKBA?
					</Text>
				</ModalBody>
				<ModalFooter py={3} bg="gray.100" roundedBottom="md">
					<Flex w="full" justify="flex-end" gap={2}>
						<Button
							fontWeight="normal"
							bg="white"
							color="gray.600"
							border="1px solid"
							borderColor="gray.300"
							size="sm"
							_hover={{
								bg: 'white',
							}}
							onClick={layoutDisclosure.onClose}
						>
							Batal
						</Button>
						<Button
							fontWeight="normal"
							bg="red.600"
							color="white"
							size="sm"
							_hover={{
								bg: 'red.600',
							}}
							onClick={() => handleDeleteTahunAnggaran()}
						>
							Hapus
						</Button>
					</Flex>
				</ModalFooter>
			</ModalContent>
		</Modal>
	);
};

export default PopupDeleteTahunAnggaran;
