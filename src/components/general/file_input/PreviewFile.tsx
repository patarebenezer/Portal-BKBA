import {
	Box,
	Icon,
	IconButton,
	Image,
	Link,
	Spinner,
	Text,
	VStack,
} from '@chakra-ui/react';
import * as React from 'react';
import {
	AiOutlineCloudDownload,
	AiOutlineZoomIn,
	AiOutlineZoomOut,
} from 'react-icons/ai';
import { Document, Page, pdfjs } from 'react-pdf';

import 'react-pdf/dist/esm/Page/TextLayer.css';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';

export const AcceptedExtensionFile = {
	IMAGE: ['image/png', 'image/jpg', 'image/jpeg'],
	PDF: ['application/pdf'],
};

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const options = {
	cMapUrl: 'cmaps/',
	cMapPacked: true,
	standardFontDataUrl: 'standard_fonts/',
};

export interface PreviewFileProps {
	file: File | string;
}

const PreviewError: React.FC<{ fileUrl: string }> = ({ fileUrl }) => {
	return (
		<Link href={fileUrl} target="_blank">
			<VStack
				w="full"
				rounded="4px"
				border="1px"
				borderColor="gray.300"
				_hover={{
					bg: 'gray.100',
				}}
				p={8}
			>
				<Icon as={AiOutlineCloudDownload} boxSize="75px" color="gray" />
				<Text>Tidak dapat melakukan pratayang berkas.</Text>
				<Text>
					Silakan klik untuk <b>unduh</b>.
				</Text>
			</VStack>
		</Link>
	);
};

/**
 * Component for preview file. This component should be imported using Next.js Dynamic without SSR.
 * @date 08/06/2023 - 20:47:56
 *
 * @param {{ file: any; }} { file }
 * @returns {*}
 */
const PreviewFile: React.FC<PreviewFileProps> = ({ file }) => {
	const [numberPages, setNumberPages] = React.useState<number>(1);
	const [pdfScale, setPdfScale] = React.useState(1);

	const fileIsString = typeof file === 'string';

	const fileTypeFile =
		(fileIsString ? file.split('.') : file['type'].split('/'))
			.pop()
			?.toLowerCase() ?? '';

	const [error, setError] = React.useState<Error | null>(null);

	const showPDF = AcceptedExtensionFile.PDF.map((it) =>
		it.split('/').pop()
	).includes(fileTypeFile);

	const showImage = AcceptedExtensionFile.IMAGE.map((it) =>
		it.split('/').pop()
	).includes(fileTypeFile);

	if (showPDF) {
		const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
			setNumberPages(numPages);
		};

		const onDocumentLoadError = (error: Error) => {
			setError(error);
		};

		const pdfFileString = fileIsString ? file : URL.createObjectURL(file);

		return (
			<Box
				border="1px"
				borderColor="gray.300"
				position="relative"
				width="full"
				h="full"
				minH="500px"
			>
				<Box
					position="absolute"
					display="grid"
					gridTemplateRows="1fr 1fr"
					gap="1"
					top="2"
					right="6"
					zIndex={10}
				>
					<IconButton
						aria-label="perbesar"
						title="perbesar"
						onClick={() => {
							setPdfScale(pdfScale + 0.1 >= 2 ? 2 : pdfScale + 0.1);
						}}
						icon={<Icon as={AiOutlineZoomIn} />}
					/>
					<IconButton
						aria-label="perkecil"
						title="perkecil"
						onClick={() => {
							setPdfScale(pdfScale - 0.1 <= 0.2 ? 0.2 : pdfScale - 0.1);
						}}
						icon={<Icon as={AiOutlineZoomOut} />}
					/>
					<Link href={pdfFileString} target="_blank">
						<IconButton
							title="Unduh"
							aria-label="unduh"
							onClick={() => {
								setPdfScale(pdfScale - 0.1 <= 0.2 ? 0.2 : pdfScale - 0.1);
							}}
							icon={<Icon as={AiOutlineCloudDownload} />}
						/>
					</Link>
				</Box>

				<Box position="absolute" top="0" h="full" w="full" overflow="auto">
					<Document
						file={pdfFileString}
						options={options}
						onLoadSuccess={onDocumentLoadSuccess}
						onLoadError={onDocumentLoadError}
						loading={
							<Box w="full" h="full" display="grid" placeItems="center">
								<Spinner />
							</Box>
						}
						error={<PreviewError fileUrl={pdfFileString} />}
					>
						{Array.from({ length: numberPages }).map((_, index) => (
							<Page
								key={`page_${index + 1}`}
								pageNumber={index + 1}
								height={842}
								width={595}
								scale={pdfScale}
							/>
						))}
					</Document>
				</Box>
			</Box>
		);
	}

	if (showImage) {
		return (
			<Box border="1px" borderColor="gray.300" h="full">
				{error ? (
					<PreviewError
						fileUrl={fileIsString ? file : URL.createObjectURL(file)}
					/>
				) : (
					<Image
						objectFit="cover"
						h="full"
						w="auto"
						src={fileIsString ? file : URL.createObjectURL(file)}
						alt="User photo"
						onError={() => setError(new Error('Error load image: ' + file))}
					/>
				)}
			</Box>
		);
	}

	return (
		<Box
			h="full"
			w="full"
			rounded="4px"
			border="1px"
			borderColor="gray.300"
			p={8}
		>
			<Text variant="normal" align="center">
				Berkas yang diunggah tidak valid
			</Text>
			{error && (
				<Text variant="normal" align="center" color="red">
					Error: {error.message}
				</Text>
			)}
		</Box>
	);
};

export default PreviewFile;
