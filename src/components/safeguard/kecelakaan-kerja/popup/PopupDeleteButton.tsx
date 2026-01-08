import { Button, useDisclosure } from '@chakra-ui/react';

import KecelakaanKerjaDeleteConfirmation from '@/components/safeguard/kecelakaan-kerja/popup/KecelakaanKerjaDeleteConfirmation';

import { KecelakaanKerja } from '@/types/safeguard/kecelakaan-kerja/kecelakaanKerja';

interface PopupDeleteButtonProps {
	kecelakaanKerjaItem: KecelakaanKerja;
}

const PopupDeleteButton: React.FC<PopupDeleteButtonProps> = ({
	kecelakaanKerjaItem,
}) => {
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
			<KecelakaanKerjaDeleteConfirmation
				layoutDisclosure={disclosure}
				kecelakaanKerjaData={kecelakaanKerjaItem}
			/>
		</>
	);
};

export default PopupDeleteButton;
