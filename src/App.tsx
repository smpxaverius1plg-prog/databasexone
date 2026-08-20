import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { Breadcrumb } from './components/layout/Breadcrumb';
import { NotificationToast } from './components/common/NotificationToast';
import { LoginView } from './components/auth/LoginView';

// Module Views
import { DashboardView } from './components/dashboard/DashboardView';
import { SchoolProfileView } from './components/master/SchoolProfileView';
import { AcademicYearView } from './components/master/AcademicYearView';
import { ClassView } from './components/master/ClassView';
import { SubjectView } from './components/master/SubjectView';
import { CurriculumView } from './components/master/CurriculumView';
import { StudentListView } from './components/students/StudentListView';
import { ParentsView } from './components/students/ParentsView';
import { ClassPromotionView } from './components/students/ClassPromotionView';
import { GraduationView } from './components/students/GraduationView';
import { AlumniView } from './components/students/AlumniView';
import { TeacherListView } from './components/ptk/TeacherListView';
import { EmployeeListView } from './components/ptk/EmployeeListView';
import { ScheduleView } from './components/academic/ScheduleView';
import { LearningObjectivesView } from './components/academic/LearningObjectivesView';
import { GradesView } from './components/academic/GradesView';
import { ReportCardView } from './components/academic/ReportCardView';
import { StudentAttendanceView } from './components/attendance/StudentAttendanceView';
import { TeacherAttendanceView } from './components/attendance/TeacherAttendanceView';
import { ExtracurricularView } from './components/studentaffairs/ExtracurricularView';
import { AchievementView } from './components/studentaffairs/AchievementView';
import { ViolationView } from './components/studentaffairs/ViolationView';
import { LettersView } from './components/admin/LettersView';
import { AnnouncementsView } from './components/admin/AnnouncementsView';
import { AcademicCalendarView } from './components/admin/AcademicCalendarView';
import { UserManagementView } from './components/admin/UserManagementView';
import { AuditLogView } from './components/admin/AuditLogView';
import { BackupRestoreView } from './components/admin/BackupRestoreView';
import { ReportRecapView } from './components/admin/ReportRecapView';

const MENU_TITLES: Record<string, string> = {
  dashboard: 'Dashboard Utama',
  identitas: 'Identitas Sekolah',
  school_profile: 'Identitas Sekolah',
  tahun_pelajaran: 'Tahun Pelajaran & Semester',
  academic_years: 'Tahun Pelajaran & Semester',
  kelas: 'Kelas & Rombel (Fase D)',
  classes: 'Kelas & Rombel (Fase D)',
  mata_pelajaran: 'Mata Pelajaran',
  subjects: 'Mata Pelajaran',
  kurikulum: 'Struktur Kurikulum Merdeka',
  curriculum: 'Struktur Kurikulum Merdeka',

  siswa: 'Data Peserta Didik',
  students: 'Data Peserta Didik',
  orang_tua: 'Data Orang Tua / Wali',
  parents: 'Data Orang Tua / Wali',
  kenaikan_kelas: 'Kenaikan Kelas Massal',
  class_promotion: 'Kenaikan Kelas Massal',
  kelulusan: 'Kelulusan Kelas IX',
  graduation: 'Kelulusan Kelas IX',
  alumni: 'Data Alumni',

  guru: 'Data Guru (PTK)',
  teachers: 'Data Guru (PTK)',
  karyawan: 'Tenaga Kependidikan',
  employees: 'Tenaga Kependidikan',

  jadwal: 'Jadwal Pelajaran',
  schedule: 'Jadwal Pelajaran',
  tujuan_pembelajaran: 'Tujuan Pembelajaran (TP)',
  nilai: 'Penilaian Kurikulum Merdeka',
  grades: 'Penilaian Kurikulum Merdeka',
  rapor: 'Rapor Kurikulum Merdeka',
  report_card: 'Rapor Kurikulum Merdeka',

  absensi_siswa: 'Presensi Peserta Didik',
  attendance_student: 'Presensi Peserta Didik',
  absensi_guru: 'Presensi PTK & Guru',
  attendance_teacher: 'Presensi PTK & Guru',

  ekskul: 'Ekstrakurikuler',
  extracurriculars: 'Ekstrakurikuler',
  prestasi: 'Prestasi Siswa',
  achievements: 'Prestasi Siswa',
  pelanggaran: 'Buku Pelanggaran & Pembinaan',
  violations: 'Buku Pelanggaran & Pembinaan',

  kalender: 'Kalender Akademik',
  pengumuman: 'Pengumuman Sekolah',
  surat: 'Administrasi & Persuratan',
  letters: 'Administrasi & Persuratan',
  laporan: 'Pusat Rekapitulasi & Cetak',
  reports: 'Pusat Rekapitulasi & Cetak',

  pengguna: 'Pengguna & Hak Akses',
  users: 'Pengguna & Hak Akses',
  backup_restore: 'Database & Cadangan',
  log_aktivitas: 'Audit Log Sistem',
  audit_logs: 'Audit Log Sistem'
};

const MainLayout: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeMenu) {
      case 'dashboard':
        return <DashboardView onNavigate={(menu) => setActiveMenu(menu)} />;

      // Data Master
      case 'identitas':
      case 'school_profile':
        return <SchoolProfileView />;
      case 'tahun_pelajaran':
      case 'academic_years':
        return <AcademicYearView />;
      case 'kelas':
      case 'classes':
        return <ClassView />;
      case 'mata_pelajaran':
      case 'subjects':
        return <SubjectView />;
      case 'kurikulum':
      case 'curriculum':
        return <CurriculumView />;

      // Kesiswaan
      case 'siswa':
      case 'students':
        return <StudentListView />;
      case 'orang_tua':
      case 'parents':
        return <ParentsView />;
      case 'kenaikan_kelas':
      case 'class_promotion':
        return <ClassPromotionView />;
      case 'kelulusan':
      case 'graduation':
        return <GraduationView />;
      case 'alumni':
        return <AlumniView />;

      // PTK
      case 'guru':
      case 'teachers':
        return <TeacherListView />;
      case 'karyawan':
      case 'employees':
        return <EmployeeListView />;

      // Akademik
      case 'jadwal':
      case 'schedule':
        return <ScheduleView />;
      case 'tujuan_pembelajaran':
        return <LearningObjectivesView />;
      case 'nilai':
      case 'grades':
        return <GradesView />;
      case 'rapor':
      case 'report_card':
        return <ReportCardView />;

      // Kehadiran
      case 'absensi_siswa':
      case 'attendance_student':
        return <StudentAttendanceView />;
      case 'absensi_guru':
      case 'attendance_teacher':
        return <TeacherAttendanceView />;

      // Kesiswaan & Ekstrakurikuler
      case 'ekskul':
      case 'extracurriculars':
        return <ExtracurricularView />;
      case 'prestasi':
      case 'achievements':
        return <AchievementView />;
      case 'pelanggaran':
      case 'violations':
        return <ViolationView />;

      // Administrasi, Persuratan & Laporan
      case 'kalender':
        return <AcademicCalendarView />;
      case 'pengumuman':
        return <AnnouncementsView />;
      case 'surat':
      case 'letters':
        return <LettersView />;
      case 'laporan':
      case 'reports':
        return <ReportRecapView />;
      case 'pengguna':
      case 'users':
        return <UserManagementView />;
      case 'backup_restore':
        return <BackupRestoreView />;
      case 'log_aktivitas':
      case 'audit_logs':
        return <AuditLogView />;

      default:
        return <DashboardView onNavigate={(menu) => setActiveMenu(menu)} />;
    }
  };

  const currentTitle = MENU_TITLES[activeMenu] || 'Dashboard Utama';

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800 antialiased">
      {/* Sidebar */}
      <Sidebar
        activeMenu={activeMenu}
        onSelectMenu={(menu) => {
          setActiveMenu(menu);
          setIsSidebarOpen(false);
        }}
        isOpenMobile={isSidebarOpen}
        onCloseMobile={() => setIsSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Top Navbar */}
        <Navbar
          onOpenMobileMenu={() => setIsSidebarOpen(prev => !prev)}
          onNavigate={(menu) => setActiveMenu(menu)}
          activeMenuTitle={currentTitle}
        />

        {/* Breadcrumb Bar */}
        <div className="print:hidden">
          <Breadcrumb activeMenu={activeMenu} onNavigate={(menu) => setActiveMenu(menu)} />
        </div>

        {/* View Component Canvas */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {renderContent()}
        </main>

        {/* Professional Polish Footer Bar */}
        <footer className="h-8 bg-white border-t border-slate-200 px-4 sm:px-8 flex items-center justify-between shrink-0 text-[10px] font-semibold text-slate-400 uppercase tracking-wider print:hidden">
          <span>SMP Kurikulum Merdeka Fase D • v2.4.0</span>
          <span>Status: Terhubung & Terverifikasi</span>
        </footer>
      </div>

      {/* Global Notification Toast */}
      <NotificationToast />
    </div>
  );
};

const AppContent: React.FC = () => {
  const { isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return (
      <>
        <LoginView />
        <NotificationToast />
      </>
    );
  }

  return <MainLayout />;
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
