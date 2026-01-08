import {
	Box,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Heading,
	Radio,
	RadioGroup,
	Stack,
	VStack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useAtom } from 'jotai';
import * as React from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';

import FileInput from '@/components/general/file_input/FileInput';
import { listJenisBantaunKonstruksi } from '@/components/konstruksi/kegiatan/contentData';
import FormFooter from '@/components/konstruksi/kegiatan/FormFooter';

import { stepBarKegiatan } from '@/store/konstruksi/kegiatan';

import { convertFileToBase64, getDataFromLocalStorage } from '@/util/getFile';

import { typeOfFileValidation } from '@/types/file';
import { KegiatanKonstruksi } from '@/types/konstruksi/kegiatan-konstruksi/kegiatanKonstruksi';

export interface JenisBantuanProps {
	kegiatanItem?: KegiatanKonstruksi;
}

const schema = z.object({
	file_pks: typeOfFileValidation({
		message: 'Dokumen Perjanjian Kerjasama harus diisi',
	}).optional(),
	kode_bantuan_konstruksi: z
		.string()
		.min(1, { message: 'Jenis bantuan wajib diisi' }),
});

type JenisBantuanType = z.infer<typeof schema>;

/**
 * Components - Jenis bantuan form
 * @date 27/06/2023 - 11:46:26
 *
 * @returns {*}
 */
const JenisBantuan: React.FC<JenisBantuanProps> = ({ kegiatanItem }) => {
	const [stepKegiatan, setStepKegiatan] = useAtom(stepBarKegiatan);
	const kodeBantuanStorage = getDataFromLocalStorage('kode_bantuan');
	const filePksStorage = getDataFromLocalStorage('file_pks');
	const useDefaultValues = () => {
		return {
			kode_bantuan_konstruksi:
				kodeBantuanStorage ?? kegiatanItem?.kode_bantuan_konstruksi ?? '',
			file_pks:
				filePksStorage?.file_name || kegiatanItem?.url_pks
					? new File([], '')
					: '',
		};
	};

	const {
		handleSubmit,
		control,
		formState: { errors },
	} = useForm<JenisBantuanType>({
		resolver: zodResolver(schema),
		defaultValues: useDefaultValues(),
	});

	const formSubmit = handleSubmit((data) => {
		if (data.file_pks?.name) {
			convertFileToBase64(data.file_pks)
				.then((base64String) => {
					const pksStorage = {
						...data,
						file_name: data?.file_pks?.name,
						file_pks: base64String,
					};
					localStorage.setItem('file_pks', JSON.stringify(pksStorage));
					localStorage.setItem(
						'kode_bantuan',
						JSON.stringify(data.kode_bantuan_konstruksi)
					);
					setStepKegiatan(stepKegiatan + 1);
				})
				.catch((error) => {
					console.error(error);
				});
		} else {
			setStepKegiatan(stepKegiatan + 1);
			localStorage.setItem(
				'kode_bantuan',
				JSON.stringify(data.kode_bantuan_konstruksi)
			);
		}
	});

	return (
		<Box>
			<Heading
				bg="gray.100"
				fontWeight={600}
				fontSize="sm"
				p={{ base: 2, md: 3 }}
			>
				Jenis Bantuan BKBA
			</Heading>
			<form onSubmit={formSubmit}>
				<VStack my={4} spacing={4} w="full">
					<FormControl isInvalid={Boolean(errors.kode_bantuan_konstruksi)}>
						<FormLabel
							htmlFor="kode_bantuan_konstruksi"
							fontSize="13px"
							fontWeight={600}
						>
							Pilih salah satu jenis bantuan dibawah ini
						</FormLabel>
						<Controller
							name="kode_bantuan_konstruksi"
							control={control}
							render={({ field }) => (
								<RadioGroup m={0} {...field}>
									<Stack direction="column">
										{listJenisBantaunKonstruksi?.map((item) => (
											<Radio
												size="sm"
												key={item.value}
												value={item.value}
												colorScheme="green"
											>
												{item.name}
											</Radio>
										))}
									</Stack>
								</RadioGroup>
							)}
						/>
						<FormErrorMessage>
							{errors?.kode_bantuan_konstruksi?.message}
						</FormErrorMessage>
					</FormControl>
					<FormControl isInvalid={!!errors.file_pks}>
						<FormLabel
							htmlFor="item_risiko_k4"
							fontSize="13px"
							fontWeight={600}
						>
							Dokumen Perjanjian Kerjasama (PKS)
						</FormLabel>
						<Flex flexDir="column" w="full">
							<Controller
								name="file_pks"
								control={control}
								render={({ fieldState: { error }, field }) => {
									return (
										<FileInput
											key="file_pks"
											errorMessage={error?.message}
											initialValue={
												filePksStorage?.file_name ?? kegiatanItem?.url_pks
											}
											placeholderText='Klik atau seret-lepas "Dokumen" disini'
											{...field}
											onChange={(file) => {
												field.onChange(file);
											}}
										/>
									);
								}}
							/>
						</Flex>
					</FormControl>
				</VStack>
				<FormFooter isLoading={false} />
			</form>
		</Box>
	);
};

export default JenisBantuan;
