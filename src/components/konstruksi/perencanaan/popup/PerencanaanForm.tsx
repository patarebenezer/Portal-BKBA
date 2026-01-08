import {
	Box,
	Button,
	FormControl,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	Text,
	UseDisclosureReturn,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import * as React from 'react';
import { Controller, useForm } from 'react-hook-form';
import * as z from 'zod';

import FileInput from '@/components/general/file_input/FileInput';
import ImageInput from '@/components/general/image_input/ImageInput';

import { usePostPerencanaan } from '@/http/perencanaan/hooks/usePostPerencanaan';

import { typeOfFileValidation } from '@/types/file';
import { FieldItem } from '@/types/perencanaan/perencanaanTypes';

export interface PerencanaanFormProps {
	layoutDisclosure: UseDisclosureReturn;
	dataItem?: FieldItem;
}

const schema = z.object({
	jenis_dokumen: z.string(),
	file: typeOfFileValidation(),
});

type PerencanaanType = z.infer<typeof schema>;

const useDefaultValues = (dataItem?: FieldItem) => {
	return {
		jenis_dokumen: dataItem?.title,
		file: dataItem?.url_perencanaan,
	};
};
/**
 * Add or change perencanaan form
 * @date 27/06/2023 - 18:34:39
 *
 * @param {{ layoutDisclosure: any; dataItem: any; }} { layoutDisclosure, dataItem }
 * @returns {*}
 */
const PerencanaanForm: React.FC<PerencanaanFormProps> = ({
	layoutDisclosure,
	dataItem,
}) => {
	const { mutate: postPerencanaan, isLoading } = usePostPerencanaan();

	const {
		handleSubmit,
		control,
		watch,
		reset,
		formState: { errors },
	} = useForm<PerencanaanType>({
		resolver: zodResolver(schema),
		defaultValues: useDefaultValues(dataItem),
	});

	const filePerencanaan = watch('file');

	const formSubmit = handleSubmit((data) => {
		return postPerencanaan(data, {
			onSuccess: () => {
				layoutDisclosure.onClose();
			},
		});
	});

	React.useEffect(() => {
		reset();
	}, [reset, layoutDisclosure]);

	return (
		<Modal
			isOpen={layoutDisclosure.isOpen}
			onClose={layoutDisclosure.onClose}
			size="lg"
			scrollBehavior="inside"
		>
			<ModalOverlay />
			<ModalContent rounded="md">
				<ModalHeader pb={0}>
					<Text fontSize="md" fontWeight={500}>
						{dataItem?.url_perencanaan ? 'Ubah' : 'Unggah'} {dataItem?.name}
					</Text>
				</ModalHeader>
				<ModalCloseButton />
				<ModalBody w="full">
					<form onSubmit={formSubmit}>
						<Box
							w="full"
							my={2}
							display="flex"
							flexDirection="column"
							alignItems="center"
							justifyContent="center"
						>
							<FormControl isInvalid={Boolean(errors.file)}>
								<Controller
									name="file"
									control={control}
									render={({ fieldState: { error }, field }) => {
										return dataItem?.title === 'gambar' ? (
											<ImageInput
												key="file"
												altText="gambar"
												placeholderText="Upload image or drag and drop"
												errorMessage={error?.message}
												{...field}
												onChange={(file) => {
													field.onChange(file);
												}}
											/>
										) : (
											<FileInput
												key="file"
												initialValue={dataItem?.url_perencanaan?.toString()}
												errorMessage={error?.message}
												placeholderText="Upload a file or drag and drop"
												{...field}
												onChange={(file) => {
													field.onChange(file);
												}}
											/>
										);
									}}
								/>
							</FormControl>
							<Button
								type="submit"
								isDisabled={!filePerencanaan || isLoading}
								_hover={{ bg: 'transparant' }}
								bg={filePerencanaan ? 'bkba.600' : 'gray.600'}
								color="white"
								fontSize="sm"
								w="full"
								my={1}
							>
								Simpan
							</Button>
						</Box>
					</form>
				</ModalBody>
			</ModalContent>
		</Modal>
	);
};

export default PerencanaanForm;
