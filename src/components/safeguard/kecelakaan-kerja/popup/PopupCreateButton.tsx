import { Button, Icon, useDisclosure } from '@chakra-ui/react';
import * as React from 'react';
import { BiPlusCircle } from 'react-icons/bi';

import KecelakaanKerjaForm from '@/components/safeguard/kecelakaan-kerja/popup/KecelakaanKerjaForm';
export interface PopupCreateButtonProps {}

const PopupCreateButton: React.FC<PopupCreateButtonProps> = () => {
	const disclosure = useDisclosure();

	return (
		<>
			<Button
				fontSize={{ base: '10px', md: '14px', lg: '14px' }}
				fontWeight={500}
				color="white"
				borderColor="blue.700"
				border="1px solid"
				bg="blue.600"
				_hover={{ bg: 'tranparent' }}
				h={{ base: '30px', md: '40px', lg: '40px' }}
				onClick={() => disclosure.onOpen()}
				rightIcon={<Icon as={BiPlusCircle} fontSize={16} />}
			>
				Tambah Baru
			</Button>
			<KecelakaanKerjaForm layoutDisclosure={disclosure} />
		</>
	);
};

export default PopupCreateButton;
