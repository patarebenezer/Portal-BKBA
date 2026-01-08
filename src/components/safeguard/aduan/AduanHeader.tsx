import {
	Flex,
	Icon,
	Input,
	InputGroup,
	InputRightElement,
	Stack,
} from '@chakra-ui/react';
import * as React from 'react';
import { BiPlusCircle } from 'react-icons/bi';
import { HiSearch } from 'react-icons/hi';

import ButtonLink from '@/components/links/ButtonLink';

export interface AduanHeaderProps {}

/**
 * Header table aduan page
 * @date 07/06/2023 - 09:38:01
 *
 * @returns {*}
 */
const AduanHeader: React.FC<AduanHeaderProps> = () => {
	const [search, setSearch] = React.useState<string>('');

	return (
		<Flex
			alignItems="center"
			justifyContent="space-between"
			flexDirection={['column', 'row']}
			w="full"
			mb={5}
		>
			<Stack direction={{ base: 'column', md: 'row' }}>
				<ButtonLink
					href="/madrasah/safeguard/aduan/form"
					buttonProps={{
						color: 'white',
						bg: 'blue.600',
						_hover: { bg: 'tranparent' },
						borderColor: 'blue.700',
						border: '1px solid',
						rightIcon: <Icon as={BiPlusCircle} fontSize={16} />,
						fontWeight: 500,
						fontSize: ['xs', 'sm'],
					}}
				>
					Tambah Aduan
				</ButtonLink>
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
						placeholder="Cari Aduan"
					/>
					<InputRightElement pointerEvents="none">
						<Icon as={HiSearch} color="gray.500" boxSize={5} />
					</InputRightElement>
				</InputGroup>
			</Stack>
		</Flex>
	);
};

export default AduanHeader;
