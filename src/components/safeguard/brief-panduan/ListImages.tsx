import { Card, Icon, IconButton, Image, WrapItem } from '@chakra-ui/react';
import React from 'react';
import { IoTrashBin } from 'react-icons/io5';

import PopupPreviewButton from '@/components/safeguard/brief-panduan/PopupPreviewButton';

import { useDeleteFotoBriefPanduan } from '@/http/brief-panduan/hooks/useDeleteFotoBriefPanduan';

import { BerkasFotoPanduan } from '@/types/safeguard/brief-panduan/briefPanduan';
export interface ListImagesProps {
	images: BerkasFotoPanduan[];
}

/**
 * List of images Brief Panduan
 * @date 02/06/2023 - 18:35:01
 *
 * @param {{ images: any; }} { images }
 * @returns {*}
 */
const ListImages: React.FC<ListImagesProps> = ({ images }) => {
	const { mutate: deleteFotoBriefPanduan } = useDeleteFotoBriefPanduan();

	const handleDeleteFotoBriefPanduan = (foto_id: string) => {
		return deleteFotoBriefPanduan({ params: { foto_id } });
	};
	return (
		<>
			{images.length > 0 &&
				images?.map((item, index) => (
					<WrapItem key={Number(index)} mb={1}>
						<Card overflow="hidden" position="relative" w={120} h={120}>
							<Image
								boxSize="120px"
								borderRadius="md"
								objectFit="cover"
								alt="sad"
								src={item.file_url}
							/>
							<IconButton
								position="absolute"
								zIndex={2}
								outline="none"
								right={0}
								color="white"
								background="transparent"
								_hover={{ bg: 'transparent' }}
								aria-label="delete-foto"
								onClick={() => handleDeleteFotoBriefPanduan(item.id)}
								icon={<Icon as={IoTrashBin} color="red.500" />}
							/>
							<PopupPreviewButton fotoItem={item} />
						</Card>
					</WrapItem>
				))}
		</>
	);
};

export default ListImages;
