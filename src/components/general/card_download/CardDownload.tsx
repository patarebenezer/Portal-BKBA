import { Button, Card, HStack, Icon, Image, Text } from '@chakra-ui/react';
import * as React from 'react';
import { BsFilePdfFill } from 'react-icons/bs';
import { ImDownload3 } from 'react-icons/im';

export interface CardDownloadProps {
	title: string;
	onClick?: () => void;
	thumbnail?: string;
	loading?: boolean;
}

const CardDownload: React.FC<CardDownloadProps> = ({
	title,
	onClick,
	thumbnail,
	loading,
}) => {
	return (
		<Card variant="outline" bg="gray.100" w={60} p={4}>
			<HStack pb={4} spacing={0} fontSize="sm" color="bkba.500">
				<Icon fontSize="2xl" color="red.500" as={BsFilePdfFill} mr={1} />
				<Text noOfLines={1}>{title}</Text>
				<Text>.pdf</Text>
			</HStack>
			{thumbnail && (
				<Image
					borderRadius="md"
					h="220px"
					src={thumbnail}
					alt="thumbnail"
					mb={4}
				/>
			)}
			<Button
				bg="white"
				rightIcon={<Icon as={ImDownload3} color="bkba.500" ml={1} />}
				size="sm"
				border="1px solid"
				borderColor="gray.300"
				fontSize="sm"
				_hover={{ bg: 'transparant' }}
				onClick={onClick}
				isDisabled={loading}
			>
				Unduh
			</Button>
		</Card>
	);
};

export default CardDownload;
