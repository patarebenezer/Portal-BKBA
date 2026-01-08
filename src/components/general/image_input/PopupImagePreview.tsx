import {
	Alert,
	AlertIcon,
	AlertTitle,
	Box,
	Image,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	Skeleton,
	Text,
	UseDisclosureReturn,
} from '@chakra-ui/react';
import * as React from 'react';
import { useTimeout } from 'react-use';

export interface PopupImagePreviewProps {
	fileUrl?: string;
	fileName?: string;
	layoutDisclosure: UseDisclosureReturn;
	previewHeight?: string;
}

/**
 * Popup to display images
 * @date 05/06/2023 - 18:44:58
 *
 * @param {{ fileUrl: any; fileName: any; layoutDisclosure: any; previewHeight?: string; }} {
	fileUrl,
	fileName,
	layoutDisclosure,
	previewHeight = '600px',
}
 * @returns {*}
 */
const PopupImagePreview: React.FC<PopupImagePreviewProps> = ({
	fileUrl,
	fileName,
	layoutDisclosure,
	previewHeight = '600px',
}) => {
	const [previewError, setPreviewError] = React.useState<React.SyntheticEvent<
		HTMLImageElement,
		Event
	> | null>(null);

	// Defer loading external image as Google Object Storage
	// takes a while to generate the image.
	const timeoutSecond = 3000;
	const [isReady] = useTimeout(timeoutSecond);

	const isLoaded = Boolean(isReady());

	if (previewError && isLoaded) {
		return (
			<Box>
				<Alert status="error">
					<AlertIcon />
					<AlertTitle mr={2}>
						Terjadi kesalahan dalam memuat gambar, silakan coba lagi.
					</AlertTitle>
				</Alert>
			</Box>
		);
	}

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
					<Text fontSize="md">{fileName}</Text>
				</ModalHeader>
				<ModalCloseButton />
				<ModalBody>
					<Box
						w="full"
						my={4}
						display="flex"
						flexDirection="column"
						alignItems="center"
						justifyContent="center"
					>
						<Skeleton isLoaded={isLoaded}>
							<Image
								src={fileUrl}
								alt="image-preview"
								w="auto"
								maxH={[
									`calc(${previewHeight} / 2)`,
									`calc(${previewHeight} - 10px)`,
								]}
								loading="lazy"
								onError={(error) => {
									if (isLoaded) {
										console.error(error);
										setPreviewError(error);
									}
								}}
							/>
						</Skeleton>
					</Box>
				</ModalBody>
			</ModalContent>
		</Modal>
	);
};

export default PopupImagePreview;
