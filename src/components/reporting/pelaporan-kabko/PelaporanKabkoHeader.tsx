import {
	Box,
	Flex,
	Icon,
	Input,
	InputGroup,
	InputRightElement,
	Select,
	Stack,
	Text,
} from '@chakra-ui/react';
import * as React from 'react';
import { HiSearch } from 'react-icons/hi';

export interface PelaporanKabkoHeaderProps {}

/**
 * Filter pelaporan kabkota
 * @date 16/06/2023 - 16:53:12
 *
 * @returns {*}
 */
const PelaporanKabkoHeader: React.FC<PelaporanKabkoHeaderProps> = () => {
	const [search, setSearch] = React.useState<string>('');

	return (
		<Flex
			alignItems="center"
			justifyContent="space-between"
			flexDirection={['column', 'row']}
			w="full"
			mb={5}
		>
			<Text
				fontSize={{ base: '12px', md: '14px', lg: '16px' }}
				fontWeight={600}
			>
				Pelaporan BKBA Madrasah di Jawa Timur
			</Text>
			<Stack spacing={2} direction={['column', 'row']}>
				<Box>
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
							placeholder="Cari Kabupaten/Kota"
						/>
						<InputRightElement pointerEvents="none">
							<Icon as={HiSearch} color="gray.500" boxSize={5} />
						</InputRightElement>
					</InputGroup>
				</Box>
				<Select fontSize="sm" w="auto" id="tahun" placeholder="Tahun">
					<option value="2022">2022</option>
					<option value="2023">2023</option>
				</Select>
			</Stack>
		</Flex>
	);
};

export default PelaporanKabkoHeader;
