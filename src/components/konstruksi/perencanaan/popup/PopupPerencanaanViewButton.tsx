import { Button, Icon, useDisclosure } from '@chakra-ui/react';
import { IoEyeOutline } from 'react-icons/io5';

import PopupPreviewFile from '@/components/general/file_input/PopupPreviewFile';

import { FieldItem } from '@/types/perencanaan/perencanaanTypes';

interface PopupPerencanaanViewButtonProps {
	dataItem?: FieldItem;
}

/**
 * Popup to view photo documentation
 * @date 27/06/2023 - 17:24:26
 *
 * @param {{ aduanItem: any; }} { aduanItem }
 * @returns {*}
 */
const PopupPerencanaanViewButton: React.FC<PopupPerencanaanViewButtonProps> = ({
	dataItem,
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
				fileUrl={dataItem?.url_perencanaan?.toString() ?? ''}
			/>
		</>
	);
};

export default PopupPerencanaanViewButton;
