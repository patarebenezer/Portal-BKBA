import { Icon, IconButton, useDisclosure } from '@chakra-ui/react';
import { FaSearchPlus } from 'react-icons/fa';

import PopupImagePreview from '@/components/general/image_input/PopupImagePreview';

import { BerkasFotoKotakAduan } from '@/types/safeguard/kotak-aduan/kotakAduan';

interface PopupPreviewButtonProps {
	fotoItem: BerkasFotoKotakAduan;
}

/**
 * Function to create an interactive button that displays content preview in a popup
 * @date 05/06/2023 - 18:47:57
 *
 * @param {{ fotoItem: any; }} {
  fotoItem,
}
 * @returns {*}
 */
const PopupPreviewButton: React.FC<PopupPreviewButtonProps> = ({
	fotoItem,
}) => {
	const disclosure = useDisclosure();

	return (
		<>
			<IconButton
				position="absolute"
				zIndex={2}
				outline="none"
				left={0}
				color="white"
				background="transparent"
				_hover={{ bg: 'transparent' }}
				aria-label="delete-foto"
				onClick={() => disclosure.onOpen()}
				icon={<Icon as={FaSearchPlus} color="red.500" />}
			/>
			<PopupImagePreview
				layoutDisclosure={disclosure}
				fileUrl={fotoItem.file_url}
				fileName={fotoItem.nama_file}
			/>
		</>
	);
};

export default PopupPreviewButton;
