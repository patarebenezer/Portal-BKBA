import { Divider, HStack, Link, Stack, Text, VStack } from '@chakra-ui/react';
import * as React from 'react';

import { listJenisBantaunKonstruksi } from '@/components/konstruksi/kegiatan/contentData';

import { getFilename } from '@/util/getFile';

import { KegiatanKonstruksi } from '@/types/konstruksi/kegiatan-konstruksi/kegiatanKonstruksi';
export interface KegiatanDataProps {
	kegiatanItem?: KegiatanKonstruksi;
}

interface JenisBantuanProps {
	label: string;
	children: React.ReactNode;
}

/**
 * Component for displaying rehabilitasi data
 * @date 08/07/2023 - 15:35:51
 *
 * @param {{ label: any; children: any; }} { label, children }
 * @returns {*}
 */
const RenderRehabData: React.FC<JenisBantuanProps> = ({ label, children }) => {
	return (
		<HStack align="flex-start">
			<Text w="26%">{label}</Text>
			<Text w="2%">:</Text>
			{children}
		</HStack>
	);
};

/**
 * Component for displaying kegiatan konstruksi data
 * @date 26/06/2023 - 11:51:02
 *
 * @returns {*}
 */
const KegiatanData: React.FC<KegiatanDataProps> = ({ kegiatanItem }) => {
	const jenisBantuan = listJenisBantaunKonstruksi.find(
		(item) => item.value === kegiatanItem?.kode_bantuan_konstruksi
	);
	return (
		<Stack spacing={2} fontSize="sm" fontWeight={400}>
			<Text fontSize="16px" fontWeight={600} lineHeight="20px" mb={4}>
				Informasi Kegiatan Konstruksi
			</Text>
			<Divider borderColor="gray.300" borderWidth="1px" />
			<RenderRehabData label="Jenis Bantuan">
				<Text>{jenisBantuan?.name}</Text>
			</RenderRehabData>
			<RenderRehabData label="Dokumen Perjanjian Kerjasama (PKS)">
				<Link color="teal.500" href={kegiatanItem?.url_pks} isExternal>
					{getFilename(kegiatanItem?.url_pks)}
				</Link>
			</RenderRehabData>
			{kegiatanItem?.rehab_ruang.length && (
				<RenderRehabData label="Jenis Perbaikan Berdasarkan Jenis Ruang">
					<VStack align="start" spacing={2}>
						{kegiatanItem?.rehab_ruang?.map((item) => (
							<Stack key={item.id} spacing={0}>
								<Text textAlign="start">{item.deskripsi}</Text>
								{item.deskripsi?.includes('Toilet') ? (
									<>
										<Text color="gray.500">
											Jumlah Ruang Toilet Pria : {item.jumlah_toilet_pria}
										</Text>
										<Text color="gray.500">
											Jumlah Ruang Toilet Wanita : {item.jumlah_toilet_wanita}
										</Text>
									</>
								) : (
									<Text color="gray.500">
										Jumlah Ruang : {item.jumlah_ruang}
									</Text>
								)}
							</Stack>
						))}
					</VStack>
				</RenderRehabData>
			)}
			{kegiatanItem?.komponen_rehab_ruang.length && (
				<RenderRehabData label="Jenis Rehabilitasi">
					<VStack align="start" spacing={2}>
						{kegiatanItem?.komponen_rehab_ruang?.map((item) => (
							<Text textAlign="start" key={item.id}>
								{item.deskripsi}
							</Text>
						))}
					</VStack>
				</RenderRehabData>
			)}
			{kegiatanItem?.rehab_fasilitas_sanitasi.length && (
				<RenderRehabData label="Jenis Pembangunan">
					<VStack align="start" spacing={2}>
						{kegiatanItem?.rehab_fasilitas_sanitasi?.map((item) => (
							<Stack key={item.id} spacing={0}>
								<Text textAlign="start">{item.deskripsi}</Text>
								{item.deskripsi?.includes('Toilet') && (
									<>
										<Text color="gray.500">
											Jumlah Ruang Toilet Pria : {item.jumlah_toilet_pria}
										</Text>
										<Text color="gray.500">
											Jumlah Ruang Toilet Wanita : {item.jumlah_toilet_wanita}
										</Text>
										<Text color="gray.500">
											Jumlah Ruang Toilet Difabel : {item.jumlah_toilet_difabel}
										</Text>
									</>
								)}
							</Stack>
						))}
					</VStack>
				</RenderRehabData>
			)}
			{kegiatanItem?.pengalihan_bantuan_bkba_cianjur && (
				<RenderRehabData label="Ketersediaan Dokumen">
					<VStack align="start" spacing={2}>
						<Text>
							Pengadaan Perabot :{' '}
							{kegiatanItem?.pengalihan_bantuan_bkba_cianjur?.dok_perabot}
						</Text>
						<Text>
							Pengadaan Peralatan Pembelajaran :{' '}
							{
								kegiatanItem?.pengalihan_bantuan_bkba_cianjur
									?.dok_peralatan_pembelajaran
							}
						</Text>
						<Text>
							Pengadaan Buku :{' '}
							{
								kegiatanItem?.pengalihan_bantuan_bkba_cianjur
									?.dok_pengadaan_buku
							}
						</Text>
						<Text>
							File Dokumen Teknis :{' '}
							<Link
								color="teal.500"
								href={
									kegiatanItem?.pengalihan_bantuan_bkba_cianjur?.url_dokumen
								}
								isExternal
							>
								{getFilename(
									kegiatanItem?.pengalihan_bantuan_bkba_cianjur?.url_dokumen
								)}
							</Link>
						</Text>
					</VStack>
				</RenderRehabData>
			)}
		</Stack>
	);
};

export default KegiatanData;
