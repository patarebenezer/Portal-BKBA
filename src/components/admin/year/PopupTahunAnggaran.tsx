import {
	Button,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Input,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	Text,
	UseDisclosureReturn,
	VStack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { useTahunAnggaran } from '@/http/tahun/hooks/useGetTahunAnggaran';
import { usePatchTahunAnggaran } from '@/http/tahun/hooks/usePatchTahunAnggaran';
import { usePostTahunAnggaran } from '@/http/tahun/hooks/usePostTahunAnggaran';
export interface PopupDetailTableProps {
	layoutDisclosure: UseDisclosureReturn;
	tahun?: number | null;
	tahunId: number | null;
}

export interface TahunParams {
	tahun?: number;
}

const PopupTahunAnggaran: React.FC<PopupDetailTableProps> = ({
	layoutDisclosure,
	tahun,
	tahunId,
}) => {
	const schemaValidation = z.object({
		tahun: z
			.string()
			.min(1, { message: 'masukkan tahun anggaran' })
			.max(4, { message: 'tahun anggaran tidak valid' }),
	});

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<TahunParams>({
		resolver: zodResolver(schemaValidation),
	});
	const { refetch } = useTahunAnggaran();

	const { mutateAsync: addTahunAnggaran, isLoading: submitAddLoading } =
		usePostTahunAnggaran();
	const { mutateAsync: editTahunAnggaran, isLoading: submitEditLoading } =
		usePatchTahunAnggaran();

	const formSubmit = handleSubmit(async (data) => {
		if (tahun) {
			return await editTahunAnggaran(
				{ nama: 'tahun', tahun: data.tahun, id: tahunId || 0 },
				{
					onSuccess: async () => {
						refetch();
						layoutDisclosure.onClose?.();
					},
				}
			);
		} else {
			return await addTahunAnggaran(
				{ nama: 'tahun', tahun: data.tahun },
				{
					onSuccess: async () => {
						refetch();
						layoutDisclosure.onClose?.();
					},
				}
			);
		}
	});

	React.useEffect(() => {
		reset();
	}, [reset, layoutDisclosure]);

	return (
		<Modal
			isOpen={layoutDisclosure.isOpen}
			onClose={layoutDisclosure.onClose}
			size="md"
		>
			<ModalOverlay />
			<ModalContent>
				<ModalHeader borderBottom="1px solid" borderColor="gray.200">
					<Text fontSize="md">{tahun ? 'Ubah' : 'Tambah'} Tahun Anggaran</Text>
				</ModalHeader>
				<ModalCloseButton />
				<ModalBody>
					<form onSubmit={formSubmit}>
						<VStack my={4}>
							<FormControl isInvalid={!!errors.tahun}>
								<FormLabel htmlFor="tahun" fontSize="sm" fontWeight="semibold">
									Tahun
								</FormLabel>
								<Input
									type="number"
									_focusVisible={{
										outline: 'none',
									}}
									{...register('tahun')}
									defaultValue={tahun ? tahun : ''}
									autoComplete="off"
									fontSize="sm"
									placeholder="Masukkan tahun anggaran"
								/>
								<FormErrorMessage>
									{errors.tahun && errors.tahun.message}
								</FormErrorMessage>
							</FormControl>
							<Flex w="full" justify="flex-end" pt={2}>
								<Button
									bg="blue.600"
									color="white"
									colorScheme="blue"
									type="submit"
									fontWeight="normal"
									textAlign="center"
									isLoading={submitAddLoading || submitEditLoading}
								>
									{tahun ? 'Simpan' : 'Tambahkan'}
								</Button>
							</Flex>
						</VStack>
					</form>
				</ModalBody>
			</ModalContent>
		</Modal>
	);
};

export default PopupTahunAnggaran;
