import { Box, ListItem, OrderedList, Text } from '@chakra-ui/react';
import * as React from 'react';

import {
	PekerjaKonstruksi,
	SuratTugas,
} from '@/types/safeguard/surat-tugas/suratTugas';

export interface TemplateKomitmenPekerjaProps {
	suratTugasData?: SuratTugas;
}
const PekerjaList: React.FC<{ pekerjaData?: PekerjaKonstruksi }> = ({
	pekerjaData,
}) => (
	<Box justifyContent="center" alignItems="center" display="flex" w="full">
		<Box
			px={8}
			py={14}
			width={{ base: 'full', md: '16cm' }}
			height="auto"
			fontSize="11px"
		>
			<Box mb={4} textAlign="right" fontSize="10px" color="gray.600">
				<Text as="i">
					Lampiran 2
					<br />
					Komitmen Perorangan pada Kode Etik (Swakelola)
				</Text>
			</Box>
			<Text textAlign="center" fontSize="xs" fontWeight={700} my={4}>
				Komitmen Perorangan pada Kode Etik
				<br />
				(pekerja lepasan)
			</Text>
			<Text>
				Saya yang bertandatangan di bawah ini telah memahami dan akan mematuhi
				dan menjalankan Kode Etik dan Tata Perilaku Proyek REP- MEQR.
				<br /> Jika saya melakukan pelanggaran Kode Etik sebagaimana diatur
				dalam Panduan, baik di lokasi kerja, di lingkungan sekitar lokasi kerja,
				atau di lingkungan masyarakat maka saya siap menerima sanksi sesuai
				dengan bentuk pelanggaran yang saya lakukan, mulai dari sanksi
				administratif, pemutusan hubungan kerja, bahkan diproses secara hukum.
				<br />
				Saya selaku pribadi sebagai pekerja lepasan menyatakan persetujuan dan
				berkomitmen untuk: Mematuhi dan menerapkan Kode Etik secara
				bertanggungjawab. Menerima penjelasan Kode Etik yang diberikan oleh
				Madrasah tempat saya bekerja. Menghargai keragaman dan memperlakukan
				teman kerja lainnya dengan hormatterlepas dari budaya, ide, pendapat,
				keterbatasan, jenis kelamin, suku, asal, keyakinan politik, keyakinan
				agama, kelas sosial, dan tingkat pendidikan.Berlaku sopan terhadap diri
				sendiri maupun orang lain terutama perempuan dan anak, seperti; tidak
				mengeluarkan kata-kata kasar, melakukan pelecehan dan kekerasan seksual,
				dan tindakan lainnya yang tidak sesuai dengan nilai, norma dan budaya
				setempat.
			</Text>
			<OrderedList my={1}>
				<ListItem>
					Mematuhi dan menerapkan Kode Etik secara bertanggungjawab.
				</ListItem>
				<ListItem>
					Menerima penjelasan Kode Etik yang diberikan oleh Madrasah tempat saya
					bekerja.
				</ListItem>
				<ListItem>
					Menghargai keragaman dan memperlakukan teman kerja lainnya dengan
					hormat terlepas dari budaya, ide, pendapat, keterbatasan, jenis
					kelamin, suku, asal, keyakinan politik, keyakinan agama, kelas sosial,
					dan tingkat pendidikan.Berlaku sopan terhadap diri sendiri maupun
					orang lain terutama perempuan dan anak, seperti; tidak mengeluarkan
					kata-kata kasar, melakukan pelecehan dan kekerasan seksual, dan
					tindakan lainnya yang tidak sesuai dengan nilai, norma dan budaya
					setempat.
				</ListItem>
			</OrderedList>
			{/* TTD */}
			<Box
				display="flex"
				justifyContent="flex-end"
				alignItems="flex-end"
				flexDir="column"
			>
				<Box my={10} w="26%">
					<Text>..........................., 20....</Text>
				</Box>
				<Box mt={8} w="26%">
					<Text> {pekerjaData?.nama}</Text>
				</Box>
			</Box>
		</Box>
	</Box>
);
const TemplateKomitmenPekerja: React.FC<TemplateKomitmenPekerjaProps> = ({
	suratTugasData,
}) => {
	return (
		<>
			{suratTugasData?.pekerja_konstruksi.map((pekerjaItem) => (
				<PekerjaList pekerjaData={pekerjaItem} key={pekerjaItem.id} />
			))}
		</>
	);
};

export default TemplateKomitmenPekerja;
