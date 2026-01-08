import { HStack } from '@chakra-ui/react';
import * as React from 'react';

import CardDownload from '@/components/general/card_download/CardDownload';

import { useDownloadKomitmenMadrasah } from '@/http/download/hooks/useDownloadKomitmenMadrasah';
import { useDownloadKomitmenPekerja } from '@/http/download/hooks/useDownloadKomitmenPekerja';
import { useDownloadSuratTugas } from '@/http/download/hooks/useDownloadSuratTugas';
export interface SuratTugasProps {}

/**
 * Download Surat Tugas Konstruksi File
 * @date 02/06/2023 - 19:32:01
 *
 * @returns {*}
 */
const SuratTugasDownload: React.FC<SuratTugasProps> = () => {
	const { isLoading: downloadingSuratTugas, downloadSuratTugas } =
		useDownloadSuratTugas();
	const { isLoading: downloadingKomitmenMadrasah, downloadKomitmenMadrasah } =
		useDownloadKomitmenMadrasah();
	const { isLoading: downloadingKomitmenPekerja, downloadKomitmenPekerja } =
		useDownloadKomitmenPekerja();

	return (
		<HStack mx={{ base: 4, md: 8 }} my={{ base: 2, md: 4 }} gap={2}>
			<CardDownload
				title="Surat_Tugas"
				onClick={downloadSuratTugas}
				loading={downloadingSuratTugas}
			/>
			<CardDownload
				title="Komitmen_Madrasah"
				onClick={downloadKomitmenMadrasah}
				loading={downloadingKomitmenMadrasah}
			/>
			<CardDownload
				title="Komitmen_Perorangan"
				onClick={downloadKomitmenPekerja}
				loading={downloadingKomitmenPekerja}
			/>
		</HStack>
	);
};

export default SuratTugasDownload;
