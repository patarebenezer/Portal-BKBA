import { Button, useDisclosure } from '@chakra-ui/react';

import AduanDeleteConfirmation from '@/components/safeguard/aduan/popup/AduanDeleteConfirmation';

import { Aduan } from '@/types/safeguard/aduan/aduan';

interface PopupDeleteButtonProps {
	aduanItem: Aduan;
}

const PopupDeleteButton: React.FC<PopupDeleteButtonProps> = ({ aduanItem }) => {
	const disclosure = useDisclosure();

	return (
		<>
			<Button
				size="sm"
				fontWeight={500}
				borderRadius="base"
				bg="white"
				w="70px"
				border="1px solid"
				borderColor="gray.300"
				onClick={() => disclosure.onOpen()}
			>
				Hapus
			</Button>
			<AduanDeleteConfirmation
				layoutDisclosure={disclosure}
				aduanData={aduanItem}
			/>
		</>
	);
};

export default PopupDeleteButton;
