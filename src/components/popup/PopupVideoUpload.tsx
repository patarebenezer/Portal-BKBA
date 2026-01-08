import {
	Button,
	Flex,
	FormControl,
	FormErrorMessage,
	FormLabel,
	Input,
	Modal,
	ModalBody,
	ModalCloseButton,
	ModalContent,
	ModalHeader,
	ModalOverlay,
	Text,
	UseDisclosureReturn,
	VStack,
} from '@chakra-ui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useSession } from 'next-auth/react';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

import { useLinkVideo } from '@/http/berkas/hooks/useLinkVideo';
import { usePostVideo } from '@/http/berkas/hooks/usePostLinkVideo';

export interface PopupDetailTableProps {
	layoutDisclosure: UseDisclosureReturn;
	linkVideo?: string;
}

export interface LinkVideoParams {
	linkVideo?: string;
}

const PopupVideoUpload: React.FC<PopupDetailTableProps> = ({
	layoutDisclosure,
	linkVideo,
}) => {
	const schemaValidation = z.object({
		linkVideo: z.string().min(1, { message: 'masukkan link video' }),
	});
	const { data: sessionData } = useSession();
	const nsm = sessionData?.user?.nsm ?? '';
	const { refetch } = useLinkVideo({ nsm });
	const { mutateAsync: submitVideo, isLoading: submitLoading } = usePostVideo();

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<LinkVideoParams>({
		resolver: zodResolver(schemaValidation),
	});

	const formSubmit = handleSubmit(async (data, e) => {
		e?.preventDefault();
		return await submitVideo(
			{
				nsm,
				link: data?.linkVideo,
			},
			{
				onSuccess: async () => {
					refetch();
					layoutDisclosure.onClose?.();
				},
			}
		);
	});

	React.useEffect(() => {
		reset();
	}, [reset, layoutDisclosure]);

	return (
		<Modal
			isOpen={layoutDisclosure.isOpen}
			onClose={layoutDisclosure.onClose}
			size="md"
		>
			<ModalOverlay />
			<ModalContent>
				<ModalHeader borderBottom="1px solid" borderColor="gray.200">
					<Text fontSize="md">{linkVideo ? 'Ubah' : 'Tambah'} Link Video</Text>
				</ModalHeader>
				<ModalCloseButton />
				<ModalBody>
					<form onSubmit={formSubmit}>
						<VStack my={4}>
							<FormControl isInvalid={!!errors.linkVideo}>
								<FormLabel
									htmlFor="linkVideo"
									fontSize="sm"
									fontWeight="semibold"
								>
									Link Video Dokumentasi BKBA (Opsional)
								</FormLabel>
								<Input
									type="text"
									_focusVisible={{
										outline: 'none',
									}}
									{...register('linkVideo')}
									defaultValue={linkVideo}
									autoComplete="off"
									fontSize="sm"
									placeholder="Masukkan link video"
								/>
								<FormErrorMessage>
									{errors.linkVideo && errors.linkVideo.message}
								</FormErrorMessage>
							</FormControl>
							<Flex w="full" justify="flex-end" pt={2}>
								<Button
									colorScheme="blue"
									type="submit"
									fontWeight="normal"
									textAlign="center"
									isLoading={submitLoading}
								>
									Simpan
								</Button>
							</Flex>
						</VStack>
					</form>
				</ModalBody>
			</ModalContent>
		</Modal>
	);
};

export default PopupVideoUpload;
