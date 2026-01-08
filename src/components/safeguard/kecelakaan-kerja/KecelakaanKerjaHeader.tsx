import {
	Button,
	Flex,
	Icon,
	Input,
	InputGroup,
	InputRightElement,
	Stack,
} from '@chakra-ui/react';
import * as React from 'react';
import { HiSearch } from 'react-icons/hi';
import { IoDownloadOutline } from 'react-icons/io5';

import PopupCreateButton from '@/components/safeguard/kecelakaan-kerja/popup/PopupCreateButton';

import { useDownloadKecelakaanKerja } from '@/http/download/hooks/useDownloadKecelakaanKerjaFile';

export interface KecelakaanKerjaHeaderProps {}

/**
 * Components include add and download button
 * @date 06/06/2023 - 13:04:14
 *
 * @returns {*}
 */
const KecelakaanKerjaHeader: React.FC<KecelakaanKerjaHeaderProps> = () => {
	const [search, setSearch] = React.useState<string>('');

	const { downloadKecelakaanKerja, isLoading } = useDownloadKecelakaanKerja();

	return (
		<Flex
			alignItems="center"
			justifyContent="space-between"
			flexDirection={['column', 'row']}
			w="full"
			mb={5}
		>
			<Stack direction={{ base: 'column', md: 'row' }}>
				<PopupCreateButton />
				<Button
					fontSize={{ base: '10px', md: '14px', lg: '14px' }}
					fontWeight={500}
					rightIcon={<Icon as={IoDownloadOutline} ml={2} />}
					color="white"
					border="1px solid"
					bg="purple.600"
					_hover={{ bg: 'tranparent' }}
					h={{ base: '30px', md: '40px', lg: '40px' }}
					onClick={() => downloadKecelakaanKerja()}
					isDisabled={isLoading}
				>
					Unduh Lampiran
				</Button>
			</Stack>
			<Stack>
				<InputGroup>
					<Input
						className="Input"
						bg="white"
						fontSize="sm"
						w={{ base: 'auto', lg: '300px' }}
						variant="outline"
						_placeholder={{
							color: 'gray',
						}}
						value={search}
						onChange={(event) => setSearch(event.target.value)}
						placeholder="Cari Kecelakaan Kerja"
					/>
					<InputRightElement pointerEvents="none">
						<Icon as={HiSearch} color="gray.500" boxSize={5} />
					</InputRightElement>
				</InputGroup>
			</Stack>
		</Flex>
	);
};

export default KecelakaanKerjaHeader;
