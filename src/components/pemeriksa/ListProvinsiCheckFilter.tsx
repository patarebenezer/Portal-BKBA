import {
	Box,
	Checkbox,
	CheckboxGroup,
	Grid,
	HStack,
	Icon,
	Input,
	InputGroup,
	InputRightElement,
	Tag,
	TagCloseButton,
	TagLabel,
} from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';
import { HiSearch } from 'react-icons/hi';

import {
	initialFilterPemeriksa,
	initialFilterProvinsi,
} from '@/store/pemeriksa';

import { useProvinsi } from '@/http/pemeriksa/hooks/useGetProvinsi';

const ListProvinsiCheckFilter = () => {
	const [filter, setFilter] = useAtom(initialFilterPemeriksa);
	const [filterProvinsi] = useAtom(initialFilterProvinsi);
	const [searchProv, setSearchProv] = React.useState<string>('');
	const { data: provinsiData } = useProvinsi(filterProvinsi);

	const handleRemoveSelectedProv = (selectedItem: string | number) => {
		setFilter((prev) => ({
			...prev,
			prov: prev?.prov?.filter((provItem) => provItem !== selectedItem),
		}));
	};

	return (
		<>
			<HStack spacing={0} flexWrap="wrap" gap={1} pb={2}>
				{provinsiData
					?.filter((provFilterItem) =>
						filter?.prov?.includes(provFilterItem.kode)
					)
					.map((provItem, index) => {
						return (
							<Tag
								size="sm"
								key={Number(index)}
								borderRadius="full"
								variant="solid"
								colorScheme="green"
								cursor="pointer"
								onClick={() => handleRemoveSelectedProv(provItem.kode)}
							>
								<TagLabel>{provItem.nama}</TagLabel>
								<TagCloseButton />
							</Tag>
						);
					})}
			</HStack>
			<InputGroup mb={2} size="sm">
				<Input
					className="Input"
					rounded="md"
					px={2}
					py={1}
					bg="white"
					onChange={(e) => setSearchProv(e.target.value)}
					fontSize="xs"
					_placeholder={{
						color: 'gray',
					}}
					placeholder="Cari"
				/>
				<InputRightElement pointerEvents="none">
					<Icon as={HiSearch} color="gray.500" boxSize={4} />
				</InputRightElement>
			</InputGroup>
			<Box height="100px" px={1} overflowY="auto">
				<CheckboxGroup
					colorScheme="blue"
					value={filter.prov}
					onChange={(value) =>
						setFilter((prev) => ({
							...prev,
							prov: value,
						}))
					}
				>
					<Grid templateColumns="repeat(2, 1fr)" gap={1}>
						{provinsiData
							?.filter(
								(filter) =>
									filter.nama
										.toLowerCase()
										.includes(searchProv.toLowerCase()) ||
									filter.nama.toLowerCase() === ''
							)
							.map((pronvisiItem, index) => {
								return (
									<Checkbox
										key={Number(index)}
										size="sm"
										value={pronvisiItem.kode}
									>
										{pronvisiItem.nama}
									</Checkbox>
								);
							})}
					</Grid>
				</CheckboxGroup>
			</Box>
		</>
	);
};

export default ListProvinsiCheckFilter;
