// Bahasa Melayu voice-over script: one line per scene, in the same order as the scenes in reels.js.
// Numbers are written out in words so the narrator reads them correctly.
const VOICEOVER = {
  '01-meet-smart-b2b': [
    'Kualiti, dari pemasangan hingga pemulihan. Kenali SMART B2B, daripada TM Network Kedah dan Perlis.',
    'Kembali kepada asas: pemasangan dan pemulihan drop fiber yang dibuat dengan betul, dan dipantau dari tiang hingga ke router pelanggan.',
    'Perjalanannya ada tiga peringkat. Pasang drop fiber. Pantau kualiti dengan bukti dan data. Dan pulihkan perkhidmatan dengan menyelesaikan punca sebenar.',
    'Matlamatnya? Mencegah gangguan perkhidmatan, memastikan kualiti kerja, mengurangkan lawatan berulang, dan meningkatkan kebolehpercayaan perkhidmatan.',
    'Seterusnya: kenapa kerja yang telah ditutup masih boleh gagal.',
  ],
  '02-closed-is-not-quality': [
    'Kerja sudah ditutup. Masalah selesai? Belum tentu.',
    'Di antara tiang dan premis pelanggan, ada empat jurang tersembunyi: bahan yang tidak patuh, penamatan yang lemah, bacaan fiber yang tidak memuaskan, dan punca masalah yang tidak diselesaikan sepenuhnya.',
    'Ini kerana proses kita masih ada jurang dalam pengesahan kualiti kerja, pematuhan Arahan Kerja, dan pemantauan selepas kerja.',
    'Tanpa pengesahan dan pemantauan yang konsisten, kerja yang telah ditutup masih boleh membawa kepada kerosakan berulang, kos yang lebih tinggi, dan pelanggan yang tidak berpuas hati.',
    'Seterusnya: kos sebenar sebuah kerja yang lemah.',
  ],
  '03-real-cost': [
    'Satu penamatan yang lemah boleh mencetuskan enam kesan.',
    'Pertama, infant breakdown. Perkhidmatan gagal dalam tempoh tiga puluh hari.',
    'Kedua, kerosakan berulang. Masalah yang sama kembali dalam tempoh sembilan puluh hari.',
    'Dan kesannya bertambah: kadar gangguan perkhidmatan meningkat, lawatan teknikal berulang, kos operasi lebih tinggi, dan kepuasan pelanggan menurun.',
    'Seterusnya: dua titik kawalan kritikal.',
  ],
  '04-critical-points': [
    'Jadi, di manakah kualiti mula terjejas?',
    'Ikuti perjalanan dari pesanan hingga ke pelanggan. Terdapat dua titik kritikal: fulfillment, semasa perkhidmatan dipasang, dan assurance, semasa perkhidmatan dipulihkan.',
    'Di peringkat fulfillment, perkhidmatan berfungsi pada hari pertama, tetapi gagal beberapa hari kemudian. Contohnya, bacaan fiber terlalu hampir dengan had, penamatan yang lemah, atau pemasangan drop fiber yang tidak kemas.',
    'Di peringkat assurance, perkhidmatan dipulihkan, tetapi tidak benar-benar dibaiki. Simptom hilang, punca masih ada, dan pelanggan membuat aduan semula.',
    'SMART B2B membawa pasukan daripada mengendalikan aduan secara reaktif, kepada kawalan kualiti secara pencegahan.',
    'Seterusnya: lima peringkat kawalan.',
  ],
  '05-five-control-stages': [
    'Lima peringkat. Satu perjalanan yang menyeluruh.',
    'Sebelum kerja: latihan Back to Basic, bahan yang diluluskan, dan peralatan yang sedia. Semasa kerja: senarai semak mengikut jenis kerja, kod punca dan kod penyelesaian. Selepas kerja: bukti VISE, bacaan fiber dan semakan kualiti kerja. Selepas siap: pemantauan tiga puluh dan sembilan puluh hari. Dan tindakan pembetulan: audit, coaching, pengesahan pembaikan, dan SPINE jika ketidakpatuhan disahkan.',
    'Seterusnya: perubahan utama.',
  ],
  '06-key-change': [
    'Ini bukan tentang gambar.',
    'Kita bukan sekadar bertanya, adakah juruteknik sudah menghantar gambar dalam VISE? Kita mahu tahu: adakah bukti dan data menunjukkan kerja mematuhi Arahan Kerja, menyelesaikan punca masalah, dan tidak meninggalkan sebarang risiko?',
    'SMART B2B memberikan satu paparan untuk setiap kerja: rekod kerja, bukti VISE, prestasi tiga puluh dan sembilan puluh hari, serta dapatan audit.',
    'VISE kekal sebagai sistem pengumpulan bukti. SMART B2B menyatukan semuanya.',
    'Seterusnya: seni bina digital.',
  ],
  '07-digital-architecture': [
    'SMART B2B dibina di atas sistem yang sudah digunakan oleh TM.',
    'Data mengalir dari TMForce, ke VISE untuk gambar dan bacaan fiber, ke ReDi untuk trend prestasi, ke PREVENTRA untuk amaran risiko, masuk ke SMART B2B, dan seterusnya ke SPINE untuk tindakan pembetulan.',
    'Ia dikuasakan oleh Microsoft Power Platform. SharePoint mengumpul data, Power Apps memadan dan mengesahkannya, dan Power Automate menghantar amaran.',
    'Terdapat empat modul: pemantauan risiko kualiti kerja, pemantauan infant breakdown tiga puluh hari, analisis kerosakan berulang sembilan puluh hari, dan penjejak tindakan pembetulan.',
    'Seterusnya: aliran kerja audit dan tindakan.',
  ],
  '08-audit-workflow': [
    'Daripada bukti, kepada tindakan.',
    'Ada enam langkah. Kumpul data dari ReDi, VISE dan PREVENTRA. Satukan bukti dalam Power Apps. Audit setiap CTT atau pesanan berdasarkan Arahan Kerja. Paparkan keputusan di halaman pematuhan. Pengurus menyemak dan membuat keputusan. Kemudian, Power Automate menghantar e-mel kepada pasukan lapangan.',
    'Setiap dapatan ada tindakan susulan: coaching untuk menutup jurang kualiti kerja, atau penalti melalui SPINE Community.',
    'Seterusnya: keputusan setakat ini.',
  ],
  '09-results': [
    'Keputusannya sudah ada, daripada SFR Kedah dan Perlis.',
    'CTT penyambung drop fiber menurun daripada sembilan ratus enam puluh lapan pada bulan September, kepada tujuh ratus lima belas pada bulan Oktober. Itu dua ratus lima puluh tiga tiket lebih sedikit.',
    'Penurunan sebanyak dua puluh enam perpuluhan satu peratus, dalam masa sebulan.',
    'Selepas meningkat sepanjang tahun, Oktober akhirnya mematahkan trend itu. Namun, jumlahnya masih hampir tiga kali ganda purata separuh tahun pertama. Jadi, usaha ini diteruskan.',
    'Anggaran kos pemulihan yang dapat dijimatkan: lebih dua puluh dua ribu ringgit.',
    'Seterusnya: pasukan di sebalik SMART B2B.',
  ],
  '10-team-key-message': [
    'Buat dengan betul, pada kali pertama.',
    'Buat dengan betul pada kali pertama. Sahkan kualiti secara digital. Cegah kerosakan seterusnya.',
    'Hasilnya: kualiti perkhidmatan yang lebih baik, kos operasi yang lebih rendah, dan pelanggan yang lebih gembira.',
    'Kenali Pioneer X, pasukan SMART B2B dari Network Kedah dan Perlis.',
    'SMART B2B. Terima kasih kerana menonton.',
  ],
};
if (typeof module !== 'undefined') module.exports = VOICEOVER;
