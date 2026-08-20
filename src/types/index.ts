export type UserRole = 'admin' | 'kepala_sekolah' | 'guru' | 'wali_kelas' | 'tata_usaha' | 'siswa';

export interface User {
  id: string;
  username: string;
  password?: string;
  name: string;
  fullName?: string;
  email: string;
  role: UserRole;
  avatar?: string;
  referenceId?: string; // Links to Teacher ID, Student ID, or Employee ID
  isActive: boolean;
  lastLogin?: string;
}

export interface SchoolProfile {
  name: string;
  npsn: string;
  nss: string;
  status: 'Negeri' | 'Swasta';
  address: string;
  village: string; // Desa/Kelurahan
  district: string; // Kecamatan
  regency: string; // Kabupaten/Kota
  province: string;
  postalCode: string;
  phone: string;
  email: string;
  website: string;
  principalName: string;
  principalNip: string;
  logoUrl?: string;
  accreditation: string;
}

export interface AcademicYear {
  id: string;
  name: string; // e.g. "2024/2025"
  semester: 'Ganjil' | 'Genap';
  startDate: string;
  endDate: string;
  isActive: boolean;
}

export interface ClassRoom {
  id: string;
  name: string; // e.g. "VII-A", "VIII-B", "IX-C"
  gradeLevel: 'VII' | 'VIII' | 'IX';
  phase: 'D';
  homeroomTeacherId: string; // ID Guru Wali Kelas
  roomNumber: string;
  capacity: number;
  academicYearId: string;
  semester: 'Ganjil' | 'Genap';
  isActive: boolean;
}

export interface ParentGuardian {
  id: string;
  studentId: string;
  fatherName: string;
  fatherNik: string;
  fatherEducation: string;
  fatherJob: string;
  fatherIncome: string;
  fatherPhone: string;
  motherName: string;
  motherNik: string;
  motherEducation: string;
  motherJob: string;
  motherIncome: string;
  motherPhone: string;
  guardianName?: string;
  guardianRelation?: string;
  guardianAddress?: string;
  guardianPhone?: string;
}

export type StudentStatus = 'Aktif' | 'Pindah' | 'Lulus' | 'Dikeluarkan' | 'Meninggal' | 'Tidak Aktif';

export interface Student {
  id: string;
  nis: string;
  nisn: string;
  fullName: string;
  nickname: string;
  gender: 'L' | 'P';
  nik: string;
  birthPlace: string;
  birthDate: string;
  religion: string;
  address: string;
  rtRw: string;
  village: string;
  district: string;
  regency: string;
  province: string;
  postalCode: string;
  familyCardNo: string;
  birthOrder: number;
  siblingsCount: number;
  familyStatus: string;
  phone: string;
  email: string;
  classId: string;
  enrollmentYear: string;
  previousSchool: string;
  status: StudentStatus;
  photoUrl?: string;
  kipKksNumber?: string;
  hasScholarship?: boolean;
  scholarshipDetails?: string;
}

export interface Teacher {
  id: string;
  nip: string;
  nuptk: string;
  fullName: string;
  title: string; // Gelar (S.Pd., M.Pd., dll)
  gender: 'L' | 'P';
  nik: string;
  birthPlace: string;
  birthDate: string;
  religion: string;
  lastEducation: string;
  major: string;
  employmentStatus: 'Guru Tetap (PNS/GTY)' | 'Guru Tidak Tetap (GTT/Honorer)' | 'PPPK';
  rankGrade: string; // Pangkat/Golongan
  position: 'Kepala Sekolah' | 'Wakil Kepala Sekolah' | 'Guru Mata Pelajaran' | 'Guru BK' | 'Wali Kelas';
  mainSubjectId?: string;
  phone: string;
  email: string;
  address: string;
  photoUrl?: string;
  startDate: string;
  isActive: boolean;
}

export interface Employee {
  id: string;
  nipNik: string;
  fullName: string;
  gender: 'L' | 'P';
  birthPlace: string;
  birthDate: string;
  education: string;
  position: 'Kepala Tata Usaha' | 'Staf Tata Usaha' | 'Operator Sekolah' | 'Bendahara' | 'Pustakawan' | 'Laboran' | 'Teknisi IT' | 'Satpam' | 'Petugas Kebersihan';
  employmentStatus: 'Tetap' | 'Kontrak' | 'Honorer';
  phone: string;
  email: string;
  address: string;
  photoUrl?: string;
  isActive: boolean;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  group: 'Kelompok A (Umum)' | 'Kelompok B (Umum)' | 'Muatan Lokal' | 'Pilihan';
  gradeLevel: 'VII' | 'VIII' | 'IX' | 'Semua Tingkat';
  phase: 'D';
  weeklyHours: number; // Alokasi Waktu JP
  defaultTeacherId?: string;
  isActive: boolean;
}

export interface LearningObjective {
  id: string;
  code: string; // e.g. "TP-01"
  subjectId: string;
  gradeLevel: 'VII' | 'VIII' | 'IX';
  semester: 'Ganjil' | 'Genap';
  description: string;
  topicScope: string; // Lingkup Materi
  minimumScore: number; // Kriteria Ketuntasan
}

export interface Schedule {
  id: string;
  day: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu';
  startTime: string; // e.g. "07:30"
  endTime: string; // e.g. "09:00"
  subjectId: string;
  teacherId: string;
  classId: string;
  room: string;
  academicYearId: string;
  semester: 'Ganjil' | 'Genap';
}

export type AttendanceStatus = 'Hadir' | 'Sakit' | 'Izin' | 'Alpa' | 'Dinas';

export interface StudentAttendance {
  id: string;
  studentId: string;
  classId: string;
  date: string; // YYYY-MM-DD
  subjectId?: string;
  status: AttendanceStatus;
  notes?: string;
}

export type TeacherAttendanceStatus = 'Hadir' | 'Terlambat' | 'Izin' | 'Sakit' | 'Dinas' | 'Tidak Hadir';

export interface TeacherAttendance {
  id: string;
  staffId: string; // Teacher or Employee ID
  staffType: 'Guru' | 'Karyawan';
  date: string;
  checkInTime?: string;
  checkOutTime?: string;
  status: TeacherAttendanceStatus;
  notes?: string;
}

export type AssessmentType = 'Formatif' | 'Sumatif_Lingkup_Materi' | 'Sumatif_Akhir_Semester' | 'Tugas' | 'Proyek' | 'Portofolio';

export interface StudentGrade {
  id: string;
  studentId: string;
  subjectId: string;
  learningObjectiveId?: string;
  assessmentType: AssessmentType;
  assessmentName: string;
  score: number; // 0 - 100
  feedback?: string; // Catatan guru / deskripsi capaian
  academicYearId: string;
  semester: 'Ganjil' | 'Genap';
  date: string;
}

export interface Extracurricular {
  id: string;
  name: string;
  category?: 'Olahraga' | 'Seni & Budaya' | 'Keagamaan' | 'Kepemimpinan' | 'Sains & Teknologi' | string;
  instructorId?: string; // Teacher ID
  advisorTeacherId?: string; // Teacher ID alias
  schedule?: string;
  scheduleDay?: string;
  scheduleTime?: string;
  location: string;
  description: string;
  isActive: boolean;
}

export interface ExtracurricularMember {
  id: string;
  extracurricularId: string;
  studentId: string;
  grade: 'Sangat Baik' | 'Baik' | 'Cukup' | 'Kurang';
  description: string;
}

export interface StudentAchievement {
  id: string;
  studentId: string;
  title: string;
  type?: 'Akademik' | 'Non-Akademik' | 'Seni' | 'Olahraga' | 'Keagamaan' | string;
  category?: 'Akademik' | 'Non-Akademik' | 'Seni' | 'Olahraga' | 'Keagamaan' | string;
  level: 'Sekolah' | 'Kecamatan' | 'Kabupaten/Kota' | 'Kota/Kabupaten' | 'Provinsi' | 'Nasional' | 'Internasional' | string;
  organizer: string;
  date: string;
  rank: string; // Juara 1, 2, 3, Harapan 1, Medali Emas, dll.
  description: string;
  certificateUrl?: string;
}

export interface StudentViolation {
  id: string;
  studentId: string;
  date: string;
  violationType: string;
  category?: 'Ringan' | 'Sedang' | 'Berat' | string;
  points: number;
  chronology: string;
  actionTaken: string;
  handlingTeacherId: string;
  notes: string;
  status: 'Dalam Pembinaan' | 'Selesai' | 'Diteruskan ke Orang Tua';
}

export interface ClassPromotion {
  id: string;
  academicYearId: string;
  studentId: string;
  fromClassId: string;
  toClassId: string;
  status: 'Naik Kelas' | 'Tinggal Kelas';
  notes: string;
  date: string;
}

export interface Graduation {
  id: string;
  academicYearId: string;
  studentId: string;
  status: 'Lulus' | 'Tidak Lulus';
  examParticipantNo?: string;
  diplomaNumber?: string;
  graduationDate: string;
  notes?: string;
}

export interface Alumni {
  id: string;
  studentId: string;
  fullName: string;
  nisn: string;
  graduationYear: string;
  nextSchool: string; // e.g. SMAN 1, SMKN 2
  major?: string;
  address: string;
  phone: string;
  email: string;
  currentOccupation: string;
  status: 'Melanjutkan Studi' | 'Bekerja' | 'Wirausaha' | 'Lainnya';
}

export interface AcademicCalendarItem {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  category: 'Awal Semester' | 'Libur Nasional' | 'Libur Semester' | 'Asesmen/Ujian' | 'Kegiatan Sekolah' | 'Rapat Guru' | 'P5/Projek';
  description: string;
  color: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  targetRole: 'Semua' | 'Guru' | 'Siswa' | 'Orang Tua';
  attachmentName?: string;
  isPublished: boolean;
}

export interface Letter {
  id: string;
  type: 'Masuk' | 'Keluar';
  letterNumber: string;
  date: string;
  senderOrRecipient: string;
  subject: string;
  contentSummary?: string;
  disposition?: string;
  signatory?: string;
  status: 'Diproses' | 'Selesai' | 'Arsip';
  fileAttachment?: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  role: string;
  userRole?: string;
  action: string;
  entity: string;
  module?: string;
  timestamp: string;
  details?: string;
  ipAddress?: string;
}

// Aliases for component convenience
export type Grade = StudentGrade;
export type SchoolLetter = Letter;
export type Achievement = StudentAchievement;
export type Violation = StudentViolation;
export type AuditLog = ActivityLog;

