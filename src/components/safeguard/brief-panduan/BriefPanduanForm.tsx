import {
	Button,
	Card,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Image,
	Text,
	Wrap,
	WrapItem,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { format } from 'date-fns';
import React from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';

import DatePicker from '@/components/general/date_picker/DatePicker';
import ImageInput from '@/components/general/image_input/ImageMultiInput';
import ListImages from '@/components/safeguard/brief-panduan/ListImages';

import { usePostBriefPanduan } from '@/http/brief-panduan/hooks/usePostBriefPanduan';
import { dateFromString } from '@/util/date';

import { BriefPanduan } from '@/types/safeguard/brief-panduan/briefPanduan';

export interface BriefPanduanProps {
	briefPanduanData: BriefPanduan;
}

const schema = z.object({
	tgl_pelaksanaan: z.string().min(1, { message: 'Tanggal wajib diisi' }),
	files: z
		.any()
		.array()
		.refine((files) => files.length, `Gambar harus diisi`),
});

type BriefPanduanFormType = z.infer<typeof schema>;

/**
 * Brief Panduan Form for Adding Images
 * @date 02/06/2023 - 18:39:07
 *
 * @param {{ briefPanduanData: any; }} {
	briefPanduanData,
}
 * @returns {*}
 */
const BriefPanduanForm: React.FC<BriefPanduanProps> = ({
	briefPanduanData,
}) => {
	const [briefPanduanImage, setBriefPanduanImage] = React.useState<
		(Blob | MediaSource)[]
	>([]);

	const { mutate: postBriefPanduan, isLoading: submitPostLoading } =
		usePostBriefPanduan();

	const {
		control,
		handleSubmit,
		resetField,
		formState: { errors },
	} = useForm<BriefPanduanFormType>({
		resolver: zodResolver(schema),
		defaultValues: {
			tgl_pelaksanaan: briefPanduanData?.tgl_pelaksanaan,
			files: [],
		},
	});

	const formSubmit = handleSubmit(
		(data) => {
			return postBriefPanduan(data, {
				onSuccess: () => {
					setBriefPanduanImage([]);
					resetField('files');
				},
			});
		},
		(error) => {
			console.error('form error', error);
		}
	);

	return (
		<>
			<Text fontSize="14px" fontWeight={700} lineHeight="20px" mb={4}>
				Upload Bukti Briefing Panduan K4 & Kode Etik ke Pekerja
			</Text>
			<form onSubmit={formSubmit}>
				<FormControl isInvalid={Boolean(errors.tgl_pelaksanaan)} mb={4}>
					<Flex
						flexDirection={['column', 'row']}
						alignItems={['start', 'center']}
						gap={[0, 1]}
					>
						<FormLabel
							htmlFor="tgl_pelaksanaan"
							whiteSpace="nowrap"
							fontSize="sm"
							fontWeight={500}
							mb={0}
						>
							Tanggal Pelaksanaan Briefing
						</FormLabel>
						<Controller
							name="tgl_pelaksanaan"
							control={control}
							render={({ field }) => {
								return (
									<Flex w="30%" zIndex={100}>
										<DatePicker
											placeholder="Pilih tanggal pelaksanaan"
											selectedDate={
												field.value ? dateFromString(field.value) : null
											}
											onChange={(value) =>
												field.onChange(format(value, 'yyyy-MM-dd'))
											}
											name={field.name}
										/>
									</Flex>
								);
							}}
						/>
					</Flex>
					<FormErrorMessage>
						{errors?.tgl_pelaksanaan?.message}
					</FormErrorMessage>
				</FormControl>
				<FormControl isInvalid={Boolean(errors.files)}>
					<Controller
						name="files"
						control={control}
						render={({ field }) => {
							return (
								<ImageInput
									placeholderText="Unggah Gambar"
									name="files"
									onChange={(value) => {
										if (value) {
											setBriefPanduanImage(value);
											field.onChange(value);
										}
									}}
								/>
							);
						}}
					/>
					<FormErrorMessage>{errors.files?.message}</FormErrorMessage>
				</FormControl>

				<Wrap spacing={4} py={2}>
					<ListImages images={briefPanduanData?.foto ?? []} />
					{briefPanduanImage.length > 0 &&
						briefPanduanImage?.map((item, index) => (
							<WrapItem key={Number(index)} mb={1}>
								<Card overflow="hidden" position="relative" w={120} h={120}>
									<Image
										boxSize="120px"
										borderRadius="md"
										objectFit="cover"
										alt="sad"
										src={URL.createObjectURL(item)}
									/>
								</Card>
							</WrapItem>
						))}
				</Wrap>
				<Flex w="full" justify="flex-end" my={6}>
					<Button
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
			</form>
		</>
	);
};

export default BriefPanduanForm;
