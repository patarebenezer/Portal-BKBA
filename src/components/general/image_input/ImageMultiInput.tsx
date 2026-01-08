import { Box, Flex, Icon, Text, VStack } from '@chakra-ui/react';
import Compressor from 'compressorjs';
import * as React from 'react';
import { useDropzone } from 'react-dropzone';
import { FcAddImage } from 'react-icons/fc';

import { useClientToast } from '@/hooks/useClientToast/useClientToast';

export interface ImageInputProps {
	onChange: (value: (File | Blob)[]) => void;
	name: string;
	placeholderText: string;
}

const accept = {
	'image/jpeg': ['.jpg', '.jpeg'],
	'image/png': ['.png'],
};

const maxSize = 4194304; // 4MB

type Reference = HTMLInputElement;

const ImageMultiInput = React.forwardRef<Reference, ImageInputProps>(
	(props, _reference) => {
		const { onChange, name, placeholderText } = props;
		const { errorToast } = useClientToast();

		const handleChangeImage = async (newImage: File[]) => {
			const tempFiles: (File | Blob)[] = [];
			for (const fileItem of newImage) {
				try {
					const compressedItem = await new Promise<File | Blob>(
						(resolve, reject) => {
							new Compressor(fileItem, {
								quality: 0.6,
								convertTypes: ['image/jpeg', 'image/png', 'image/jpg'],
								success: (compressedFile) => {
									resolve(compressedFile);
								},
								error: (error) => {
									reject(error);
								},
							});
						}
					);
					tempFiles.push(compressedItem);
				} catch (error) {
					errorToast({
						title: 'gagal',
						// eslint-disable-next-line @typescript-eslint/no-explicit-any
						description: (error as any).message,
					});
				}
			}
			onChange(tempFiles);
		};

		const { getInputProps, getRootProps, fileRejections } = useDropzone({
			accept,
			maxSize,
			onDrop: (acceptedFiles) => {
				if (acceptedFiles.length > 0) {
					handleChangeImage(acceptedFiles)
						.then(() => {
							// Success
						})
						.catch((error) => {
							errorToast({
								title: 'gagal',
								// eslint-disable-next-line @typescript-eslint/no-explicit-any
								description: (error as any).message,
							});
						});
				}
			},
		});

		const fileRejectionItems = fileRejections.map(({ file, errors }) => (
			<span key={file.name}>
				{`${file.name} - `}
				<span>
					{errors.map((e) => (
						<span key={e.code}>
							{e.message.includes('larger')
								? 'Ukuran file terlalu besar'
								: 'Jenis berkas tidak sesuai'}
						</span>
					))}
				</span>
			</span>
		));

		return (
			<VStack w="full" textAlign="left">
				<Flex
					w="full"
					flexDirection="column"
					alignItems="center"
					p={4}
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
						<Icon as={FcAddImage} w="30px" h="auto" py={1} color="green.500" />
						<Text>{placeholderText}</Text>
						<Text>Ukuran berkas maksimal 4MB dengan tipe JPG/JPEG/PNG</Text>
					</Flex>
				</Flex>
				<Box w="full">
					<Text borderRadius="md" color="red" fontSize="sm">
						{fileRejectionItems}
					</Text>
				</Box>
			</VStack>
		);
	}
);

export default ImageMultiInput;
