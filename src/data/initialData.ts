import {
  SchoolProfile,
  AcademicYear,
  ClassRoom,
  Teacher,
  Employee,
  Subject,
  LearningObjective,
  Schedule,
  Student,
  ParentGuardian,
  StudentAttendance,
  TeacherAttendance,
  StudentGrade,
  Extracurricular,
  ExtracurricularMember,
  StudentAchievement,
  StudentViolation,
  AcademicCalendarItem,
  Announcement,
  Letter,
  User,
  Alumni
} from '../types';

export const initialSchoolProfile: SchoolProfile = {
  name: 'SMP Merdeka Indonesia 1',
  npsn: '10604218',
  nss: '201116001001',
  status: 'Negeri',
  address: 'Jl. Merdeka Pendidikan No. 45, Kompleks Edukasi',
  village: 'Pahlawan',
  district: 'Kemuning',
  regency: 'Kota Palembang',
  province: 'Sumatera Selatan',
  postalCode: '30128',
  phone: '(0711) 351289',
  email: 'info@smpmerdeka1.sch.id',
  website: 'https://smpmerdeka1.sch.id',
  principalName: 'Drs. H. Ahmad Fauzi, M.Pd.',
  principalNip: '196805121994031005',
  logoUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=120&auto=format&fit=crop&q=80',
  accreditation: 'A (Unggul)'
};

export const initialAcademicYears: AcademicYear[] = [
  {
    id: 'ay-2024-genap',
    name: '2024/2025',
    semester: 'Genap',
    startDate: '2025-01-06',
    endDate: '2025-06-20',
    isActive: true
  },
  {
    id: 'ay-2024-ganjil',
    name: '2024/2025',
    semester: 'Ganjil',
    startDate: '2024-07-15',
    endDate: '2024-12-20',
    isActive: false
  },
  {
    id: 'ay-2023-genap',
    name: '2023/2024',
    semester: 'Genap',
    startDate: '2024-01-08',
    endDate: '2024-06-21',
    isActive: false
  }
];

export const initialTeachers: Teacher[] = [
  {
    id: 't-01',
    nip: '196805121994031005',
    nuptk: '4538746648200032',
    fullName: 'Drs. H. Ahmad Fauzi',
    title: 'M.Pd.',
    gender: 'L',
    nik: '1671011205680001',
    birthPlace: 'Palembang',
    birthDate: '1968-05-12',
    religion: 'Islam',
    lastEducation: 'S2 Manajemen Pendidikan',
    major: 'Administrasi Pendidikan',
    employmentStatus: 'Guru Tetap (PNS/GTY)',
    rankGrade: 'Pembina Utama Muda (IV/c)',
    position: 'Kepala Sekolah',
    mainSubjectId: 'sub-03',
    phone: '081271889901',
    email: 'ahmad.fauzi@smpmerdeka1.sch.id',
    address: 'Jl. Kolonel Burlian KM 6.5 Palembang',
    startDate: '1994-03-01',
    isActive: true
  },
  {
    id: 't-02',
    nip: '197508202002122003',
    nuptk: '8456753655300021',
    fullName: 'Siti Rahmawati',
    title: 'S.Pd., M.Si.',
    gender: 'P',
    nik: '1671026008750002',
    birthPlace: 'Lahat',
    birthDate: '1975-08-20',
    religion: 'Islam',
    lastEducation: 'S2 Pendidikan Matematika',
    major: 'Matematika',
    employmentStatus: 'Guru Tetap (PNS/GTY)',
    rankGrade: 'Pembina (IV/a)',
    position: 'Wali Kelas',
    mainSubjectId: 'sub-04',
    phone: '081367223344',
    email: 'siti.rahma@smpmerdeka1.sch.id',
    address: 'Kompleks Sukarami Indah Blok B-12',
    startDate: '2002-12-01',
    isActive: true
  },
  {
    id: 't-03',
    nip: '198203152008011009',
    nuptk: '3441760662200013',
    fullName: 'Budi Santoso',
    title: 'S.Pd.',
    gender: 'L',
    nik: '1671031503820003',
    birthPlace: 'Baturaja',
    birthDate: '1982-03-15',
    religion: 'Islam',
    lastEducation: 'S1 Pendidikan IPA (Fisika)',
    major: 'Pendidikan Fisika',
    employmentStatus: 'Guru Tetap (PNS/GTY)',
    rankGrade: 'Penata Tk. I (III/d)',
    position: 'Wali Kelas',
    mainSubjectId: 'sub-05',
    phone: '081273994455',
    email: 'budi.santoso@smpmerdeka1.sch.id',
    address: 'Jl. R. Soekamto Lr. Beringin No. 15',
    startDate: '2008-01-01',
    isActive: true
  },
  {
    id: 't-04',
    nip: '198811102015032004',
    nuptk: '9242766667300042',
    fullName: 'Dewi Lestari',
    title: 'S.Pd., M.A.',
    gender: 'P',
    nik: '1671045011880004',
    birthPlace: 'Yogyakarta',
    birthDate: '1988-11-10',
    religion: 'Islam',
    lastEducation: 'S2 Pendidikan Bahasa Inggris',
    major: 'English Education',
    employmentStatus: 'PPPK',
    rankGrade: 'Ahli Pertama (IX)',
    position: 'Wali Kelas',
    mainSubjectId: 'sub-07',
    phone: '082188991122',
    email: 'dewi.lestari@smpmerdeka1.sch.id',
    address: 'Jl. Veteran No. 89 Palembang',
    startDate: '2015-03-01',
    isActive: true
  },
  {
    id: 't-05',
    nip: '199004182019021008',
    nuptk: '5147768670130083',
    fullName: 'Rian Pratama',
    title: 'S.Kom., M.Cs.',
    gender: 'L',
    nik: '1671051804900005',
    birthPlace: 'Palembang',
    birthDate: '1990-04-18',
    religion: 'Islam',
    lastEducation: 'S2 Ilmu Komputer',
    major: 'Informatika',
    employmentStatus: 'Guru Tetap (PNS/GTY)',
    rankGrade: 'Penata Muda Tk. I (III/b)',
    position: 'Guru Mata Pelajaran',
    mainSubjectId: 'sub-09',
    phone: '081373556677',
    email: 'rian.pratama@smpmerdeka1.sch.id',
    address: 'Jl. Basuki Rahmat No. 102',
    startDate: '2019-02-01',
    isActive: true
  },
  {
    id: 't-06',
    nip: '198506242010012015',
    nuptk: '7356763665300052',
    fullName: 'Nurul Hidayati',
    title: 'S.Pd.I.',
    gender: 'P',
    nik: '1671066406850006',
    birthPlace: 'Sekayu',
    birthDate: '1985-06-24',
    religion: 'Islam',
    lastEducation: 'S1 Pendidikan Agama Islam',
    major: 'PAI',
    employmentStatus: 'Guru Tetap (PNS/GTY)',
    rankGrade: 'Penata (III/c)',
    position: 'Guru Mata Pelajaran',
    mainSubjectId: 'sub-01',
    phone: '081278112233',
    email: 'nurul.hidayati@smpmerdeka1.sch.id',
    address: 'Jl. Demang Lebar Daun No. 20',
    startDate: '2010-01-01',
    isActive: true
  },
  {
    id: 't-07',
    nip: '198009122006041011',
    nuptk: '1241758660200023',
    fullName: 'Hendro Wijaya',
    title: 'S.Pd.',
    gender: 'L',
    nik: '1671071209800007',
    birthPlace: 'Muara Enim',
    birthDate: '1980-09-12',
    religion: 'Kristen',
    lastEducation: 'S1 Pendidikan Jasmani dan Kesehatan',
    major: 'PJOK',
    employmentStatus: 'Guru Tetap (PNS/GTY)',
    rankGrade: 'Penata Tk. I (III/d)',
    position: 'Guru Mata Pelajaran',
    mainSubjectId: 'sub-08',
    phone: '081368990011',
    email: 'hendro.wijaya@smpmerdeka1.sch.id',
    address: 'Jl. Mayor Ruslan No. 44',
    startDate: '2006-04-01',
    isActive: true
  },
  {
    id: 't-08',
    nip: '199201052020122019',
    nuptk: '6453770671230092',
    fullName: 'Indah Kusuma Wardani',
    title: 'S.Psi.',
    gender: 'P',
    nik: '1671084501920008',
    birthPlace: 'Bandung',
    birthDate: '1992-01-05',
    religion: 'Islam',
    lastEducation: 'S1 Psikologi / Bimbingan Konseling',
    major: 'Bimbingan dan Konseling',
    employmentStatus: 'PPPK',
    rankGrade: 'Ahli Pertama (IX)',
    position: 'Guru BK',
    phone: '082280998877',
    email: 'indah.kusuma@smpmerdeka1.sch.id',
    address: 'Jl. Sumpah Pemuda Blok C No. 5',
    startDate: '2020-12-01',
    isActive: true
  }
];

export const initialEmployees: Employee[] = [
  {
    id: 'emp-01',
    nipNik: '197802142007011005',
    fullName: 'Bambang Irawan, S.E.',
    gender: 'L',
    birthPlace: 'Palembang',
    birthDate: '1978-02-14',
    education: 'S1 Manajemen Keuangan',
    position: 'Kepala Tata Usaha',
    employmentStatus: 'Tetap',
    phone: '081273001122',
    email: 'bambang.tu@smpmerdeka1.sch.id',
    address: 'Jl. Inspektur Marzuki No. 33',
    isActive: true
  },
  {
    id: 'emp-02',
    nipNik: '199307182021021003',
    fullName: 'Rizky Maulana, S.Kom.',
    gender: 'L',
    birthPlace: 'Prabumulih',
    birthDate: '1993-07-18',
    education: 'S1 Sistem Informasi',
    position: 'Operator Sekolah',
    employmentStatus: 'Tetap',
    phone: '085267119988',
    email: 'operator@smpmerdeka1.sch.id',
    address: 'Jl. Sukabangun II No. 10',
    isActive: true
  },
  {
    id: 'emp-03',
    nipNik: '1671095509890001',
    fullName: 'Tri Wahyuni, A.Md.',
    gender: 'P',
    birthPlace: 'Palembang',
    birthDate: '1989-09-15',
    education: 'D3 Akuntansi',
    position: 'Bendahara',
    employmentStatus: 'Tetap',
    phone: '081373224466',
    email: 'bendahara@smpmerdeka1.sch.id',
    address: 'Jl. Mayor Zen Lr. Cempaka No. 8',
    isActive: true
  },
  {
    id: 'emp-04',
    nipNik: '1671104403910002',
    fullName: 'Anisa Fitri, S.I.Pust.',
    gender: 'P',
    birthPlace: 'Kayuagung',
    birthDate: '1991-03-04',
    education: 'S1 Ilmu Perpustakaan',
    position: 'Pustakawan',
    employmentStatus: 'Kontrak',
    phone: '082179883344',
    email: 'perpustakaan@smpmerdeka1.sch.id',
    address: 'Jl. Kapten A. Rivai Lr. Harapan',
    isActive: true
  },
  {
    id: 'emp-05',
    nipNik: '1671111210840003',
    fullName: 'Joko Susilo',
    gender: 'L',
    birthPlace: 'Klaten',
    birthDate: '1984-10-12',
    education: 'SMA/SMK',
    position: 'Satpam',
    employmentStatus: 'Kontrak',
    phone: '081958223311',
    email: 'security@smpmerdeka1.sch.id',
    address: 'Jl. Radial Lr. Melati No. 4',
    isActive: true
  }
];

export const initialClasses: ClassRoom[] = [
  {
    id: 'cls-7a',
    name: 'VII-A',
    gradeLevel: 'VII',
    phase: 'D',
    homeroomTeacherId: 't-02',
    roomNumber: 'R-101',
    capacity: 32,
    academicYearId: 'ay-2024-genap',
    semester: 'Genap',
    isActive: true
  },
  {
    id: 'cls-7b',
    name: 'VII-B',
    gradeLevel: 'VII',
    phase: 'D',
    homeroomTeacherId: 't-04',
    roomNumber: 'R-102',
    capacity: 32,
    academicYearId: 'ay-2024-genap',
    semester: 'Genap',
    isActive: true
  },
  {
    id: 'cls-8a',
    name: 'VIII-A',
    gradeLevel: 'VIII',
    phase: 'D',
    homeroomTeacherId: 't-03',
    roomNumber: 'R-201',
    capacity: 32,
    academicYearId: 'ay-2024-genap',
    semester: 'Genap',
    isActive: true
  },
  {
    id: 'cls-8b',
    name: 'VIII-B',
    gradeLevel: 'VIII',
    phase: 'D',
    homeroomTeacherId: 't-06',
    roomNumber: 'R-202',
    capacity: 32,
    academicYearId: 'ay-2024-genap',
    semester: 'Genap',
    isActive: true
  },
  {
    id: 'cls-9a',
    name: 'IX-A',
    gradeLevel: 'IX',
    phase: 'D',
    homeroomTeacherId: 't-07',
    roomNumber: 'R-301',
    capacity: 30,
    academicYearId: 'ay-2024-genap',
    semester: 'Genap',
    isActive: true
  },
  {
    id: 'cls-9b',
    name: 'IX-B',
    gradeLevel: 'IX',
    phase: 'D',
    homeroomTeacherId: 't-05',
    roomNumber: 'R-302',
    capacity: 30,
    academicYearId: 'ay-2024-genap',
    semester: 'Genap',
    isActive: true
  }
];

export const initialSubjects: Subject[] = [
  {
    id: 'sub-01',
    code: 'PAI',
    name: 'Pendidikan Agama Islam dan Budi Pekerti',
    group: 'Kelompok A (Umum)',
    gradeLevel: 'Semua Tingkat',
    phase: 'D',
    weeklyHours: 3,
    defaultTeacherId: 't-06',
    isActive: true
  },
  {
    id: 'sub-02',
    code: 'PPKN',
    name: 'Pendidikan Pancasila',
    group: 'Kelompok A (Umum)',
    gradeLevel: 'Semua Tingkat',
    phase: 'D',
    weeklyHours: 2,
    defaultTeacherId: 't-01',
    isActive: true
  },
  {
    id: 'sub-03',
    code: 'BINDO',
    name: 'Bahasa Indonesia',
    group: 'Kelompok A (Umum)',
    gradeLevel: 'Semua Tingkat',
    phase: 'D',
    weeklyHours: 6,
    defaultTeacherId: 't-01',
    isActive: true
  },
  {
    id: 'sub-04',
    code: 'MTK',
    name: 'Matematika',
    group: 'Kelompok A (Umum)',
    gradeLevel: 'Semua Tingkat',
    phase: 'D',
    weeklyHours: 5,
    defaultTeacherId: 't-02',
    isActive: true
  },
  {
    id: 'sub-05',
    code: 'IPA',
    name: 'Ilmu Pengetahuan Alam (IPA)',
    group: 'Kelompok A (Umum)',
    gradeLevel: 'Semua Tingkat',
    phase: 'D',
    weeklyHours: 5,
    defaultTeacherId: 't-03',
    isActive: true
  },
  {
    id: 'sub-06',
    code: 'IPS',
    name: 'Ilmu Pengetahuan Sosial (IPS)',
    group: 'Kelompok A (Umum)',
    gradeLevel: 'Semua Tingkat',
    phase: 'D',
    weeklyHours: 4,
    defaultTeacherId: 't-03',
    isActive: true
  },
  {
    id: 'sub-07',
    code: 'BING',
    name: 'Bahasa Inggris',
    group: 'Kelompok A (Umum)',
    gradeLevel: 'Semua Tingkat',
    phase: 'D',
    weeklyHours: 4,
    defaultTeacherId: 't-04',
    isActive: true
  },
  {
    id: 'sub-08',
    code: 'PJOK',
    name: 'Pendidikan Jasmani, Olahraga, dan Kesehatan',
    group: 'Kelompok B (Umum)',
    gradeLevel: 'Semua Tingkat',
    phase: 'D',
    weeklyHours: 3,
    defaultTeacherId: 't-07',
    isActive: true
  },
  {
    id: 'sub-09',
    code: 'INF',
    name: 'Informatika',
    group: 'Kelompok B (Umum)',
    gradeLevel: 'Semua Tingkat',
    phase: 'D',
    weeklyHours: 2,
    defaultTeacherId: 't-05',
    isActive: true
  },
  {
    id: 'sub-10',
    code: 'SNB',
    name: 'Seni dan Budaya (Seni Rupa/Musik)',
    group: 'Kelompok B (Umum)',
    gradeLevel: 'Semua Tingkat',
    phase: 'D',
    weeklyHours: 2,
    defaultTeacherId: 't-04',
    isActive: true
  },
  {
    id: 'sub-11',
    code: 'MULOK',
    name: 'Bahasa & Budaya Daerah',
    group: 'Muatan Lokal',
    gradeLevel: 'Semua Tingkat',
    phase: 'D',
    weeklyHours: 2,
    defaultTeacherId: 't-06',
    isActive: true
  }
];

export const initialLearningObjectives: LearningObjective[] = [
  {
    id: 'tp-mtk-01',
    code: 'TP-MTK-7.1',
    subjectId: 'sub-04',
    gradeLevel: 'VII',
    semester: 'Genap',
    description: 'Memahami konsep perbandingan senilai dan berbalik nilai serta menyelesaikan masalah kontekstual',
    topicScope: 'Rasio dan Proporsi',
    minimumScore: 75
  },
  {
    id: 'tp-mtk-02',
    code: 'TP-MTK-7.2',
    subjectId: 'sub-04',
    gradeLevel: 'VII',
    semester: 'Genap',
    description: 'Menyelesaikan persamaan dan pertidaksamaan linear satu variabel dalam kehidupan sehari-hari',
    topicScope: 'Aljabar Linear',
    minimumScore: 75
  },
  {
    id: 'tp-ipa-01',
    code: 'TP-IPA-7.1',
    subjectId: 'sub-05',
    gradeLevel: 'VII',
    semester: 'Genap',
    description: 'Menganalisis interaksi antarkomponen ekosistem dan dampak perubahan lingkungan hidup',
    topicScope: 'Ekologi dan Keanekaragaman Hayati',
    minimumScore: 75
  },
  {
    id: 'tp-ipa-02',
    code: 'TP-IPA-7.2',
    subjectId: 'sub-05',
    gradeLevel: 'VII',
    semester: 'Genap',
    description: 'Mengidentifikasi lapisan bumi, proses tektonik, dan mitigasi bencana gempa/gunung api',
    topicScope: 'Bumi dan Tata Surya',
    minimumScore: 75
  },
  {
    id: 'tp-bindo-01',
    code: 'TP-BINDO-7.1',
    subjectId: 'sub-03',
    gradeLevel: 'VII',
    semester: 'Genap',
    description: 'Mengidentifikasi ide pokok dan menyusun teks tanggapan kritis secara santun dan terstruktur',
    topicScope: 'Teks Tanggapan Kritis',
    minimumScore: 78
  },
  {
    id: 'tp-bing-01',
    code: 'TP-BING-7.1',
    subjectId: 'sub-07',
    gradeLevel: 'VII',
    semester: 'Genap',
    description: 'Demonstrating spoken and written descriptive texts about people, animals, and historical places',
    topicScope: 'Descriptive Texts',
    minimumScore: 75
  },
  {
    id: 'tp-inf-01',
    code: 'TP-INF-7.1',
    subjectId: 'sub-09',
    gradeLevel: 'VII',
    semester: 'Genap',
    description: 'Menerapkan berpikir komputasional dalam menyelesaikan masalah logika dan algoritma dasar',
    topicScope: 'Algoritma dan Pemrograman Visual',
    minimumScore: 75
  }
];

export const initialStudents: Student[] = [
  {
    id: 'std-01',
    nis: '240701',
    nisn: '0098765431',
    fullName: 'Ahmad Faiz Al-Ghifari',
    nickname: 'Faiz',
    gender: 'L',
    nik: '1671011504100001',
    birthPlace: 'Palembang',
    birthDate: '2011-04-15',
    religion: 'Islam',
    address: 'Jl. Kol. H. Burlian Lr. Haji Cik No. 24',
    rtRw: '004/002',
    village: 'Sukarami',
    district: 'Sukarami',
    regency: 'Kota Palembang',
    province: 'Sumatera Selatan',
    postalCode: '30154',
    familyCardNo: '1671012304090001',
    birthOrder: 1,
    siblingsCount: 2,
    familyStatus: 'Anak Kandung',
    phone: '081277665501',
    email: 'faiz.ghifari@siswa.smpmerdeka1.sch.id',
    classId: 'cls-7a',
    enrollmentYear: '2024',
    previousSchool: 'SD Negeri 109 Palembang',
    status: 'Aktif',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    kipKksNumber: 'KIP-2024-9981'
  },
  {
    id: 'std-02',
    nis: '240702',
    nisn: '0098765432',
    fullName: 'Anindya Putri Maharani',
    nickname: 'Anin',
    gender: 'P',
    nik: '1671025206100002',
    birthPlace: 'Palembang',
    birthDate: '2011-06-12',
    religion: 'Islam',
    address: 'Kompleks Pakjo Indah Blok C-4',
    rtRw: '002/001',
    village: 'Siring Agung',
    district: 'Ilir Barat I',
    regency: 'Kota Palembang',
    province: 'Sumatera Selatan',
    postalCode: '30138',
    familyCardNo: '1671021405080002',
    birthOrder: 2,
    siblingsCount: 3,
    familyStatus: 'Anak Kandung',
    phone: '081388997702',
    email: 'anindya.putri@siswa.smpmerdeka1.sch.id',
    classId: 'cls-7a',
    enrollmentYear: '2024',
    previousSchool: 'SDIT Al-Furqon Palembang',
    status: 'Aktif',
    photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'std-03',
    nis: '240703',
    nisn: '0098765433',
    fullName: 'Bagas Aditya Pratama',
    nickname: 'Bagas',
    gender: 'L',
    nik: '1671032009100003',
    birthPlace: 'Sekayu',
    birthDate: '2011-09-20',
    religion: 'Islam',
    address: 'Jl. Demang Lebar Daun No. 88',
    rtRw: '005/003',
    village: 'Demang Lebar Daun',
    district: 'Ilir Barat I',
    regency: 'Kota Palembang',
    province: 'Sumatera Selatan',
    postalCode: '30137',
    familyCardNo: '1671031108070003',
    birthOrder: 1,
    siblingsCount: 1,
    familyStatus: 'Anak Kandung',
    phone: '082177554403',
    email: 'bagas.aditya@siswa.smpmerdeka1.sch.id',
    classId: 'cls-7a',
    enrollmentYear: '2024',
    previousSchool: 'SD Kartika II-1 Palembang',
    status: 'Aktif',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'std-04',
    nis: '240704',
    nisn: '0098765434',
    fullName: 'Cantika Aulia Azzahra',
    nickname: 'Cantika',
    gender: 'P',
    nik: '1671044411100004',
    birthPlace: 'Palembang',
    birthDate: '2011-11-04',
    religion: 'Islam',
    address: 'Jl. Jend. Sudirman KM 3.5 No. 12',
    rtRw: '001/001',
    village: '20 Ilir D. IV',
    district: 'Ilir Timur I',
    regency: 'Kota Palembang',
    province: 'Sumatera Selatan',
    postalCode: '30126',
    familyCardNo: '1671042007060004',
    birthOrder: 3,
    siblingsCount: 3,
    familyStatus: 'Anak Kandung',
    phone: '085266881104',
    email: 'cantika.aulia@siswa.smpmerdeka1.sch.id',
    classId: 'cls-7b',
    enrollmentYear: '2024',
    previousSchool: 'SD Xaverius 1 Palembang',
    status: 'Aktif',
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'std-05',
    nis: '240705',
    nisn: '0098765435',
    fullName: 'Davin Revaldo',
    nickname: 'Davin',
    gender: 'L',
    nik: '1671050802100005',
    birthPlace: 'Muara Enim',
    birthDate: '2011-02-08',
    religion: 'Kristen',
    address: 'Jl. Mayor Ruslan No. 105',
    rtRw: '003/002',
    village: '9 Ilir',
    district: 'Ilir Timur II',
    regency: 'Kota Palembang',
    province: 'Sumatera Selatan',
    postalCode: '30113',
    familyCardNo: '1671051501050005',
    birthOrder: 2,
    siblingsCount: 2,
    familyStatus: 'Anak Kandung',
    phone: '081273449905',
    email: 'davin.revaldo@siswa.smpmerdeka1.sch.id',
    classId: 'cls-7b',
    enrollmentYear: '2024',
    previousSchool: 'SD Xaverius 2 Palembang',
    status: 'Aktif',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'std-06',
    nis: '230801',
    nisn: '0087654321',
    fullName: 'Fikri Haikal Ramadhan',
    nickname: 'Fikri',
    gender: 'L',
    nik: '1671061908090006',
    birthPlace: 'Palembang',
    birthDate: '2010-08-19',
    religion: 'Islam',
    address: 'Jl. Basuki Rahmat Lr. Dahlia No. 4',
    rtRw: '002/003',
    village: 'Ario Kemuning',
    district: 'Kemuning',
    regency: 'Kota Palembang',
    province: 'Sumatera Selatan',
    postalCode: '30128',
    familyCardNo: '1671060906040006',
    birthOrder: 1,
    siblingsCount: 2,
    familyStatus: 'Anak Kandung',
    phone: '081373112206',
    email: 'fikri.haikal@siswa.smpmerdeka1.sch.id',
    classId: 'cls-8a',
    enrollmentYear: '2023',
    previousSchool: 'SD Negeri 1 Palembang',
    status: 'Aktif',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'std-07',
    nis: '230802',
    nisn: '0087654322',
    fullName: 'Gita Permata Sari',
    nickname: 'Gita',
    gender: 'P',
    nik: '1671076503100007',
    birthPlace: 'Baturaja',
    birthDate: '2010-03-25',
    religion: 'Islam',
    address: 'Kompleks Poligon Blok E-18',
    rtRw: '004/002',
    village: 'Karang Jaya',
    district: 'Gandus',
    regency: 'Kota Palembang',
    province: 'Sumatera Selatan',
    postalCode: '30149',
    familyCardNo: '1671071201030007',
    birthOrder: 2,
    siblingsCount: 2,
    familyStatus: 'Anak Kandung',
    phone: '082188445507',
    email: 'gita.permata@siswa.smpmerdeka1.sch.id',
    classId: 'cls-8a',
    enrollmentYear: '2023',
    previousSchool: 'SD Negeri 15 Palembang',
    status: 'Aktif',
    photoUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'std-08',
    nis: '220901',
    nisn: '0076543210',
    fullName: 'M. Rizky Pratama',
    nickname: 'Rizky',
    gender: 'L',
    nik: '1671081010090008',
    birthPlace: 'Palembang',
    birthDate: '2009-10-10',
    religion: 'Islam',
    address: 'Jl. R. Soekamto No. 45',
    rtRw: '003/001',
    village: '8 Ilir',
    district: 'Ilir Timur III',
    regency: 'Kota Palembang',
    province: 'Sumatera Selatan',
    postalCode: '30114',
    familyCardNo: '1671080509020008',
    birthOrder: 1,
    siblingsCount: 3,
    familyStatus: 'Anak Kandung',
    phone: '081271663308',
    email: 'rizky.pratama@siswa.smpmerdeka1.sch.id',
    classId: 'cls-9a',
    enrollmentYear: '2022',
    previousSchool: 'SD Muhammadiyah 1 Palembang',
    status: 'Aktif',
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'std-09',
    nis: '220902',
    nisn: '0076543211',
    fullName: 'Nayla Salsabila',
    nickname: 'Nayla',
    gender: 'P',
    nik: '1671095212090009',
    birthPlace: 'Lahat',
    birthDate: '2009-12-12',
    religion: 'Islam',
    address: 'Jl. Letnan Murod No. 17',
    rtRw: '001/004',
    village: '20 Ilir D. II',
    district: 'Kemuning',
    regency: 'Kota Palembang',
    province: 'Sumatera Selatan',
    postalCode: '30127',
    familyCardNo: '1671091811010009',
    birthOrder: 2,
    siblingsCount: 2,
    familyStatus: 'Anak Kandung',
    phone: '081373889909',
    email: 'nayla.salsabila@siswa.smpmerdeka1.sch.id',
    classId: 'cls-9a',
    enrollmentYear: '2022',
    previousSchool: 'SD Negeri 10 Palembang',
    status: 'Aktif',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80'
  }
];

export const initialParents: ParentGuardian[] = [
  {
    id: 'prt-01',
    studentId: 'std-01',
    fatherName: 'H. Rusli Al-Ghifari, S.T.',
    fatherNik: '1671011005750001',
    fatherEducation: 'S1 Teknik Sipil',
    fatherJob: 'Wiraswasta / Kontraktor',
    fatherIncome: 'Rp 10.000.000 - Rp 20.000.000',
    fatherPhone: '081271112233',
    motherName: 'Hj. Mardiana, S.Pd.',
    motherNik: '1671015008770002',
    motherEducation: 'S1 Pendidikan',
    motherJob: 'PNS Guru',
    motherIncome: 'Rp 5.000.000 - Rp 10.000.000',
    motherPhone: '081373334455'
  },
  {
    id: 'prt-02',
    studentId: 'std-02',
    fatherName: 'dr. Hendra Setiawan, Sp.A.',
    fatherNik: '1671021403730003',
    fatherEducation: 'Spesialis Dokter Anak',
    fatherJob: 'Dokter Spesialis',
    fatherIncome: '> Rp 20.000.000',
    fatherPhone: '081278990011',
    motherName: 'drg. Ratna Juwita',
    motherNik: '1671025507760004',
    motherEducation: 'Profesi Dokter Gigi',
    motherJob: 'Dokter Gigi',
    motherIncome: 'Rp 10.000.000 - Rp 20.000.000',
    motherPhone: '081367001122'
  },
  {
    id: 'prt-03',
    studentId: 'std-03',
    fatherName: 'Supriyadi, S.E.',
    fatherNik: '1671031908740005',
    fatherEducation: 'S1 Ekonomi',
    fatherJob: 'Karyawan Swasta (BUMN)',
    fatherIncome: 'Rp 10.000.000 - Rp 15.000.000',
    fatherPhone: '081273556677',
    motherName: 'Sri Mulyani',
    motherNik: '1671036010770006',
    motherEducation: 'SMA',
    motherJob: 'Ibu Rumah Tangga',
    motherIncome: '< Rp 1.000.000',
    motherPhone: '081377889900'
  }
];

export const initialSchedules: Schedule[] = [
  {
    id: 'sch-01',
    day: 'Senin',
    startTime: '07:30',
    endTime: '09:00',
    subjectId: 'sub-03', // Bahasa Indonesia
    teacherId: 't-01',
    classId: 'cls-7a',
    room: 'R-101',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap'
  },
  {
    id: 'sch-02',
    day: 'Senin',
    startTime: '09:15',
    endTime: '11:15',
    subjectId: 'sub-04', // Matematika
    teacherId: 't-02',
    classId: 'cls-7a',
    room: 'R-101',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap'
  },
  {
    id: 'sch-03',
    day: 'Selasa',
    startTime: '07:30',
    endTime: '09:30',
    subjectId: 'sub-05', // IPA
    teacherId: 't-03',
    classId: 'cls-7a',
    room: 'R-101',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap'
  },
  {
    id: 'sch-04',
    day: 'Selasa',
    startTime: '09:45',
    endTime: '11:45',
    subjectId: 'sub-07', // Bahasa Inggris
    teacherId: 't-04',
    classId: 'cls-7a',
    room: 'R-101',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap'
  },
  {
    id: 'sch-05',
    day: 'Rabu',
    startTime: '07:30',
    endTime: '09:30',
    subjectId: 'sub-09', // Informatika
    teacherId: 't-05',
    classId: 'cls-7a',
    room: 'Lab Komputer',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap'
  },
  {
    id: 'sch-06',
    day: 'Kamis',
    startTime: '07:30',
    endTime: '09:30',
    subjectId: 'sub-08', // PJOK
    teacherId: 't-07',
    classId: 'cls-7a',
    room: 'Lapangan Utama',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap'
  },
  {
    id: 'sch-07',
    day: 'Jumat',
    startTime: '07:30',
    endTime: '09:00',
    subjectId: 'sub-01', // Agama
    teacherId: 't-06',
    classId: 'cls-7a',
    room: 'R-101',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap'
  }
];

export const initialStudentAttendances: StudentAttendance[] = [
  { id: 'att-s-01', studentId: 'std-01', classId: 'cls-7a', date: '2025-02-17', status: 'Hadir' },
  { id: 'att-s-02', studentId: 'std-02', classId: 'cls-7a', date: '2025-02-17', status: 'Hadir' },
  { id: 'att-s-03', studentId: 'std-03', classId: 'cls-7a', date: '2025-02-17', status: 'Sakit', notes: 'Demam dan flu' },
  { id: 'att-s-04', studentId: 'std-04', classId: 'cls-7b', date: '2025-02-17', status: 'Hadir' },
  { id: 'att-s-05', studentId: 'std-05', classId: 'cls-7b', date: '2025-02-17', status: 'Izin', notes: 'Acara keluarga' },
  { id: 'att-s-06', studentId: 'std-06', classId: 'cls-8a', date: '2025-02-17', status: 'Hadir' },
  { id: 'att-s-07', studentId: 'std-07', classId: 'cls-8a', date: '2025-02-17', status: 'Hadir' },
  { id: 'att-s-08', studentId: 'std-08', classId: 'cls-9a', date: '2025-02-17', status: 'Hadir' },
  { id: 'att-s-09', studentId: 'std-09', classId: 'cls-9a', date: '2025-02-17', status: 'Hadir' }
];

export const initialTeacherAttendances: TeacherAttendance[] = [
  { id: 'att-t-01', staffId: 't-01', staffType: 'Guru', date: '2025-02-17', checkInTime: '06:45', checkOutTime: '15:30', status: 'Hadir' },
  { id: 'att-t-02', staffId: 't-02', staffType: 'Guru', date: '2025-02-17', checkInTime: '06:50', checkOutTime: '15:15', status: 'Hadir' },
  { id: 'att-t-03', staffId: 't-03', staffType: 'Guru', date: '2025-02-17', checkInTime: '07:05', checkOutTime: '15:00', status: 'Hadir' },
  { id: 'att-t-04', staffId: 't-04', staffType: 'Guru', date: '2025-02-17', checkInTime: '07:10', checkOutTime: '15:00', status: 'Hadir' },
  { id: 'att-t-05', staffId: 't-05', staffType: 'Guru', date: '2025-02-17', checkInTime: '06:55', checkOutTime: '16:00', status: 'Hadir' },
  { id: 'att-t-06', staffId: 't-06', staffType: 'Guru', date: '2025-02-17', checkInTime: '07:00', checkOutTime: '15:10', status: 'Hadir' },
  { id: 'att-t-07', staffId: 't-07', staffType: 'Guru', date: '2025-02-17', checkInTime: '06:40', checkOutTime: '15:30', status: 'Hadir' },
  { id: 'att-t-08', staffId: 't-08', staffType: 'Guru', date: '2025-02-17', checkInTime: '07:00', checkOutTime: '15:15', status: 'Hadir' },
  { id: 'att-emp-01', staffId: 'emp-01', staffType: 'Karyawan', date: '2025-02-17', checkInTime: '06:30', checkOutTime: '16:00', status: 'Hadir' },
  { id: 'att-emp-02', staffId: 'emp-02', staffType: 'Karyawan', date: '2025-02-17', checkInTime: '06:45', checkOutTime: '16:00', status: 'Hadir' }
];

export const initialGrades: StudentGrade[] = [
  {
    id: 'grd-01',
    studentId: 'std-01',
    subjectId: 'sub-04', // Matematika
    learningObjectiveId: 'tp-mtk-01',
    assessmentType: 'Formatif',
    assessmentName: 'Kuis Rasio & Proporsi',
    score: 88,
    feedback: 'Sangat memahami konsep rasio senilai dan mampu menyelesaikan soal kontekstual secara cepat',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap',
    date: '2025-01-20'
  },
  {
    id: 'grd-02',
    studentId: 'std-01',
    subjectId: 'sub-04',
    learningObjectiveId: 'tp-mtk-02',
    assessmentType: 'Sumatif_Lingkup_Materi',
    assessmentName: 'Sumatif 1 Aljabar',
    score: 92,
    feedback: 'Sangat terampil dalam menyusun dan menyelesaikan persamaan aljabar linear',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap',
    date: '2025-02-10'
  },
  {
    id: 'grd-03',
    studentId: 'std-02',
    subjectId: 'sub-04',
    learningObjectiveId: 'tp-mtk-01',
    assessmentType: 'Formatif',
    assessmentName: 'Kuis Rasio & Proporsi',
    score: 95,
    feedback: 'Penguasaan materi sangat baik dan rapi dalam langkah pengerjaan matematika',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap',
    date: '2025-01-20'
  },
  {
    id: 'grd-04',
    studentId: 'std-02',
    subjectId: 'sub-05', // IPA
    learningObjectiveId: 'tp-ipa-01',
    assessmentType: 'Sumatif_Lingkup_Materi',
    assessmentName: 'Sumatif 1 Ekologi & Lingkungan',
    score: 90,
    feedback: 'Memiliki daya analisis lingkungan hidup yang tajam serta aktif dalam diskusi kelompok',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap',
    date: '2025-02-12'
  },
  {
    id: 'grd-05',
    studentId: 'std-03',
    subjectId: 'sub-04',
    learningObjectiveId: 'tp-mtk-01',
    assessmentType: 'Formatif',
    assessmentName: 'Kuis Rasio & Proporsi',
    score: 78,
    feedback: 'Cukup memahami perbandingan, perlu ketelitian dalam menghitung perbandingan berbalik nilai',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap',
    date: '2025-01-20'
  },
  {
    id: 'grd-06',
    studentId: 'std-01',
    subjectId: 'sub-07', // Bahasa Inggris
    learningObjectiveId: 'tp-bing-01',
    assessmentType: 'Sumatif_Lingkup_Materi',
    assessmentName: 'Sumatif Speaking & Descriptive Text',
    score: 86,
    feedback: 'Good vocabulary mastery and confident speaking performance in descriptive presentation',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap',
    date: '2025-02-05'
  },
  {
    id: 'grd-07',
    studentId: 'std-01',
    subjectId: 'sub-09', // Informatika
    learningObjectiveId: 'tp-inf-01',
    assessmentType: 'Proyek',
    assessmentName: 'Proyek Logika Scratch Game',
    score: 94,
    feedback: 'Kreativitas logika algoritma dan computational thinking sangat mengesankan',
    academicYearId: 'ay-2024-genap',
    semester: 'Genap',
    date: '2025-02-14'
  }
];

export const initialExtracurriculars: Extracurricular[] = [
  {
    id: 'extra-01',
    name: 'Pramuka (Gudep 07.123/07.124)',
    instructorId: 't-07',
    schedule: 'Jumat, 15:30 - 17:00',
    location: 'Lapangan Utama & Aula',
    description: 'Pendidikan karakter kepanduan, kepemimpinan, dan kemandirian siswa SMP.',
    isActive: true
  },
  {
    id: 'extra-02',
    name: 'PMR (Palang Merah Remaja)',
    instructorId: 't-03',
    schedule: 'Sabtu, 08:00 - 10:00',
    location: 'Ruang UKS & Lapangan',
    description: 'Pelatihan pertolongan pertama, kesehatan remaja, dan kepedulian sosial kemanusiaan.',
    isActive: true
  },
  {
    id: 'extra-03',
    name: 'Robotik & Coding Club',
    instructorId: 't-05',
    schedule: 'Sabtu, 10:00 - 12:00',
    location: 'Laboratorium Komputer & STEM',
    description: 'Pengembangan teknologi IoT, robotik pemula, dan pemrograman web/aplikasi.',
    isActive: true
  },
  {
    id: 'extra-04',
    name: 'Paskibra Sekolah',
    instructorId: 't-07',
    schedule: 'Selasa & Kamis, 16:00 - 17:30',
    location: 'Lapangan Upacara',
    description: 'Kedisiplinan baris-berbaris dan penanaman rasa nasionalisme.',
    isActive: true
  },
  {
    id: 'extra-05',
    name: 'Seni Paduan Suara & Musik Tradisional',
    instructorId: 't-04',
    schedule: 'Rabu, 15:30 - 17:00',
    location: 'Ruang Seni & Musik',
    description: 'Pelatihan vokal, ensambel musik nusantara, dan apresiasi budaya.',
    isActive: true
  },
  {
    id: 'extra-06',
    name: 'Futsal & Basket Club',
    instructorId: 't-07',
    schedule: 'Senin & Rabu, 16:00 - 17:30',
    location: 'Lapangan Olahraga',
    description: 'Pembinaan bakat olahraga beregu futsal dan bola basket berprestasi.',
    isActive: true
  }
];

export const initialExtracurricularMembers: ExtracurricularMember[] = [
  {
    id: 'em-01',
    extracurricularId: 'extra-03', // Robotik
    studentId: 'std-01',
    grade: 'Sangat Baik',
    description: 'Aktif merancang prototipe smart sensor dan memenangkan lomba IT sekolah.'
  },
  {
    id: 'em-02',
    extracurricularId: 'extra-01', // Pramuka
    studentId: 'std-01',
    grade: 'Sangat Baik',
    description: 'Menunjukkan jiwa kepemimpinan sebagai pemimpin regu rajawali.'
  },
  {
    id: 'em-03',
    extracurricularId: 'extra-02', // PMR
    studentId: 'std-02',
    grade: 'Sangat Baik',
    description: 'Terampil dalam teknik pertolongan pertama dan tanggap saat simulasi bencana.'
  },
  {
    id: 'em-04',
    extracurricularId: 'extra-05', // Musik
    studentId: 'std-02',
    grade: 'Sangat Baik',
    description: 'Vokalis utama tim paduan suara sekolah dalam upacara kenegaraan.'
  },
  {
    id: 'em-05',
    extracurricularId: 'extra-06', // Futsal
    studentId: 'std-03',
    grade: 'Baik',
    description: 'Disiplin hadir latihan fisik dan memiliki teknik passing yang solid.'
  }
];

export const initialAchievements: StudentAchievement[] = [
  {
    id: 'ach-01',
    studentId: 'std-01',
    title: 'Juara 1 Olimpiade Sains Nasional (OSN) Matematika Jenjang SMP',
    type: 'Akademik',
    level: 'Kabupaten/Kota',
    organizer: 'Dinas Pendidikan Kota Palembang & Balai Pengembangan Talenta Indonesia',
    date: '2024-10-15',
    rank: 'Juara 1 (Medali Emas)',
    description: 'Meraih skor tertinggi dalam babak penyisihan dan final OSN Matematika SMP tingkat Kota Palembang.'
  },
  {
    id: 'ach-02',
    studentId: 'std-02',
    title: 'Juara 2 Festival & Lomba Seni Siswa Nasional (FLS2N) Solo Vokal',
    type: 'Seni',
    level: 'Provinsi',
    organizer: 'Dinas Pendidikan Provinsi Sumatera Selatan',
    date: '2024-11-20',
    rank: 'Juara 2 (Medali Perak)',
    description: 'Membawakan lagu daerah Gending Sriwijaya dan lagu pop Indonesia dengan harmonisasi nada sempurna.'
  },
  {
    id: 'ach-03',
    studentId: 'std-06',
    title: 'Juara 1 Lomba Cerdas Cermat Empat Pilar Kebangsaan',
    type: 'Akademik',
    level: 'Provinsi',
    organizer: 'MPR RI & MGMP PPKn Sumsel',
    date: '2024-09-28',
    rank: 'Juara 1',
    description: 'Memimpin regu cerdas cermat SMP Merdeka 1 meraih poin tertinggi se-Sumatera Selatan.'
  }
];

export const initialViolations: StudentViolation[] = [
  {
    id: 'vlt-01',
    studentId: 'std-03',
    date: '2025-01-22',
    violationType: 'Keterlambatan Masuk Sekolah (Lebih dari 15 Menit)',
    points: 5,
    chronology: 'Siswa tiba di gerbang sekolah pukul 07.25 WIB karena ban motor orang tua bocor di perjalanan.',
    actionTaken: 'Diberikan teguran lisan, pencatatan di buku piket, dan pembinaan kedisiplinan waktu oleh guru piket.',
    handlingTeacherId: 't-08',
    notes: 'Siswa kooperatif dan berjanji akan berangkat lebih pagi.',
    status: 'Selesai'
  }
];

export const initialAlumni: Alumni[] = [
  {
    id: 'alm-01',
    studentId: 'std-legacy-01',
    fullName: 'Muhammad Farhan Azhar',
    nisn: '0065432109',
    graduationYear: '2024',
    nextSchool: 'SMA Negeri 1 Palembang',
    major: 'MIPA Unggulan',
    address: 'Jl. Jend. Sudirman KM 4.5',
    phone: '081273998811',
    email: 'farhan.azhar@alumni.smpmerdeka1.sch.id',
    currentOccupation: 'Siswa SMA Kelas X',
    status: 'Melanjutkan Studi'
  },
  {
    id: 'alm-02',
    studentId: 'std-legacy-02',
    fullName: 'Zahra Anatasya',
    nisn: '0065432110',
    graduationYear: '2024',
    nextSchool: 'SMK Negeri 2 Palembang',
    major: 'Rekayasa Perangkat Lunak (RPL)',
    address: 'Jl. R.A. Kartini No. 12',
    phone: '081373554422',
    email: 'zahra.anatasya@alumni.smpmerdeka1.sch.id',
    currentOccupation: 'Siswa SMK Kelas X',
    status: 'Melanjutkan Studi'
  }
];

export const initialCalendar: AcademicCalendarItem[] = [
  {
    id: 'cal-01',
    title: 'Awal Masuk Semester Genap TP 2024/2025',
    startDate: '2025-01-06',
    endDate: '2025-01-06',
    category: 'Awal Semester',
    description: 'Hari pertama pembelajaran tatap muka efektif semester genap.',
    color: '#2563eb'
  },
  {
    id: 'cal-02',
    title: 'Pekan Projek Penguatan Profil Pelajar Pancasila (P5) - Tema Kearifan Lokal',
    startDate: '2025-02-24',
    endDate: '2025-02-28',
    category: 'P5/Projek',
    description: 'Pelaksanaan gelar karya budaya dan kuliner tradisional Sumsel Fase D.',
    color: '#059669'
  },
  {
    id: 'cal-03',
    title: 'Asesmen Sumatif Tengah Semester (STS)',
    startDate: '2025-03-10',
    endDate: '2025-03-15',
    category: 'Asesmen/Ujian',
    description: 'Penilaian sumatif tengah semester untuk seluruh kelas VII, VIII, IX.',
    color: '#d97706'
  },
  {
    id: 'cal-04',
    title: 'Libur Awal Ramadan 1446 H',
    startDate: '2025-03-01',
    endDate: '2025-03-03',
    category: 'Libur Nasional',
    description: 'Libur menyambut bulan suci Ramadan.',
    color: '#dc2626'
  },
  {
    id: 'cal-05',
    title: 'Asesmen Akhir Jenjang (Kelulusan) Kelas IX',
    startDate: '2025-05-12',
    endDate: '2025-05-17',
    category: 'Asesmen/Ujian',
    description: 'Ujian asesmen sumatif akhir jenjang bagi calon lulusan SMP kelas IX.',
    color: '#7c3aed'
  },
  {
    id: 'cal-06',
    title: 'Pembagian Buku Rapor Semester Genap & Kelulusan',
    startDate: '2025-06-20',
    endDate: '2025-06-20',
    category: 'Kegiatan Sekolah',
    description: 'Penyerahan Rapor Kurikulum Merdeka kepada orang tua/wali siswa.',
    color: '#0284c7'
  }
];

export const initialAnnouncements: Announcement[] = [
  {
    id: 'anc-01',
    title: 'Jadwal Asesmen Sumatif Lingkup Materi Kurikulum Merdeka Semester Genap',
    content: 'Diberitahukan kepada seluruh Bapak/Ibu Guru dan Wali Kelas bahwa penginputan nilai Asesmen Sumatif Lingkup Materi 1 pada sistem SIAKAD dapat dilakukan paling lambat 28 Februari 2025.',
    date: '2025-02-15',
    targetRole: 'Guru',
    attachmentName: 'Surat_Edaran_Asesmen_2025.pdf',
    isPublished: true
  },
  {
    id: 'anc-02',
    title: 'Pekan Gelar Karya P5: Menggali Warisan Leluhur Bumi Sriwijaya',
    content: 'Seluruh peserta didik kelas VII dan VIII diharapkan mempersiapkan produk karya inovasi P5 yang akan dipamerkan pada Gelar Karya Akbar akhir bulan ini.',
    date: '2025-02-12',
    targetRole: 'Semua',
    attachmentName: 'Panduan_P5_Kearifan_Lokal.pdf',
    isPublished: true
  },
  {
    id: 'anc-03',
    title: 'Verifikasi Data Calon Peserta Asesmen Nasional Berbasis Komputer (ANBK)',
    content: 'Mohon wali kelas VIII melakukan sinkronisasi data peserta didik dengan operator sekolah untuk finalisasi daftar nominasi ANBK 2025.',
    date: '2025-02-08',
    targetRole: 'Guru',
    attachmentName: 'Daftar_Nominasi_ANBK.xlsx',
    isPublished: true
  }
];

export const initialLetters: Letter[] = [
  {
    id: 'let-in-01',
    type: 'Masuk',
    letterNumber: '420/1250/Disdik.SMP/2025',
    date: '2025-02-10',
    senderOrRecipient: 'Dinas Pendidikan Kota Palembang',
    subject: 'Undangan Rapat Koordinasi Pelaksanaan Kurikulum Merdeka dan ANBK',
    contentSummary: 'Menghadiri rapat koordinasi teknis di aula Disdik pada Kamis, 20 Februari 2025.',
    disposition: 'Kepada Wakasek Kurikulum untuk mewakili Kepala Sekolah hadir dan membuat notulensi.',
    status: 'Diproses'
  },
  {
    id: 'let-out-01',
    type: 'Keluar',
    letterNumber: '421.3/088/SMP.01/2025',
    date: '2025-02-14',
    senderOrRecipient: 'Orang Tua / Wali Peserta Didik Kelas VII & VIII',
    subject: 'Pemberitahuan Pelaksanaan Gelar Karya P5 dan Parenting Edukasi',
    contentSummary: 'Undangan resmi kepada orang tua murid untuk menghadiri pameran projek siswa.',
    signatory: 'Drs. H. Ahmad Fauzi, M.Pd.',
    status: 'Selesai'
  }
];

export const initialUsers: User[] = [
  {
    id: 'usr-admin',
    username: 'admin',
    password: 'admin123',
    name: 'Rizky Maulana, S.Kom. (Operator)',
    email: 'operator@smpmerdeka1.sch.id',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
    isActive: true,
    lastLogin: '2025-02-18 08:15'
  },
  {
    id: 'usr-kepsek',
    username: 'kepsek',
    password: 'kepsek123',
    name: 'Drs. H. Ahmad Fauzi, M.Pd. (Kepsek)',
    email: 'ahmad.fauzi@smpmerdeka1.sch.id',
    role: 'kepala_sekolah',
    referenceId: 't-01',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80',
    isActive: true,
    lastLogin: '2025-02-18 07:45'
  },
  {
    id: 'usr-walas',
    username: 'walas7a',
    password: 'walas123',
    name: 'Siti Rahmawati, S.Pd., M.Si. (Walas VII-A)',
    email: 'siti.rahma@smpmerdeka1.sch.id',
    role: 'wali_kelas',
    referenceId: 't-02',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80',
    isActive: true,
    lastLogin: '2025-02-18 08:00'
  },
  {
    id: 'usr-guru',
    username: 'guru_ipa',
    password: 'guru123',
    name: 'Budi Santoso, S.Pd. (Guru IPA)',
    email: 'budi.santoso@smpmerdeka1.sch.id',
    role: 'guru',
    referenceId: 't-03',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    isActive: true,
    lastLogin: '2025-02-17 14:20'
  },
  {
    id: 'usr-tu',
    username: 'tatausaha',
    password: 'tu123',
    name: 'Bambang Irawan, S.E. (Kepala TU)',
    email: 'bambang.tu@smpmerdeka1.sch.id',
    role: 'tata_usaha',
    referenceId: 'emp-01',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80',
    isActive: true,
    lastLogin: '2025-02-18 07:30'
  },
  {
    id: 'usr-siswa',
    username: 'siswa',
    password: 'siswa123',
    name: 'Ahmad Faiz Al-Ghifari (Siswa VII-A)',
    email: 'faiz.ghifari@siswa.smpmerdeka1.sch.id',
    role: 'siswa',
    referenceId: 'std-01',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    isActive: true,
    lastLogin: '2025-02-18 09:00'
  }
];
