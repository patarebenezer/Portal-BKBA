import { Button, Icon, useDisclosure } from '@chakra-ui/react';
import { BiPencil } from 'react-icons/bi';
import { HiOutlineUpload } from 'react-icons/hi';

import FotoForm from '@/components/konstruksi/foto/popup/FotoForm';

import { FieldItem } from '@/types/konstruksi/foto/fotoKonstruksi';

interface PopupFotoFormButtonProps {
	fotoItem?: FieldItem;
}

/**
 * Popup to add or change photo documentation
 * @date 27/06/2023 - 18:16:13
 *
 * @returns {*}
 */
const PopupFotoFormButton: React.FC<PopupFotoFormButtonProps> = ({
	fotoItem,
}) => {
	const disclosure = useDisclosure();

	return (
		<>
			{fotoItem?.url_foto ? (
				<Button
					size="sm"
					border="1px solid"
					borderColor="gray.300"
					bg="white"
					fontWeight={500}
					rightIcon={<Icon as={BiPencil} color="gray.600" fontSize={16} />}
					onClick={() => disclosure.onOpen()}
				>
					Ubah
				</Button>
			) : (
				<Button
					size="sm"
					border="1px solid"
					borderColor="gray.300"
					bg="white"
					fontWeight={500}
					rightIcon={
						<Icon as={HiOutlineUpload} color="gray.600" fontSize={16} />
					}
					onClick={() => disclosure.onOpen()}
				>
					Unggah
				</Button>
			)}
			<FotoForm layoutDisclosure={disclosure} fotoItem={fotoItem} />
		</>
	);
};

export default PopupFotoFormButton;
