import { Card, Flex, Image, Text, Wrap, WrapItem } from '@chakra-ui/react';
import * as React from 'react';

import { BreifPanduanData } from '@/types/reporting/safeguardData';
export interface BriefingPanduanProps {
	briefPanduanData: BreifPanduanData;
}

/**
 * sub components - briefing panduan safeguard
 * @date 16/06/2023 - 17:19:59
 *
 * @param {{ briefPanduanData: any; }} {
	briefPanduanData,
}
 * @returns {*}
 */
const BriefingPanduan: React.FC<BriefingPanduanProps> = ({
	briefPanduanData,
}) => {
	return (
		<Flex bg="gray.50" mb={6} rounded="md" flexDirection="column">
			<Text
				fontSize={{ base: '10px', md: '14px', lg: '16px' }}
				fontWeight={600}
				bg="gray.100"
				rounded="md"
				py={3}
				px={6}
			>
				3. {briefPanduanData?.nama_item}
			</Text>
			<Wrap spacing={4} p={6}>
				{briefPanduanData?.data?.map((img, index) => (
					<WrapItem key={Number(index)} mb={1}>
						<Card overflow="hidden" position="relative" w={120} h={120}>
							<Image
								boxSize="120px"
								borderRadius="md"
								objectFit="cover"
								src={img.file_url}
								alt={img.nama_file}
							/>
						</Card>
					</WrapItem>
				))}
			</Wrap>
		</Flex>
	);
};

export default BriefingPanduan;
