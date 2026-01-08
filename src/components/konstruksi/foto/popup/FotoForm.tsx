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

import { usePostFotoKonstruksi } from '@/http/foto-konstruksi/hooks/usePostFotoKonstruksi';

import { typeOfFileValidation } from '@/types/file';
import { FieldItem } from '@/types/konstruksi/foto/fotoKonstruksi';

export interface FotoFormProps {
	layoutDisclosure: UseDisclosureReturn;
	fotoItem?: FieldItem;
}

const schema = z.object({
	jenis_dokumen: z.string(),
	file: typeOfFileValidation(),
});

type FotoType = z.infer<typeof schema>;

const useDefaultValues = (fotoItem?: FieldItem) => {
	return {
		jenis_dokumen: fotoItem?.title,
		file: '',
	};
};
/**
 * Add or change photos form
 * @date 27/06/2023 - 18:34:39
 *
 * @param {{ layoutDisclosure: any; fotoItem: any; }} { layoutDisclosure, fotoItem }
 * @returns {*}
 */
const FotoForm: React.FC<FotoFormProps> = ({ layoutDisclosure, fotoItem }) => {
	const { mutate: postFoto, isLoading } = usePostFotoKonstruksi();

	const {
		handleSubmit,
		control,
		watch,
		reset,
		formState: { errors },
	} = useForm<FotoType>({
		resolver: zodResolver(schema),
		defaultValues: useDefaultValues(fotoItem),
	});

	const fileFoto = watch('file');

	const formSubmit = handleSubmit((data) => {
		return postFoto(data, {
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
						{fotoItem?.url_foto ? 'Ubah' : 'Unggah'} {fotoItem?.name}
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
										return (
											<FileInput
												key="file"
												initialValue={fotoItem?.url_foto}
												errorMessage={error?.message}
												placeholderText='Klik atau seret-lepas "Dokumentasi Foto" disini'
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
								isDisabled={!fileFoto || isLoading}
								_hover={{ bg: 'transparant' }}
								bg={fileFoto ? 'bkba.600' : 'gray.600'}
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

export default FotoForm;
