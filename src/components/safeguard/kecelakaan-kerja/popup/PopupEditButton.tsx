import { Button, useDisclosure } from '@chakra-ui/react';

import KecelakaanKerjaForm from '@/components/safeguard/kecelakaan-kerja/popup/KecelakaanKerjaForm';

import { KecelakaanKerja } from '@/types/safeguard/kecelakaan-kerja/kecelakaanKerja';

interface PopupEditButtonProps {
	kecelakaanKerjaItem: KecelakaanKerja;
}

const PopupEditButton: React.FC<PopupEditButtonProps> = ({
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
				Ubah
			</Button>
			<KecelakaanKerjaForm
				layoutDisclosure={disclosure}
				kecelakaanKerjaItem={kecelakaanKerjaItem}
			/>
		</>
	);
};

export default PopupEditButton;
