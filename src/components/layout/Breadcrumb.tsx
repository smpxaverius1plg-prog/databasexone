import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbProps {
  category?: string;
  currentPage?: string;
  activeMenu?: string;
  onNavigateHome?: () => void;
  onNavigate?: (menuKey: string) => void;
}

const MENU_TITLES: Record<string, { category: string; title: string }> = {
  dashboard: { category: 'Utama', title: 'Dashboard Ringkasan' },
  identitas: { category: 'Master Data', title: 'Identitas Sekolah' },
  school_profile: { category: 'Master Data', title: 'Identitas Sekolah' },
  tahun_pelajaran: { category: 'Master Data', title: 'Tahun Pelajaran & Semester' },
  academic_years: { category: 'Master Data', title: 'Tahun Pelajaran & Semester' },
  kelas: { category: 'Master Data', title: 'Kelas & Rombel (Fase D)' },
  classes: { category: 'Master Data', title: 'Kelas & Rombel (Fase D)' },
  mata_pelajaran: { category: 'Master Data', title: 'Mata Pelajaran' },
  subjects: { category: 'Master Data', title: 'Mata Pelajaran' },
  kurikulum: { category: 'Master Data', title: 'Struktur Kurikulum Merdeka' },
  curriculum: { category: 'Master Data', title: 'Struktur Kurikulum Merdeka' },

  siswa: { category: 'Peserta Didik', title: 'Data Peserta Didik' },
  students: { category: 'Peserta Didik', title: 'Data Peserta Didik' },
  orang_tua: { category: 'Peserta Didik', title: 'Data Orang Tua / Wali' },
  parents: { category: 'Peserta Didik', title: 'Data Orang Tua / Wali' },
  kenaikan_kelas: { category: 'Peserta Didik', title: 'Kenaikan Kelas Massal' },
  class_promotion: { category: 'Peserta Didik', title: 'Kenaikan Kelas Massal' },
  kelulusan: { category: 'Peserta Didik', title: 'Kelulusan Kelas IX' },
  graduation: { category: 'Peserta Didik', title: 'Kelulusan Kelas IX' },
  alumni: { category: 'Peserta Didik', title: 'Data Alumni' },

  guru: { category: 'PTK & Karyawan', title: 'Data Guru (PTK)' },
  teachers: { category: 'PTK & Karyawan', title: 'Data Guru (PTK)' },
  karyawan: { category: 'PTK & Karyawan', title: 'Tenaga Kependidikan' },
  employees: { category: 'PTK & Karyawan', title: 'Tenaga Kependidikan' },

  jadwal: { category: 'Akademik', title: 'Jadwal Pelajaran' },
  schedule: { category: 'Akademik', title: 'Jadwal Pelajaran' },
  tujuan_pembelajaran: { category: 'Akademik', title: 'Tujuan Pembelajaran (TP)' },
  nilai: { category: 'Akademik', title: 'Penilaian Kurikulum Merdeka' },
  grades: { category: 'Akademik', title: 'Penilaian Kurikulum Merdeka' },
  rapor: { category: 'Akademik', title: 'Rapor Kurikulum Merdeka' },
  report_card: { category: 'Akademik', title: 'Rapor Kurikulum Merdeka' },

  absensi_siswa: { category: 'Kehadiran', title: 'Presensi Peserta Didik' },
  attendance_student: { category: 'Kehadiran', title: 'Presensi Peserta Didik' },
  absensi_guru: { category: 'Kehadiran', title: 'Presensi PTK & Guru' },
  attendance_teacher: { category: 'Kehadiran', title: 'Presensi PTK & Guru' },

  ekskul: { category: 'Kesiswaan', title: 'Ekstrakurikuler' },
  extracurriculars: { category: 'Kesiswaan', title: 'Ekstrakurikuler' },
  prestasi: { category: 'Kesiswaan', title: 'Prestasi Siswa' },
  achievements: { category: 'Kesiswaan', title: 'Prestasi Siswa' },
  pelanggaran: { category: 'Kesiswaan', title: 'Pelanggaran & Pembinaan BK' },
  violations: { category: 'Kesiswaan', title: 'Pelanggaran & Pembinaan BK' },

  kalender: { category: 'Administrasi', title: 'Kalender Akademik' },
  pengumuman: { category: 'Administrasi', title: 'Pengumuman Sekolah' },
  surat: { category: 'Administrasi', title: 'Administrasi & Persuratan' },
  letters: { category: 'Administrasi', title: 'Administrasi & Persuratan' },
  laporan: { category: 'Laporan', title: 'Pusat Rekapitulasi & Cetak' },
  reports: { category: 'Laporan', title: 'Pusat Rekapitulasi & Cetak' },

  pengguna: { category: 'Pengaturan', title: 'Pengguna & Hak Akses' },
  users: { category: 'Pengaturan', title: 'Pengguna & Hak Akses' },
  backup_restore: { category: 'Pengaturan', title: 'Database & Cadangan' },
  log_aktivitas: { category: 'Pengaturan', title: 'Audit Log Sistem' },
  audit_logs: { category: 'Pengaturan', title: 'Audit Log Sistem' }
};

export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  category,
  currentPage,
  activeMenu = 'dashboard',
  onNavigateHome,
  onNavigate
}) => {
  const menuInfo = MENU_TITLES[activeMenu] || { category: 'Utama', title: 'Dashboard' };
  const cat = category || menuInfo.category;
  const page = currentPage || menuInfo.title;

  const handleHomeClick = () => {
    if (onNavigateHome) onNavigateHome();
    else if (onNavigate) onNavigate('dashboard');
  };

  return (
    <nav className="flex items-center gap-1.5 text-xs text-slate-500 px-4 sm:px-8 py-2.5 bg-slate-50/80 border-b border-slate-200/60 select-none">
      <button
        onClick={handleHomeClick}
        className="flex items-center gap-1 text-slate-500 hover:text-blue-600 transition-colors font-medium"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Beranda</span>
      </button>

      {cat && cat !== 'Utama' && (
        <>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="text-slate-500 font-medium">{cat}</span>
        </>
      )}

      <ChevronRight className="w-3 h-3 text-slate-400" />
      <span className="text-slate-800 font-bold truncate">{page}</span>
    </nav>
  );
};
