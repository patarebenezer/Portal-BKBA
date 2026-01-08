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
import { useDebounce } from 'react-use';

import {
	initialFilterKabKota,
	initialFilterPemeriksa,
	tempSelectedFilterKabKota,
} from '@/store/pemeriksa';

import { useKabupatenKota } from '@/http/pemeriksa/hooks/useGetKabupatenKota';

const ListKabupatenKotaCheckFilter = () => {
	const [filter, setFilter] = useAtom(initialFilterPemeriksa);
	const [selectedKabKota, setSelectedKabKota] = useAtom(
		tempSelectedFilterKabKota
	);
	const [filterKabupatenKota, setFilterKabupatenKota] =
		useAtom(initialFilterKabKota);
	const [searchKabKota, setSearchKabKota] = React.useState<string>('');
	const { data: kabKotaData } = useKabupatenKota(filterKabupatenKota);

	const handleRemoveSelectedKabKota = (selectedItem: string) => {
		setSelectedKabKota(
			selectedKabKota.filter((kabKotaItem) => kabKotaItem.code !== selectedItem)
		);
		setFilter((prev) => ({
			...prev,
			kab: prev?.kab?.filter((kabKotaItem) => kabKotaItem !== selectedItem),
		}));
	};

	const handleSelectedKabKota = (codeKabKot: string) => {
		kabKotaData
			?.filter((data) => data.kode === codeKabKot)
			.map((data) => {
				if (filter?.kab?.some((el) => el === codeKabKot)) {
					handleRemoveSelectedKabKota(codeKabKot);
				} else {
					setSelectedKabKota([
						...selectedKabKota,
						{ code: data.kode, name: data.nama },
					]);
					setFilter((prev) => ({
						...prev,
						kab: prev.kab?.concat(codeKabKot),
					}));
				}
			});
	};

	useDebounce(
		() => {
			setFilterKabupatenKota((prev) => ({ ...prev, search: searchKabKota }));
		},
		500,
		[searchKabKota]
	);

	return (
		<>
			<HStack spacing={0} flexWrap="wrap" gap={1} pb={2}>
				{selectedKabKota.map((selectedItem, index) => (
					<Tag
						size="sm"
						key={Number(index)}
						borderRadius="full"
						variant="solid"
						colorScheme="green"
						cursor="pointer"
						onClick={() => handleRemoveSelectedKabKota(selectedItem.code)}
					>
						<TagLabel>{selectedItem.name}</TagLabel>
						<TagCloseButton />
					</Tag>
				))}
			</HStack>
			<InputGroup mb={2} size="sm">
				<Input
					className="Input"
					rounded="md"
					px={2}
					py={1}
					bg="white"
					onChange={(e) => setSearchKabKota(e.target.value)}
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
				<CheckboxGroup colorScheme="blue" value={filter.kab}>
					<Grid templateColumns="repeat(2, 1fr)" gap={1}>
						{kabKotaData?.map((kabKotaItem, index) => {
							return (
								<Checkbox
									key={Number(index)}
									size="sm"
									value={kabKotaItem.kode}
									onChange={(value) =>
										handleSelectedKabKota(value.target.value)
									}
								>
									{kabKotaItem.nama}
								</Checkbox>
							);
						})}
					</Grid>
				</CheckboxGroup>
			</Box>
		</>
	);
};

export default ListKabupatenKotaCheckFilter;
