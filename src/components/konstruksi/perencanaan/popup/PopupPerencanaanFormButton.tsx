import { Button, Icon, useDisclosure } from '@chakra-ui/react';
import { BiPencil } from 'react-icons/bi';
import { HiOutlineUpload } from 'react-icons/hi';

import PerencanaanForm from '@/components/konstruksi/perencanaan/popup/PerencanaanForm';

import { FieldItem } from '@/types/perencanaan/perencanaanTypes';

interface PopupPerencanaanFormButtonProps {
	perencanaanItem?: FieldItem;
}

/**
 * Popup to add or change photo documentation
 * @date 03/07/2023 - 15:47:13
 *
 * @returns {*}
 */
const PopupPerencanaanFormButton: React.FC<PopupPerencanaanFormButtonProps> = ({
	perencanaanItem,
}) => {
	const disclosure = useDisclosure();

	return (
		<>
			{perencanaanItem?.url_perencanaan ? (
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
			<PerencanaanForm
				layoutDisclosure={disclosure}
				dataItem={perencanaanItem}
			/>
		</>
	);
};

export default PopupPerencanaanFormButton;
