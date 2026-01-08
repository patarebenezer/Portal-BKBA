import { Box, Grid, GridItem, Heading, Text } from '@chakra-ui/react';
import { format, parseISO } from 'date-fns';
import { id } from 'date-fns/locale';
import * as React from 'react';

import { SuratTugas } from '@/types/safeguard/surat-tugas/suratTugas';

export interface TemplateSuratTugasProps {
	suratTugasData?: SuratTugas;
}

const TemplateSuratTugas: React.FC<TemplateSuratTugasProps> = ({
	suratTugasData,
}) => {
	const tugasPekerja: string[] = [
		'mentaati Panduan Keamanan, Kesehatan dan Keselamatan Kerja (K4) Proyek;',
		'menggunakan Alat Pelindung Diri (APD) yang disediakan oleh Madrasah;',
		'mentaati dan menandatangani Komitmen pada Kode Etik (lihat Lampiran 2);',
	];
	return (
		<Box justifyContent="center" alignItems="center" display="flex" w="full">
			<Box
				px={8}
				py={14}
				width={{ base: 'full', md: '16cm' }}
				height="auto"
				fontSize="11px"
			>
				<Heading textAlign="center" as="h2" size="sm">
					Surat Tugas
				</Heading>
				<Heading textAlign="center" as="h2" size="sm" mb={6}>
					Nomor: {suratTugasData?.nomor_surat}
				</Heading>
				<Text>
					Sehubungan dengan adanya Pekerjaan Swakelola Rehabilitasi Bantuan
					Kinerja atau Bantuan Afirmasi dari Proyek Madrasah Reform yang akan
					dilaksanakan pada tanggal{' '}
					{suratTugasData?.tgl_awal
						? format(parseISO(suratTugasData?.tgl_awal || ''), 'd MMMM yyyy', {
								locale: id,
						  })
						: '-'}{' '}
					sampai tanggal{' '}
					{suratTugasData?.tgl_akhir
						? format(parseISO(suratTugasData?.tgl_akhir || ''), 'd MMMM yyyy', {
								locale: id,
						  })
						: '-'}
					. di Madrasah {suratTugasData?.nama_madrasah}, Kota{' '}
					{suratTugasData?.nama_kabkota}, maka dengan ini menugaskan kepada
					pekerja lepasan:
				</Text>
				<Box w="full" p={2} my={2} border="1px solid" borderColor="gray.100">
					<Grid
						gap={12}
						gridTemplateColumns="1fr 1fr 1fr"
						p="2"
						fontWeight={500}
					>
						<GridItem>Nama Pekerja</GridItem>
						<GridItem>Alamat Domisili</GridItem>
						<GridItem>Nomor Handphone</GridItem>
					</Grid>
					{suratTugasData?.pekerja_konstruksi.map((pekerjaItem, index) => {
						return (
							<Grid
								columnGap={12}
								bg={index % 2 === 0 ? 'gray.100' : 'white'}
								gridTemplateColumns="1fr 1fr 1fr"
								p="2"
								key={pekerjaItem.id}
								alignItems="center"
								justifyContent="center"
							>
								<GridItem>{pekerjaItem.nama}</GridItem>
								<GridItem>{pekerjaItem.alamat}</GridItem>
								<GridItem>{pekerjaItem.no_hp}</GridItem>
							</Grid>
						);
					})}
				</Box>
				<Text mb={6}>
					Sebagai pekerja lepasan untuk pekerjaan konstruksi rehabilitasi 1)
					ruang kelas; 2) laboratorium; 3) perpustakaan; 4) fasilitas sanitasi
					(baru atau rehabilitasi) wajib melaporkan hasil kegiatannya secara
					harian sampai selesainya pekerjaan konstruksi kepada Kepala Madrasah
					{suratTugasData?.nama_madrasah}
				</Text>
				{/* List Pekerja */}
				<Text>Dalam melaksanakan tugasnya, setiap pekerja wajib:</Text>
				{tugasPekerja.map((tugasItem, index) => (
					<Text key={index}>
						{`${index + 1}) `}
						{tugasItem}
					</Text>
				))}
				<Text my={6}>
					Demikian Surat Tugas ini diberikan untuk dapat dilaksanakan dengan
					penuh tanggung jawab.
				</Text>
				{/* TTD */}
				<Box
					display="flex"
					justifyContent="flex-end"
					alignItems="flex-end"
					flexDir="column"
				>
					<Box my={10} w="32%">
						<Text>
							{`${suratTugasData?.nama_kabkota}, ${format(new Date(), 'yyyy')}`}
						</Text>
						<Text>Kepala Madrasah</Text>
					</Box>
					<Box mt={10} w="32%">
						<Text> {suratTugasData?.kepala_madrasah}</Text>
						<Text>{suratTugasData?.nip_kepala_madrasah}</Text>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};

export default TemplateSuratTugas;
