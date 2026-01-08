import {
	Grid,
	GridItem,
	Image,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	Text,
	UseDisclosureReturn,
} from '@chakra-ui/react';
import * as React from 'react';

import { Berkas } from '@/types/pengadaan/allPengadaan';

export interface PopupDetailTableProps {
	komponenId: number;
	title: string;
	filePengadaan: Berkas[];
	layoutDisclosure: UseDisclosureReturn;
}

const PopupImagePreview: React.FC<PopupDetailTableProps> = ({
	komponenId,
	title,
	filePengadaan,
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
			<ModalContent>
				<ModalHeader>
					<Text fontSize="14px">
						{title} <b>Komponen {komponenId}</b>
					</Text>
				</ModalHeader>
				<ModalCloseButton />
				<ModalBody mb={4}>
					<Grid templateColumns="repeat(4, 1fr)" gap={3}>
						{filePengadaan?.map((img) => (
							<GridItem key={img.id} mb={1}>
								<Image
									boxSize="120px"
									borderRadius="md"
									objectFit="cover"
									src={img.file}
									alt={img.name}
								/>
							</GridItem>
						))}
					</Grid>
				</ModalBody>
			</ModalContent>
		</Modal>
	);
};

export default PopupImagePreview;
