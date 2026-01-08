import {
	Box,
	Center,
	Flex,
	HStack,
	Icon,
	Input,
	InputGroup,
	InputRightElement,
	Spinner,
	Table,
	TableContainer,
	Tbody,
	Td,
	Text,
	Th,
	Thead,
	Tr,
} from '@chakra-ui/react';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';
import * as React from 'react';
import { GoCalendar } from 'react-icons/go';

import PopupFotoFormButton from '@/components/konstruksi/foto/popup/PopupFotoFormButton';
import PopupFotoViewButton from '@/components/konstruksi/foto/popup/PopupFotoViewButton';

import { useGetFotoKonstruksi } from '@/http/foto-konstruksi/hooks/useGetFotoKonstruksi';

import { FieldItem } from '@/types/konstruksi/foto/fotoKonstruksi';

export interface FotoMainProps {}

/**
 * Main component - foto konstruksi page
 * @date 26/06/2023 - 11:51:21
 *
 * @returns {*}
 */
const FotoMain: React.FC<FotoMainProps> = () => {
	const column: string[] = ['NO', 'DOKUMENTASI FOTO', 'AKSI'];
	const fieldItem: FieldItem[] = [
		{ name: 'Foto Awal (0%)', title: 'foto_sebelum' },
		{ name: 'Foto Selesai (100%)', title: 'foto_sesudah' },
	];

	const { data, isLoading } = useGetFotoKonstruksi();

	if (isLoading) {
		return (
			<Center h="350px">
				<Spinner />
			</Center>
		);
	}

	fieldItem[0].url_foto = data?.url_foto_sebelum;
	fieldItem[1].url_foto = data?.url_foto_sesudah;

	return (
		<Box m={{ base: 4, md: 8 }}>
			<Flex align="center" flexDirection={['column', 'row']}>
				<Text mr={4} fontSize="sm" fontWeight={500}>
					Tanggal Terakhir Unggah Foto
				</Text>
				<InputGroup w="auto">
					<Input
						rounded="md"
						px={2}
						py={1}
						fontSize="sm"
						isDisabled
						value={
							data
								? format(
										parseISO(data?.updated_at ?? data?.created_at),
										'd MMMM yyyy',
										{
											locale: id,
										}
								  )
								: ''
						}
						_disabled={{
							color: 'black',
						}}
						placeholder="Tanggal unggah foto"
					/>
					<InputRightElement pointerEvents="none">
						<Icon as={GoCalendar} color="gray.300" boxSize={4} />
					</InputRightElement>
				</InputGroup>
			</Flex>
			<TableContainer mt={8} w={{ base: 'full', lg: '60%' }}>
				<Table borderColor="gray.900" fontSize="sm">
					<Thead
						bg="bkba.600"
						textAlign="center"
						color="white"
						fontWeight={600}
					>
						<Tr color="white">
							{column?.map((col, index) => (
								<Th
									key={Number(index)}
									color="white"
									textAlign={col === 'AKSI' ? 'center' : 'initial'}
								>
									{col}
								</Th>
							))}
						</Tr>
					</Thead>
					<Tbody fontWeight={500}>
						{fieldItem.map((item, index) => (
							<Tr
								key={Number(index)}
								borderBottom="1.5px solid"
								borderColor="gray.300"
							>
								<Td>{index + 1}</Td>
								<Td>{item.name}</Td>
								<Td textAlign="center">
									<HStack align="center" justify="center">
										{item?.url_foto && <PopupFotoViewButton fotoItem={item} />}
										<PopupFotoFormButton fotoItem={item} />
									</HStack>
								</Td>
							</Tr>
						))}
					</Tbody>
				</Table>
			</TableContainer>
		</Box>
	);
};

export default FotoMain;
