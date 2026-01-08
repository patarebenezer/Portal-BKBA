import {
	Alert,
	AlertIcon,
	AlertTitle,
	Box,
	Image,
	Skeleton,
	Text,
} from '@chakra-ui/react';
import * as React from 'react';
import { useTimeout } from 'react-use';

export interface ImagePreviewProps {
	previewImage: string;
	altText: string;
	previewHeight?: string;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({
	previewImage,
	altText,
	previewHeight = '400px',
}) => {
	const [previewError, setPreviewError] = React.useState<React.SyntheticEvent<
		HTMLImageElement,
		Event
	> | null>(null);

	const isHTTPImage = previewImage.startsWith('http');

	// Defer loading external image as Google Object Storage
	// takes a while to generate the image.
	const timeoutSecond = isHTTPImage ? 3000 : 0;
	const [isReady] = useTimeout(timeoutSecond);

	const isLoaded = Boolean(isReady());

	if (previewError && isLoaded) {
		return (
			<Box>
				<Alert status="error">
					<AlertIcon />
					<AlertTitle mr={2}>
						Terjadi kesalahan dalam memuat gambar, silakan coba lagi.
					</AlertTitle>
				</Alert>
			</Box>
		);
	}

	return (
		<Skeleton isLoaded={isLoaded}>
			<Box
				w="full"
				h={[`calc(${previewHeight} / 2)`, previewHeight]}
				display="flex"
				flexDirection="column"
				alignItems="center"
				justifyContent="center"
			>
				<Image
					py={2}
					src={previewImage}
					alt={altText}
					w="auto"
					maxH={[`calc(${previewHeight} / 2)`, `calc(${previewHeight} - 50px)`]}
					loading="lazy"
					onError={(error) => {
						if (isLoaded) {
							console.error(error);
							setPreviewError(error);
						}
					}}
				/>
				{isHTTPImage && (
					<Box>
						<Text>{previewImage.split('/').pop()}</Text>
					</Box>
				)}
			</Box>
		</Skeleton>
	);
};

export default ImagePreview;
