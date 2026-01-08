import {
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
} from '@chakra-ui/react';

interface ModalProps {
	isOpen: boolean;
	sizeModal?: string;
	title?: string;
	children?: React.ReactNode;
	onClose: () => void;
}
export const ModalComponent: React.FC<ModalProps> = ({
	isOpen,
	sizeModal,
	title,
	children,
	onClose,
}) => {
	return (
		<Modal isOpen={isOpen} onClose={onClose} size={sizeModal} isCentered>
			<ModalOverlay />
			<ModalContent>
				<ModalCloseButton />
				<ModalHeader>{title}</ModalHeader>
				<ModalBody>{children}</ModalBody>
			</ModalContent>
		</Modal>
	);
};
