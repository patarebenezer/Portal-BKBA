import { Icon, Tbody, Td, Tr } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import * as React from 'react';
import { HiOutlineTable } from 'react-icons/hi';

import ButtonLink from '@/components/links/ButtonLink';

import { initialFilterPelaporanProvinsi } from '@/store/reporting/pelaporanProvinsi';

import { PelaporanProvinsi } from '@/types/reporting/provinsi/pelaporanProvinsi';

export interface TableBodyProps {
	pelaporanProvinsiData: PelaporanProvinsi[];
}

/**
 * Table body - pelaporan provinsi
 * @date 16/06/2023 - 17:23:47
 *
 * @param {{ pelaporanProvinsiData: any; }} {
	pelaporanProvinsiData,
}
 * @returns {*}
 */
const PelaporanProvinsiTableBody: React.FC<TableBodyProps> = ({
	pelaporanProvinsiData,
}) => {
	const [filter] = useAtom(initialFilterPelaporanProvinsi);
	const linkUrl = '/pusat/reporting/provinsi';

	const numberItem = () => {
		return (filter.page - 1) * filter.limit + 1;
	};

	return (
		<Tbody>
			{pelaporanProvinsiData?.length ? (
				pelaporanProvinsiData?.map((item, index) => (
					<Tr
						bg={index % 2 === 0 ? 'gray.100' : 'white'}
						fontSize="sm"
						key={Number(index)}
					>
						<Td w="8%" p={3} textAlign="center">
							{index + numberItem()}
						</Td>
						<Td p={3} textAlign="left">
							{item?.nama_provinsi}
						</Td>
						<Td p={3} textAlign="center">
							{item?.belum}
						</Td>
						<Td p={3} textAlign="center">
							{item?.proses}
						</Td>
						<Td p={3} textAlign="center">
							{item?.selesai}
						</Td>
						<Td p={3} textAlign="center">
							{item?.progress}
						</Td>
						<Td p={3} textAlign="center">
							<ButtonLink
								href={{
									pathname: linkUrl,
									query: { id: item?.id },
								}}
								buttonProps={{
									bg: 'white',
									size: 'sm',
									rounded: 'md',
									borderRadius: 'base',
									border: '1px solid',
									borderColor: 'gray.300',
									fontWeight: 500,
									rightIcon: <Icon as={HiOutlineTable} ml={1} />,
								}}
							>
								Detail
							</ButtonLink>
						</Td>
					</Tr>
				))
			) : (
				<Tr fontSize="sm">
					<Td colSpan={7} p={3} textAlign="center">
						Tidak ada data
					</Td>
				</Tr>
			)}
		</Tbody>
	);
};

export default PelaporanProvinsiTableBody;
