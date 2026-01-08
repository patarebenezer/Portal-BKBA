import { Icon, Tbody, Td, Tr } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import { useSession } from 'next-auth/react';
import * as React from 'react';
import { HiOutlineTable } from 'react-icons/hi';

import ButtonLink from '@/components/links/ButtonLink';

import { initialFilterPelaporanKabko } from '@/store/reporting/pelaporanKabko';

import { PelaporanKabko } from '@/types/reporting/kabko/pelaporanKabko';

export interface TableBodyProps {
	pelaporanKabkoData: PelaporanKabko[];
}

/**
 * Table body - pelaporan kabko
 * @date 16/06/2023 - 17:23:10
 *
 * @param {{ pelaporanKabkoData: any; }} {
	pelaporanKabkoData,
}
 * @returns {*}
 */
const PelaporanKabkoTableBody: React.FC<TableBodyProps> = ({
	pelaporanKabkoData,
}) => {
	const [filter] = useAtom(initialFilterPelaporanKabko);
	const { data: sessionData } = useSession();
	const role = sessionData?.user?.kode_role ?? '';

	let linkUrl = '/pusat/reporting/kabko';
	if (role === 'admin_provinsi') {
		linkUrl = '/provinsi/reporting/kabko';
	}

	const numberItem = () => {
		return (filter.page - 1) * filter.limit + 1;
	};

	return (
		<Tbody>
			{pelaporanKabkoData?.length ? (
				pelaporanKabkoData?.map((item, index) => (
					<Tr
						bg={index % 2 === 0 ? 'gray.100' : 'white'}
						fontSize="sm"
						key={Number(index)}
					>
						<Td w="8%" p={3} textAlign="center">
							{index + numberItem()}
						</Td>
						<Td p={3} textAlign="left">
							{item?.nama_kabko}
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

export default PelaporanKabkoTableBody;
