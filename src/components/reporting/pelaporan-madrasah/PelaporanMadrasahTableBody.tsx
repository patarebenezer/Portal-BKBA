import { Badge, Button, HStack, Icon, Tbody, Td, Tr } from '@chakra-ui/react';
import { useAtom } from 'jotai';
import { useSession } from 'next-auth/react';
import * as React from 'react';
import { IoDownloadOutline, IoEyeOutline } from 'react-icons/io5';

import ButtonLink from '@/components/links/ButtonLink';

import { initialFilterPelaporanMadrasah } from '@/store/reporting/pelaporanMadrasah';

import { PelaporanMadrasah } from '@/types/reporting/madrasah/pelaporanMadrasah';

export interface TableBodyProps {
	pelaporanMadrasahData: PelaporanMadrasah[];
}

/**
 * Table body - pelaporan madrasah
 * @date 16/06/2023 - 17:23:28
 *
 * @param {{ pelaporanMadrasahData: any; }} {
	pelaporanMadrasahData,
}
 * @returns {*}
 */
const PelaporanMadrasahTableBody: React.FC<TableBodyProps> = ({
	pelaporanMadrasahData,
}) => {
	const [filter] = useAtom(initialFilterPelaporanMadrasah);
	const { data: sessionData } = useSession();
	const role = sessionData?.user?.kode_role ?? '';

	let linkUrl = '/pusat/reporting/summary';
	if (role === 'admin_kabkota') {
		linkUrl = '/kabko/reporting/summary';
	} else if (role === 'admin_provinsi') {
		linkUrl = '/provinsi/reporting/summary';
	}

	const numberItem = () => {
		return (filter.page - 1) * filter.limit + 1;
	};
	const statusSpj = (item?: number) => {
		switch (item) {
			case 1:
				return (
					<Badge
						rounded="lg"
						px={3}
						textTransform="capitalize"
						color="red.500"
						bg="red.100"
					>
						Belum Mengisi
					</Badge>
				);
			case 2:
				return (
					<Badge
						rounded="lg"
						textTransform="capitalize"
						px={3}
						color="orange.400"
						bg="orange.100"
					>
						Sedang Mengisi
					</Badge>
				);
			default:
				return (
					<Badge
						rounded="lg"
						px={3}
						textTransform="capitalize"
						color="green"
						bg="green.100"
					>
						Selesai Mengisi
					</Badge>
				);
		}
	};

	return (
		<Tbody>
			{pelaporanMadrasahData?.length ? (
				pelaporanMadrasahData?.map((item, index) => (
					<Tr
						bg={index % 2 === 0 ? 'gray.100' : 'white'}
						fontSize="sm"
						key={Number(index)}
					>
						<Td w="8%" p={3} textAlign="center">
							{index + numberItem()}
						</Td>
						<Td p={3} textAlign="center">
							{item?.nsm}
						</Td>
						<Td p={3} textAlign="center">
							{item?.nama_madrasah}
						</Td>
						<Td p={3} textAlign="center">
							{item?.jenjang}
						</Td>
						<Td p={3} textAlign="center">
							{statusSpj(item?.status_id)}
						</Td>

						<Td p={3} textAlign="center">
							<HStack justify="center">
								<ButtonLink
									href={{
										pathname: linkUrl,
										query: { nsm: item?.nsm },
									}}
									buttonProps={{
										bg: 'white',
										size: 'sm',
										rounded: 'md',
										disabled: item.status_id === 1,
										borderRadius: 'base',
										border: '1px solid',
										borderColor: 'gray.300',
										fontWeight: 500,
										rightIcon: <Icon as={IoEyeOutline} ml={1} />,
									}}
								>
									Lihat
								</ButtonLink>
								<Button
									rightIcon={<Icon as={IoDownloadOutline} ml={1} />}
									id={index.toString()}
									size="sm"
									disabled={item.status_id !== 3}
									fontWeight="500"
									borderRadius="base"
									bg="white"
									border="1px solid"
									borderColor="gray.300"
								>
									Unduh
								</Button>
							</HStack>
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

export default PelaporanMadrasahTableBody;
