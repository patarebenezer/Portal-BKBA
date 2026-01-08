import {
	Box,
	Flex,
	FormErrorMessage,
	Icon,
	Text,
	VStack,
} from '@chakra-ui/react';
import * as React from 'react';
import { useDropzone } from 'react-dropzone';
import { MdCloudUpload } from 'react-icons/md';

import { getFilename } from '@/util/getFile';

export interface FileInputProps {
	initialValue?: string;
	onChange: (value: File | Blob) => void;
	value?: File | Blob | null;
	onBlur?: () => void;
	name: string;
	errorMessage?: string;
	maxFiles?: number;
	placeholderText: string;
	fileSize?: number;
	textSize?: string;
}

const accept = {
	'application/pdf': ['.pdf'],
};

const maxSize = 4194304; // 4MB

type Reference = HTMLInputElement;

/**
 * Components for document input
 * @date 28/06/2023 - 12:16:39
 *
 * @type {*}
 */
const FileInput = React.forwardRef<Reference, FileInputProps>(
	(props, _reference) => {
		const {
			initialValue,
			maxFiles = 1,
			onChange,
			errorMessage,
			name,
			placeholderText,
			fileSize,
			textSize,
		} = props;

		const [fileItem, setFileItem] = React.useState<File | null>(null);

		const handleChangeImage = (newFile: File) => {
			onChange(newFile);
		};

		const { getInputProps, getRootProps, fileRejections } = useDropzone({
			accept,
			maxSize: fileSize ?? maxSize,
			maxFiles,
			onDrop: (acceptedFiles) => {
				if (acceptedFiles.length > 0) {
					const file = acceptedFiles[0];
					setFileItem(file);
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
						<Text>
							Ukuran berkas maksimal {textSize ?? '4MB'} dengan tipe PDF
						</Text>
					</Flex>
					<Text textColor="blackAlpha.800" fontWeight={600}>
						{fileItem?.name ?? getFilename(initialValue ?? '')}
					</Text>
				</Flex>
				<Box w="full">
					<Text textColor="red.500" fontSize="sm">
						{fileRejectionItems}
					</Text>
					<FormErrorMessage>{errorMessage}</FormErrorMessage>
				</Box>
			</VStack>
		);
	}
);

export default FileInput;
