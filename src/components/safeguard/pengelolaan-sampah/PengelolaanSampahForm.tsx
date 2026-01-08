import {
	Box,
	Button,
	Checkbox,
	CheckboxGroup,
	Divider,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Icon,
	Input,
	Radio,
	RadioGroup,
	Stack,
	Text,
	VStack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { Controller, useForm } from 'react-hook-form';
import { BiSend } from 'react-icons/bi';
import * as z from 'zod';

import { usePostPengelolaanSampah } from '@/http/pengelolaan-sampah/hooks/usePostPengelolaanSampah';
import { convertCheckbox } from '@/util/convertCheckbox';

import {
	PengelolaanSampah,
	ReferensiPengolaanSampah,
} from '@/types/safeguard/pengelolaan-sampah/pengelolaanSampah';

export interface PengelolaanSampahProps {
	pengelolaanItem?: PengelolaanSampah;
	listJenisSampah?: ReferensiPengolaanSampah[];
	listPengelolaanSampah?: ReferensiPengolaanSampah[];
}

const schema = z
	.object({
		is_kelola_sampah: z
			.string()
			.min(1, { message: 'Ketersediaan sampah wajib diisi' }),
		jenis_sampah: z.array(z.string()).optional(),
		jenis_sampah_lainnya: z.string().optional(),
		cara_kelola: z.array(z.string()).optional(),
		cara_kelola_lainnya: z.string().optional(),
	})
	.refine(
		(input) =>
			!(input.is_kelola_sampah === 'ya' && !input.jenis_sampah?.length),
		{
			message: 'Jenis sampah wajib diisi',
			path: ['jenis_sampah'],
		}
	)
	.refine(
		(input) =>
			!(
				input.is_kelola_sampah === 'ya' &&
				input.jenis_sampah?.includes('sampah_11') &&
				!input.jenis_sampah_lainnya
			),
		{
			message: 'Jenis sampah lainnya wajib diisi',
			path: ['jenis_sampah'],
		}
	)
	.refine(
		(input) => !(input.is_kelola_sampah === 'ya' && !input.cara_kelola?.length),
		{
			message: 'Pengelolaan sampah wajib diisi',
			path: ['cara_kelola'],
		}
	)
	.refine(
		(input) =>
			!(
				input.is_kelola_sampah === 'ya' &&
				input.cara_kelola?.includes('kelola_sampah_8') &&
				!input.cara_kelola_lainnya
			),
		{
			message: 'Pengelolaan sampah lainnya wajib diisi',
			path: ['cara_kelola'],
		}
	);

type PengelolaanSampahFormType = z.infer<typeof schema>;

const getDefaultValues = (pengelolaanItem?: PengelolaanSampah) => {
	return {
		is_kelola_sampah: pengelolaanItem?.is_kelola_sampah ?? '',
		jenis_sampah:
			pengelolaanItem?.jenis_sampah?.map((item) => item?.kode) ?? [],
		cara_kelola: pengelolaanItem?.cara_kelola?.map((item) => item?.kode) ?? [],
		jenis_sampah_lainnya: pengelolaanItem?.jenis_sampah?.find(
			(obj) => obj.kode === 'sampah_11'
		)?.additional_info,
		cara_kelola_lainnya: pengelolaanItem?.cara_kelola?.find(
			(obj) => obj.kode === 'kelola_sampah_8'
		)?.additional_info,
	};
};

/**
 * Component for pengelolaan sampah data input
 * @date 05/06/2023 - 18:52:58
 *
 * @param {{ pengelolaanItem: any; listJenisSampah: any; listPengelolaanSampah: any; }} {
	pengelolaanItem,
	listJenisSampah,
	listPengelolaanSampah,
}
 * @returns {*}
 */
const PengelolaanSampahForm: React.FC<PengelolaanSampahProps> = ({
	pengelolaanItem,
	listJenisSampah,
	listPengelolaanSampah,
}) => {
	const { mutate: postPengelolaanSampah, isLoading: submitPostLoading } =
		usePostPengelolaanSampah();

	const {
		handleSubmit,
		control,
		watch,
		trigger,
		setValue,
		register,
		reset,
		formState: { errors },
	} = useForm<PengelolaanSampahFormType>({
		resolver: zodResolver(schema),
		defaultValues: getDefaultValues(pengelolaanItem),
	});

	const adaSampah = watch('is_kelola_sampah');
	const jenisSampah = watch('jenis_sampah');
	const kelolaSampah = watch('cara_kelola');

	const handleJenisSampahLainnyaChange = (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		const value = event.target.value;
		setValue('jenis_sampah_lainnya', value);
		trigger('jenis_sampah').catch((error) => {
			console.error('trigger error', error);
		});
	};

	const handleKelolaSampahLainnyaChange = (
		event: React.ChangeEvent<HTMLInputElement>
	) => {
		const value = event.target.value;
		setValue('cara_kelola_lainnya', value);
		trigger('cara_kelola').catch((error) => {
			console.error('trigger error', error);
		});
	};

	const formSubmit = handleSubmit((data) => {
		const { ...dataToSend } = {
			is_kelola_sampah: data.is_kelola_sampah,
			jenis_sampah: convertCheckbox(
				data.jenis_sampah,
				listJenisSampah,
				data.jenis_sampah_lainnya,
				'sampah_11'
			),
			cara_kelola: convertCheckbox(
				data.cara_kelola,
				listPengelolaanSampah,
				data.cara_kelola_lainnya,
				'kelola_sampah_8'
			),
		};
		if (dataToSend.is_kelola_sampah === 'tidak') {
			dataToSend.jenis_sampah = [];
			dataToSend.cara_kelola = [];
		}
		return postPengelolaanSampah(
			{
				data: dataToSend,
			},
			{
				onSuccess: async (newData) => {
					reset(getDefaultValues(newData));
				},
			}
		);
	});

	return (
		<Box>
			<form onSubmit={formSubmit}>
				<VStack my={4} spacing={4} w="full">
					<FormControl isInvalid={Boolean(errors.is_kelola_sampah)}>
						<FormLabel
							htmlFor="is_kelola_sampah"
							fontSize="13px"
							fontWeight={500}
						>
							1. Apakah di Madrasah terdapat sampah elektronik?
						</FormLabel>
						<Controller
							name="is_kelola_sampah"
							control={control}
							render={({ field }) => (
								<RadioGroup m={0} {...field}>
									<Stack direction="row">
										<Radio size="sm" value="ya" colorScheme="green">
											Ya
										</Radio>
										<Radio size="sm" value="tidak" colorScheme="green">
											Tidak
										</Radio>
									</Stack>
								</RadioGroup>
							)}
						/>
						<FormErrorMessage>
							{errors.is_kelola_sampah?.message}
						</FormErrorMessage>
					</FormControl>
					{adaSampah === 'ya' && (
						<>
							<FormControl isInvalid={Boolean(errors.jenis_sampah)}>
								<FormLabel
									htmlFor="jenis_sampah"
									fontSize="13px"
									fontWeight={500}
								>
									2. Pilih jenis sampah elektronik{' '}
									<Text as="i" fontWeight={400}>
										(dapat memilih lebih dari satu)
									</Text>
								</FormLabel>
								<Controller
									name="jenis_sampah"
									control={control}
									render={({ field }) => (
										<>
											<CheckboxGroup
												value={field.value}
												onChange={field.onChange}
											>
												<Stack direction="column" spacing={1}>
													{listJenisSampah?.map((jenisSampahItem) => {
														return (
															<Checkbox
																key={jenisSampahItem.kode}
																w="-webkit-fit-content"
																size="sm"
																colorScheme="green"
																value={jenisSampahItem.kode}
															>
																{jenisSampahItem.deskripsi || 'Lainnya'}
															</Checkbox>
														);
													})}
												</Stack>
											</CheckboxGroup>
											{jenisSampah?.includes('sampah_11') && (
												<Input
													type="text"
													_focusVisible={{
														outline: 'none',
													}}
													size="sm"
													{...register('jenis_sampah_lainnya')}
													onChange={handleJenisSampahLainnyaChange}
													autoComplete="off"
													fontSize="sm"
													placeholder="lainnya"
												/>
											)}
										</>
									)}
								/>
								<FormErrorMessage>
									{errors.jenis_sampah?.message}
								</FormErrorMessage>
							</FormControl>
							<FormControl isInvalid={Boolean(errors.cara_kelola)}>
								<FormLabel
									htmlFor="cara_kelola"
									fontSize="13px"
									fontWeight={500}
								>
									3. Cara pengelolaan sampah elektron{' '}
									<Text as="i" fontWeight={400}>
										(dapat memilih lebih dari satu)
									</Text>
								</FormLabel>
								<Controller
									name="cara_kelola"
									control={control}
									render={({ field }) => (
										<>
											<CheckboxGroup
												value={field.value}
												onChange={field.onChange}
											>
												<Stack direction="column" spacing={1}>
													{listPengelolaanSampah?.map(
														(PengelolaanSampahItem) => {
															return (
																<Checkbox
																	key={PengelolaanSampahItem.kode}
																	w="-webkit-fit-content"
																	size="sm"
																	colorScheme="green"
																	value={PengelolaanSampahItem.kode}
																>
																	{PengelolaanSampahItem.deskripsi || 'Lainnya'}
																</Checkbox>
															);
														}
													)}
												</Stack>
											</CheckboxGroup>
											{kelolaSampah?.includes('kelola_sampah_8') && (
												<Input
													type="text"
													_focusVisible={{
														outline: 'none',
													}}
													size="sm"
													{...register('cara_kelola_lainnya')}
													onChange={handleKelolaSampahLainnyaChange}
													autoComplete="off"
													fontSize="sm"
													placeholder="lainnya"
												/>
											)}
										</>
									)}
								/>
								<FormErrorMessage>
									{errors.cara_kelola?.message}
								</FormErrorMessage>
							</FormControl>
						</>
					)}
					<Divider
						borderColor="gray.300"
						borderStyle="dashed"
						borderWidth="2px"
						py="1px"
					/>
					<Flex w="full" justify="flex-end" pt={2}>
						<Button
							rightIcon={<Icon as={BiSend} />}
							bg="bkba.500"
							color="white"
							type="submit"
							fontWeight="normal"
							px={6}
							_hover={{ bg: 'transparant' }}
							isDisabled={submitPostLoading}
						>
							Simpan
						</Button>
					</Flex>
				</VStack>
			</form>
		</Box>
	);
};

export default PengelolaanSampahForm;
