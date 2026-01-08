import {
	Button,
	Center,
	Flex,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalOverlay,
	Text,
	UseDisclosureReturn,
	VStack,
} from '@chakra-ui/react';
import * as React from 'react';

import { ModeUpload } from '@/components/popup/PopupType';

import { useDeleteFotoBerkasRealisasi } from '@/http/berkas/hooks/useDeleteFotoBerkasRealisasi';
import { useDeleteFotoBerkasSpj } from '@/http/berkas/hooks/useDeleteFotoBerkasSpj';

export interface PopupDetailTableProps {
	berkasId: number;
	layoutDisclosure: UseDisclosureReturn;
	modeDelete?: ModeUpload;
	onDeleteSuccess: (berkas_id: number) => void;
}

const PopupDeleteButton: React.FC<PopupDetailTableProps> = ({
	berkasId,
	layoutDisclosure,
	modeDelete,
	onDeleteSuccess,
}) => {
	const { mutate: deleteFotoRealisasi } = useDeleteFotoBerkasRealisasi();
	const { mutate: deleteFotoSpj } = useDeleteFotoBerkasSpj();
	const isSpj = modeDelete === ModeUpload.SPJ;

	const deleteImage = (berkas_id: number) => {
		if (isSpj) {
			return deleteFotoSpj(
				{ params: { berkas_id } },
				{
					onSuccess: () => {
						onDeleteSuccess(berkas_id);
						layoutDisclosure.onClose();
					},
				}
			);
		} else {
			return deleteFotoRealisasi(
				{ params: { berkas_id } },
				{
					onSuccess: () => {
						onDeleteSuccess(berkas_id);
						layoutDisclosure.onClose();
					},
				}
			);
		}
	};
	return (
		<Modal
			isOpen={layoutDisclosure.isOpen}
			onClose={layoutDisclosure.onClose}
			size="sm"
			isCentered
		>
			<ModalOverlay />
			<ModalContent>
				<ModalCloseButton />
				<ModalBody mt={10}>
					<Center>
						<VStack>
							<Text fontWeight="semibold">Yakin ingin menghapus gambar?</Text>
							<Flex w="full" gap={4} placeItems="center" p={6}>
								<Button
									colorScheme="gray"
									fontWeight="normal"
									onClick={layoutDisclosure.onClose}
									textAlign="center"
									border="1px"
									borderColor="green.500"
									w="full"
								>
									Batalkan
								</Button>
								<Button
									colorScheme="green"
									fontWeight="normal"
									textAlign="center"
									w="full"
									onClick={() => deleteImage(berkasId)}
								>
									Ya, Hapus
								</Button>
							</Flex>
						</VStack>
					</Center>
				</ModalBody>
			</ModalContent>
		</Modal>
	);
};

export default PopupDeleteButton;
