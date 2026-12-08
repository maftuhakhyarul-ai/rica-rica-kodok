export type Level={theme:string;id:string;words:[string,string][]}
// Setiap level: 10 pasang kosakata (Arab, Indonesia) -> 10 soal unik. Tambah level baru cukup dengan menambah objek di sini.
export const LEVELS:Level[]=[
{theme:'التعارف',id:'Perkenalan',words:[['مرحبا','halo'],['أهلا وسهلا','selamat datang'],['اسمي','namaku'],['ما اسمك','siapa namamu'],['كيف حالك','apa kabarmu'],['شكرا','terima kasih'],['عفوا','sama-sama'],['مع السلامة','selamat tinggal'],['صباح الخير','selamat pagi'],['مساء الخير','selamat sore']]},
{theme:'الأسرة',id:'Keluarga',words:[['أب','ayah'],['أم','ibu'],['أخ','saudara laki-laki'],['أخت','saudara perempuan'],['جد','kakek'],['جدة','nenek'],['عم','paman'],['خالة','bibi (dari ibu)'],['ابن','anak laki-laki'],['بنت','anak perempuan']]},
{theme:'المدرسة',id:'Sekolah',words:[['مدرسة','sekolah'],['معلم','guru'],['طالب','siswa'],['مكتبة','perpustakaan'],['مدير','kepala sekolah'],['ملعب','lapangan'],['مقصف','kantin'],['مسجد','masjid'],['فصل','kelas'],['حديقة','taman']]},
{theme:'الفصل',id:'Ruang Kelas',words:[['كتاب','buku'],['قلم','pena'],['دفتر','buku tulis'],['كرسي','kursi'],['طاولة','meja'],['سبورة','papan tulis'],['حقيبة','tas'],['مسطرة','penggaris'],['ممحاة','penghapus'],['باب','pintu']]},
{theme:'الألوان',id:'Warna',words:[['أحمر','merah'],['أزرق','biru'],['أخضر','hijau'],['أصفر','kuning'],['أسود','hitam'],['أبيض','putih'],['برتقالي','oranye'],['بنفسجي','ungu'],['رمادي','abu-abu'],['بني','cokelat']]},
{theme:'الأعداد',id:'Angka',words:[['واحد','satu'],['اثنان','dua'],['ثلاثة','tiga'],['أربعة','empat'],['خمسة','lima'],['ستة','enam'],['سبعة','tujuh'],['ثمانية','delapan'],['تسعة','sembilan'],['عشرة','sepuluh']]},
{theme:'الحيوانات',id:'Hewan',words:[['قطة','kucing'],['كلب','anjing'],['أسد','singa'],['فيل','gajah'],['حصان','kuda'],['بقرة','sapi'],['سمكة','ikan'],['عصفور','burung'],['جمل','unta'],['أرنب','kelinci']]},
{theme:'الطعام والشراب',id:'Makanan & Minuman',words:[['خبز','roti'],['ماء','air'],['حليب','susu'],['أرز','nasi'],['تفاحة','apel'],['موز','pisang'],['لحم','daging'],['بيضة','telur'],['عصير','jus'],['شاي','teh']]},
{theme:'أعضاء الجسم',id:'Anggota Tubuh',words:[['رأس','kepala'],['عين','mata'],['أذن','telinga'],['أنف','hidung'],['فم','mulut'],['يد','tangan'],['رجل','kaki'],['سن','gigi'],['قلب','jantung'],['ظهر','punggung']]},
{theme:'المهن',id:'Profesi',words:[['طبيب','dokter'],['مهندس','insinyur'],['فلاح','petani'],['شرطي','polisi'],['طباخ','koki'],['سائق','sopir'],['تاجر','pedagang'],['ممرضة','perawat'],['خياط','penjahit'],['طيار','pilot']]}
]
