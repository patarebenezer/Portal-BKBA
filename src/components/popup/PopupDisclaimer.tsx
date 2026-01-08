import {
	Button,
	Flex,
	HStack,
	Icon,
	Link,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalFooter,
	ModalHeader,
	ModalOverlay,
	Text,
	UseDisclosureReturn,
} from '@chakra-ui/react';
import * as React from 'react';
import { TiWarningOutline } from 'react-icons/ti';

export interface PopupDetailTableProps {
	layoutDisclosure: UseDisclosureReturn;
}

const PopupDisclaimer: React.FC<PopupDetailTableProps> = ({
	layoutDisclosure,
}) => {
	return (
		<Modal
			isOpen={layoutDisclosure.isOpen}
			onClose={layoutDisclosure.onClose}
			size="xl"
			scrollBehavior="inside"
		>
			<ModalOverlay />
			<ModalContent rounded="md">
				<ModalCloseButton mt={2} />
				<ModalHeader>
					<HStack>
						<Flex p={1} bg="red.100" rounded="full">
							<Icon
								as={TiWarningOutline}
								bg="red.100"
								fontWeight="bold"
								color="red.500"
							/>
						</Flex>
						<Text fontSize="xl">Pernyataan Kesesuaian Dokumen Laporan</Text>
					</HStack>
				</ModalHeader>
				<ModalBody ml={9} mr={2} py={0} fontSize="14px">
					<Text textAlign="justify">
						Bersama ini kami selaku pihak madrasah penerima dana BKBA menyatakan
						bahwa segenap dokumen yang diunggah dalam laporan BKBA ini adalah
						sesuai dan sama dengan segenap dokumen laporan yang kami kirimkan ke
						Kemenag Kabupaten/Kota (bagi MI dan MTS) dan atau Kanwil Kemenag
						(bagi MA/MAK).
					</Text>
					<Text my={4} textAlign="justify">
						Jika terjadi perbedaan data dokumen laporan, kami siap
						mempertanggungjawabkan di kemudian hari sesuai dengan peraturan yang
						berlaku.
					</Text>
				</ModalBody>
				<ModalFooter bg="gray.100" roundedBottom="md">
					<Flex w="full" justify="flex-end">
						<Link
							href="/madrasah/report"
							_hover={{
								textDecorationStyle: 'none',
							}}
						>
							<Button
								fontWeight="normal"
								bg="bkba.600"
								color="white"
								size="sm"
								_hover={{
									bg: 'bkba.600',
								}}
							>
								Setuju dan lanjutkan
							</Button>
						</Link>
					</Flex>
				</ModalFooter>
			</ModalContent>
		</Modal>
	);
};

export default PopupDisclaimer;
