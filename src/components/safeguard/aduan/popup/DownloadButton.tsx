import { Button } from '@chakra-ui/react';

import { useDownloadAduan } from '@/http/download/hooks/useDownloadAduanFile';

import { Aduan } from '@/types/safeguard/aduan/aduan';
interface DownloadButtonProps {
	aduanItem: Aduan;
}

/**
 * Component download aduan attachment
 * @date 07/06/2023 - 09:47:01
 *
 * @param {{ aduanItem: any; }} { aduanItem }
 * @returns {*}
 */
const DownloadButton: React.FC<DownloadButtonProps> = ({ aduanItem }) => {
	const { downloadAduan, isLoading } = useDownloadAduan();
	return (
		<>
			<Button
				size="sm"
				fontWeight={500}
				borderRadius="base"
				bg="white"
				border="1px solid"
				borderColor="gray.300"
				color={aduanItem?.is_relevan ? 'green.600' : 'red.500'}
				isDisabled={isLoading}
				onClick={() => downloadAduan(aduanItem?.id)}
			>
				Unduh
			</Button>
		</>
	);
};

export default DownloadButton;
