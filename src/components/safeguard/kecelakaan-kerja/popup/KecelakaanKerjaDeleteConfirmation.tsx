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
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';
import * as React from 'react';
import { TiWarningOutline } from 'react-icons/ti';

import { useDeleteKecelakaanKerja } from '@/http/kecelakaan-kerja/hooks/useDeleteKecelakaanKerja';

import { KecelakaanKerja } from '@/types/safeguard/kecelakaan-kerja/kecelakaanKerja';

export interface KecelakaanKerjaDeleteConfirmationProps {
	layoutDisclosure: UseDisclosureReturn;
	kecelakaanKerjaData?: KecelakaanKerja;
}

/**
 * Component delete confirm kecelakaan kerja
 * @date 06/06/2023 - 13:08:31
 *
 * @param {{ layoutDisclosure: any; kecelakaanKerjaData: any; }} { layoutDisclosure, kecelakaanKerjaData }
 * @returns {*}
 */
const KecelakaanKerjaDeleteConfirmation: React.FC<
	KecelakaanKerjaDeleteConfirmationProps
> = ({ layoutDisclosure, kecelakaanKerjaData }) => {
	const { mutate: deleteKecelakaanKerja, isLoading } =
		useDeleteKecelakaanKerja();

	const handleDeleteKecelakaanKerja = () => {
		return deleteKecelakaanKerja(
			{ id: kecelakaanKerjaData?.id ?? '' },
			{
				onSuccess: () => {
					layoutDisclosure.onClose?.();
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
						<Text fontSize="md">Hapus Data Kecelakaan Kerja</Text>
					</HStack>
				</ModalHeader>
				<ModalBody ml={8} mr={2} py={3} fontSize="14px">
					<Text textAlign="justify">
						Apakah Anda yakin ingin menghapus data kecelakaan kerja pada{' '}
						{kecelakaanKerjaData?.waktu_kejadian &&
							format(
								parseISO(kecelakaanKerjaData?.waktu_kejadian || ''),
								'd MMMM yyyy HH:mm',
								{
									locale: id,
								}
							)}
						?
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
							onClick={() => handleDeleteKecelakaanKerja()}
							isDisabled={isLoading}
						>
							Hapus
						</Button>
					</Flex>
				</ModalFooter>
			</ModalContent>
		</Modal>
	);
};

export default KecelakaanKerjaDeleteConfirmation;
