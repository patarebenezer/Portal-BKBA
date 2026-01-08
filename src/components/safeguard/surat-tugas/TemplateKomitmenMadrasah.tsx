import {
	Box,
	Heading,
	HStack,
	ListItem,
	OrderedList,
	Text,
} from '@chakra-ui/react';
import { format } from 'date-fns';
import * as React from 'react';

import { SuratTugas } from '@/types/safeguard/surat-tugas/suratTugas';

export interface TemplateKomitmenMadrasahProps {
	suratTugasData?: SuratTugas;
}

const ItemList: React.FC<{ label: string; value?: string }> = ({
	label,
	value,
}) => (
	<HStack mb={2}>
		<Text w="20%">{label}</Text>
		<Text>:</Text>
		<Text>{value}</Text>
	</HStack>
);

const TemplateKomitmenMadrasah: React.FC<TemplateKomitmenMadrasahProps> = ({
	suratTugasData,
}) => {
	return (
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
						Lampiran 1
						<br />
						Komitmen Madrasah pada Kode Etik
					</Text>
				</Box>
				<Heading textAlign="center" as="h2" size="sm">
					PROYEK REFORMASI MADRASAH
				</Heading>
				<Heading textAlign="center" as="h2" size="sm">
					REALIZING EDUCATION'S PROMISE - MADRASAH EDUCATION QUALITY REFORM
					(REP- MEQR)
				</Heading>
				<Text textAlign="center" fontSize="xs" fontWeight={700} my={4}>
					KOMITMEN MADRASAH
					<br />
					Pada Panduan Keamanan, Keselematan dan Kesehatan Kerja (K4) dan Kode
					Etik
				</Text>
				<Text>
					Saya yang bertandatangan di bawah ini selaku Kepala Madrasah/
					Penanggungjawab pekerjaan di Madrasah, memahami dan akan mematuhi dan
					menjalankan Kode Etik dan Tata Perilaku Proyek REP- MEQR <br />
					Penerapan Kode Etik adalah suatu hal penting dan mendasar. Oleh karena
					itu, Saya menyatakan bahwa kegagalan mengikuti aturan perilaku atau
					melakukan / terlibat dalam tindakan yang dilarang, sebagaimana yang
					diatur dalam panduan ini, dapat dianggap sebagai bentuk pelanggaran;
					baik di lokasi kerja, di lingkungan sekitar lokasi kerja, atau di
					lingkungan masyarakat; Setiap pelanggaran akan mendapatkan sanksi
					sesuai dengan bentuk pelanggaran yang dilakukan, mulai dari sanksi
					administratif, pemutusan hubungan kerja, bahkan diproses secara hukum.
					Atas dasar hal tersebut di atas, maka Saya menyatakan persetujuan dan
					berkomitmen untuk melaksanakan pekerjaan Proyek, melalui :
				</Text>
				<OrderedList>
					<ListItem>
						Mematuhi dan menerapkan Kode Etik ini secara bertanggungjawab.
					</ListItem>
					<ListItem>
						Berpartisipasi aktif dalam sosialisasi Kode Etik yang
						diselenggarakan oleh pimpinan.
					</ListItem>
					<ListItem>
						Melakukan langkah-langkah praktis dalam mengimplementasikan strategi
						pengelolaan dan rencana pelaksanaan berdasarkan Kerangka Kerja
						Lingkungan dan Sosial.
					</ListItem>
					<ListItem>
						Mematuhi kebijakan etis atas kepatuhan aspek dalam Kode Etik yang
						dapat mengganggu atau merusak kemampuan kerja pada penerapan Proyek.
					</ListItem>
					<ListItem>
						Menghargai keragaman dan memperlakukan sumber daya manusia dengan
						hormat terlepas dari budaya, ide, pendapat, keterbatasan, jenis
						kelamin, etnis, asal, keyakinan politik, keyakinan agama, generasi,
						status sipil, kelas sosial, dan tingkat pendidikan
					</ListItem>
					<ListItem>
						Berlaku sopan terhadap diri sendiri maupun orang lain terutama
						perempuan dan anak, seperti; tidak mengeluarkan kata-kata kasar,
						melakukan pelecehan dan kekerasan seksual, dan tindakan lainnya yang
						tidak sesuai dengan nilai, norma dan budaya setempat.
					</ListItem>
					<ListItem>
						Saya bersedia untuk melaporkan kepada Pimpinan Proyek atau melalui
						saluran yang ada tentang segala tindakan yang berkaitan dengan
						pelanggaran Kode Etik dan ketentuan terkait lainnya, seperti Panduan
						Keamanan, Keselamatan dan Kesehatan Kerja (K4) serta Pencegahan
						Kekerasan Berbasis Gender/Anak.
					</ListItem>
					<ListItem>
						Saya akan mentaati Panduan Keamanan, Keselamatan dan Kesehatan Kerja
						(K4) serta Pencegahan Kekerasan Berbasis Gender/Anak dengan
						memperhatikan hal-hal berikut:
					</ListItem>
				</OrderedList>
				<Text textAlign="center" fontSize="xs" fontWeight={700} my={4}>
					Sanksi
				</Text>
				<Text mb={1}>
					Saya memahami bahwa jika saya melanggar Kode Etik ini, saya akan
					mengambil tindakan disipliner, yang meliputi:
				</Text>
				<OrderedList mb={1}>
					<ListItem>Peringatan informal.</ListItem>
					<ListItem>Peringatan formal.</ListItem>
					<ListItem>Sanksi administratif</ListItem>
					<ListItem>Pemutusan hubungan kontrak.</ListItem>
					<ListItem>Melaporkan ke polisi jika diperlukan.</ListItem>
				</OrderedList>
				<Text mb={1}>
					Saya memahami bahwa saya turut bertanggung jawab untuk memastikan
					bahwa aturan-aturan dalam Kode Etik ini WAJIB dipenuhi. Oleh
					karenanya, Saya akan mematuhi standar tersebut dan ketentuan terkait
					lainnya.
				</Text>
				<Text mb={2}>
					Saya memahami bahwa semua tindakan yang tidak sesuai dengan Kode Etik
					ini atau melakukan berbagai tindakan yang tidak sesuai dengan Panduan
					Keamanan, Keselamatan, Kesehatan Kerja (K4) serta Pencegahan Kekerasan
					Berbasis Gender/Anak pada Proyek ini, dapat mengakibatkan tindakan
					disipliner yang dapat mempengaruhi kontrak kerja Saya yang sedang
					berlangsung.
				</Text>
				<Text mb={2}>
					Komitmen ini ditandatangani di {suratTugasData?.nama_kabkota}. pada
					tanggal {format(new Date(), 'dd/MM/yyyy')}
				</Text>
				<ItemList label="Nama" value="_______________________" />
				<ItemList
					label="Jabatan"
					value="Kepala Madrasah/ Penanggungjawab pekerjaan di Madrasah"
				/>
				<ItemList label="Tanda tangan" value="_______________________" />
			</Box>
		</Box>
	);
};

export default TemplateKomitmenMadrasah;
