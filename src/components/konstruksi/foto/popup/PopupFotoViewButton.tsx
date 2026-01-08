import { Button, Icon, useDisclosure } from '@chakra-ui/react';
import { IoEyeOutline } from 'react-icons/io5';

import PopupPreviewFile from '@/components/general/file_input/PopupPreviewFile';

import { FieldItem } from '@/types/konstruksi/foto/fotoKonstruksi';

interface PopupFotoViewButtonProps {
	fotoItem?: FieldItem;
}

/**
 * Popup to view photo documentation
 * @date 27/06/2023 - 17:24:26
 *
 * @param {{ aduanItem: any; }} { aduanItem }
 * @returns {*}
 */
const PopupFotoViewButton: React.FC<PopupFotoViewButtonProps> = ({
	fotoItem,
}) => {
	const disclosure = useDisclosure();

	return (
		<>
			<Button
				size="sm"
				border="1px solid"
				borderColor="gray.300"
				bg="white"
				fontWeight={500}
				rightIcon={<Icon as={IoEyeOutline} color="gray.600" fontSize={16} />}
				onClick={() => disclosure.onOpen()}
			>
				Lihat
			</Button>
			<PopupPreviewFile
				layoutDisclosure={disclosure}
				fileUrl={fotoItem?.url_foto ?? ''}
			/>
		</>
	);
};

export default PopupFotoViewButton;
