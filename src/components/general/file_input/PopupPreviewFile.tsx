import {
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	Text,
	UseDisclosureReturn,
} from '@chakra-ui/react';
import dynamic from 'next/dynamic';
import * as React from 'react';

const PreviewFile = dynamic(
	() => import('@/components/general/file_input/PreviewFile'),
	{
		ssr: false,
	}
);

export interface PopupPreviewFileProps {
	fileUrl: string;
	fileName?: string;
	layoutDisclosure: UseDisclosureReturn;
}

/**
 * Popup to display document
 * @date 09/06/2023 - 15:16:04
 *
 * @param {{ fileUrl: any; layoutDisclosure: any; fileName: any; }} {
	fileUrl,
	layoutDisclosure,
	fileName,
}
 * @returns {*}
 */
const PopupPreviewFile: React.FC<PopupPreviewFileProps> = ({
	fileUrl,
	layoutDisclosure,
	fileName,
}) => {
	return (
		<Modal
			isOpen={layoutDisclosure.isOpen}
			onClose={layoutDisclosure.onClose}
			size="lg"
			scrollBehavior="inside"
		>
			<ModalOverlay />
			<ModalContent rounded="md">
				<ModalHeader pb={6}>
					<Text fontSize="md">{fileName}</Text>
				</ModalHeader>
				<ModalCloseButton />
				<ModalBody>
					<PreviewFile file={fileUrl} />
				</ModalBody>
			</ModalContent>
		</Modal>
	);
};

export default PopupPreviewFile;
