import { Button, useDisclosure } from '@chakra-ui/react';

import PopupPreviewFile from '@/components/general/file_input/PopupPreviewFile';
import PopupImagePreview from '@/components/general/image_input/PopupImagePreview';

import { Aduan } from '@/types/safeguard/aduan/aduan';

interface PopupViewButtonProps {
	aduanItem: Aduan;
}

const PopupViewButton: React.FC<PopupViewButtonProps> = ({ aduanItem }) => {
	const disclosure = useDisclosure();
	const aduanFile = aduanItem.lampiran_aduan_file as string;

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
				Lihat
			</Button>
			{aduanFile?.toLowerCase().includes('.pdf') ? (
				<PopupPreviewFile layoutDisclosure={disclosure} fileUrl={aduanFile} />
			) : (
				<PopupImagePreview layoutDisclosure={disclosure} fileUrl={aduanFile} />
			)}
		</>
	);
};

export default PopupViewButton;
