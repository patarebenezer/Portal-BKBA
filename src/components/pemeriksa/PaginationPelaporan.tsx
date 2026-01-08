import { Button, Flex, HStack, Icon, Select, Text } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import { BiChevronLeft, BiChevronRight } from 'react-icons/bi';

import { initialFilterPemeriksa } from '@/store/pemeriksa';

import { Pagination } from '@/types/table/pagination';

export interface PaginationProps {
	paginationData: Pagination;
}

const PaginationRencanaPengadaan: React.FC<PaginationProps> = ({
	paginationData,
}) => {
	const [filter, setFilter] = useAtom(initialFilterPemeriksa);
	const { limit, page } = filter;
	const { lastPage, totalItems } = paginationData;

	const lowerLimit = () => {
		return (page - 1) * limit + 1;
	};

	const upperLimit = () => {
		const pageLimit = page * limit;
		return pageLimit < (totalItems || 0) ? pageLimit : totalItems;
	};

	if (!totalItems) {
		return null;
	}
	return (
		<Flex w="full" fontSize="13px" flexDir="row" justifyContent="space-between">
			<HStack>
				<Text>Show rows per page</Text>
				<Select
					value={limit}
					onChange={(e) =>
						setFilter((prev) => ({
							...prev,
							limit: Number(e.target.value),
							page: 1,
						}))
					}
					borderColor="gray.300"
					w="70px"
					h="26px"
					fontSize="12px"
				>
					<option value="5">5</option>
					<option value="10">10</option>
					<option value="20">20</option>
				</Select>
			</HStack>
			<HStack>
				<Text>
					{lowerLimit()}-{upperLimit()} of {totalItems}
				</Text>
				<Button
					size="xs"
					bg="transparent"
					_hover={{
						bg: 'transparent',
					}}
					disabled={page === 1}
					onClick={() => setFilter((prev) => ({ ...prev, page: page - 1 }))}
				>
					<Icon as={BiChevronLeft} fontSize={18} />
				</Button>
				<Button
					size="xs"
					bg="transparent"
					_hover={{
						bg: 'transparent',
					}}
					disabled={page === lastPage}
					onClick={() => setFilter((prev) => ({ ...prev, page: page + 1 }))}
				>
					<Icon as={BiChevronRight} fontSize={18} />
				</Button>
			</HStack>
		</Flex>
	);
};

export default PaginationRencanaPengadaan;
