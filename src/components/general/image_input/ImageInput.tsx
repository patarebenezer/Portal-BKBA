import {
	Box,
	Button,
	Flex,
	FormErrorMessage,
	HStack,
	Icon,
	Text,
	VStack,
} from '@chakra-ui/react';
import Compressor from 'compressorjs';
import * as React from 'react';
import { useDropzone } from 'react-dropzone';
import { MdCloudUpload } from 'react-icons/md';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

import ImagePreview from '@/components/general/image_input/ImagePreview';

export interface ImageInputProps {
	initialPreviewImageURL?: string;
	onChange: (value: File | Blob) => void;
	onReset?: () => void;
	value?: File | Blob | null;
	onBlur?: () => void;
	name: string;
	errorMessage?: string;
	maxFiles?: number;
	placeholderText: string;
	altText: string;
	previewHeight?: string;
}

const accept = {
	'image/jpeg': ['.jpg', '.jpeg'],
	'image/png': ['.png'],
};

const maxSize = 4194304; // 4MB

type Reference = HTMLInputElement;

const ImageInput = React.forwardRef<Reference, ImageInputProps>(
	(props, _reference) => {
		const {
			initialPreviewImageURL,
			maxFiles = 1,
			onChange,
			onReset,
			errorMessage,
			name,
			placeholderText,
			altText,
		} = props;

		const [previewImage, setPreviewImage] = React.useState<string>(
			() => initialPreviewImageURL ?? ''
		);
		const { errorToast } = useClientToast();

		const handleChangeImage = (newImage: File) => {
			try {
				new Compressor(newImage, {
					quality: 0.8,
					convertSize: maxSize,
					maxHeight: 800,
					convertTypes: ['image/jpeg', 'image/png', 'image/jpg'],
					success: (resultBlob) => {
						const compressedImage = new File([resultBlob], newImage.name, {
							type: newImage.type,
							lastModified: Date.now(),
						});

						setPreviewImage(URL.createObjectURL(compressedImage));
						onChange(compressedImage);
					},
				});
			} catch (error) {
				errorToast({
					title: 'gagal',
					// eslint-disable-next-line @typescript-eslint/no-explicit-any
					description: (error as any).message,
				});
			}
		};

		const { getInputProps, getRootProps, fileRejections } = useDropzone({
			accept,
			maxFiles,
			onDrop: (acceptedFiles) => {
				if (acceptedFiles.length > 0) {
					const file = acceptedFiles[0];
					handleChangeImage(file);
				}
			},
		});

		const fileRejectionItems = fileRejections.map(({ file, errors }) => (
			<div key={file.name}>
				<div>
					{errors.map((error) => (
						<div key={error.code}>
							{error.message.includes('larger')
								? 'Ukuran berkas terlalu besar'
								: 'Jenis berkas tidak sesuai'}
						</div>
					))}
				</div>
			</div>
		));

		return (
			<VStack w="full" textAlign="left">
				<Flex
					w="full"
					flexDirection="column"
					alignItems="center"
					p="2"
					border="1px"
					borderRadius="6px"
					borderColor="green.500"
					cursor="pointer"
					bg="green.50"
					color="green.600"
					fontSize={['xs', 'sm']}
					fontWeight={['light', 'normal']}
					textAlign="center"
					_hover={{
						borderColor: 'green.500',
						borderStyle: 'dashed',
					}}
					{...getRootProps()}
				>
					<input
						{...getInputProps({
							id: name,
							name,
						})}
					/>
					<Flex flexDirection="column" alignItems="center" mb="2">
						<Icon
							as={MdCloudUpload}
							w="20px"
							h="auto"
							py={2}
							color="green.500"
						/>
						<Text>{placeholderText}</Text>
						<Text>Ukuran berkas maksimal 4MB dengan tipe JPG/JPEG/PNG</Text>
					</Flex>

					{previewImage && (
						<>
							<HStack>
								<Button
									onClick={(event) => {
										event.stopPropagation();
										setPreviewImage('');
										onReset?.();
									}}
								>
									Reset
								</Button>
							</HStack>
							<ImagePreview previewImage={previewImage} altText={altText} />
						</>
					)}
				</Flex>

				<Box w="full">
					<FormErrorMessage>{fileRejectionItems}</FormErrorMessage>
					<FormErrorMessage>{errorMessage}</FormErrorMessage>
				</Box>
			</VStack>
		);
	}
);

export default ImageInput;
