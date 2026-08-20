import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Building2,
  Users,
  GraduationCap,
  Briefcase,
  BookOpen,
  CalendarCheck,
  Award,
  FileText,
  PieChart,
  Settings,
  ChevronDown,
  ChevronRight,
  BookMarked,
  Clock,
  CheckSquare,
  ShieldAlert,
  Mail,
  UserCheck,
  ArrowUpRight,
  History,
  FileSpreadsheet,
  Database,
  Sparkles,
  School,
  RotateCcw,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  activeMenu: string;
  onSelectMenu: (menuKey: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

interface MenuGroup {
  title: string;
  items: {
    key: string;
    label: string;
    icon: React.ReactNode;
    badge?: string;
  }[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeMenu,
  onSelectMenu,
  isOpenMobile,
  onCloseMobile
}) => {
  const { currentUser, schoolProfile, resetToDemoData, logout } = useApp();

  // Collapsible section state
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    'Menu Utama': true,
    'Master Data': true,
    'Administrasi': true,
    'Peserta Didik': true,
    'PTK & Guru': true,
    'Akademik': true,
    'Kehadiran': true,
    'Kesiswaan': false,
    'Laporan': true,
    'Pengaturan': false
  });

  const toggleSection = (title: string) => {
    setOpenSections(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const menuGroups: MenuGroup[] = [
    {
      title: 'Administrasi & Data',
      items: [
        { key: 'identitas', label: 'Master Data & Profil', icon: <School className="w-4 h-4" /> },
        { key: 'tahun_pelajaran', label: 'Tahun Pelajaran & Sem.', icon: <BookMarked className="w-4 h-4" /> },
        { key: 'kelas', label: 'Kelas & Rombel (Fase D)', icon: <Building2 className="w-4 h-4" /> },
        { key: 'mata_pelajaran', label: 'Mata Pelajaran', icon: <BookOpen className="w-4 h-4" /> },
        { key: 'kurikulum', label: 'Struktur Kurikulum', icon: <Sparkles className="w-4 h-4" /> }
      ]
    },
    {
      title: 'Peserta Didik',
      items: [
        { key: 'siswa', label: 'Data Peserta Didik', icon: <Users className="w-4 h-4" /> },
        { key: 'orang_tua', label: 'Data Orang Tua / Wali', icon: <UserCheck className="w-4 h-4" /> },
        { key: 'kenaikan_kelas', label: 'Kenaikan Kelas Massal', icon: <ArrowUpRight className="w-4 h-4" /> },
        { key: 'kelulusan', label: 'Kelulusan Kelas IX', icon: <GraduationCap className="w-4 h-4" /> },
        { key: 'alumni', label: 'Data Alumni', icon: <History className="w-4 h-4" /> }
      ]
    },
    {
      title: 'PTK & Karyawan',
      items: [
        { key: 'guru', label: 'Data Pendidik (Guru)', icon: <Briefcase className="w-4 h-4" /> },
        { key: 'karyawan', label: 'Tenaga Kependidikan', icon: <Users className="w-4 h-4" /> }
      ]
    },
    {
      title: 'Akademik & Nilai',
      items: [
        { key: 'jadwal', label: 'Jadwal Pelajaran', icon: <Clock className="w-4 h-4" /> },
        { key: 'tujuan_pembelajaran', label: 'Tujuan Pembelajaran (TP)', icon: <BookMarked className="w-4 h-4" /> },
        { key: 'nilai', label: 'Penilaian Kurmer', icon: <CheckSquare className="w-4 h-4" /> },
        { key: 'rapor', label: 'Rapor Kurmer (Fase D)', icon: <FileSpreadsheet className="w-4 h-4" />, badge: 'Rapor' }
      ]
    },
    {
      title: 'Presensi & Kehadiran',
      items: [
        { key: 'absensi_siswa', label: 'Kehadiran Siswa', icon: <CalendarCheck className="w-4 h-4" /> },
        { key: 'absensi_guru', label: 'Kehadiran PTK & Guru', icon: <UserCheck className="w-4 h-4" /> }
      ]
    },
    {
      title: 'Kesiswaan & Disiplin',
      items: [
        { key: 'ekskul', label: 'Ekstrakurikuler', icon: <Sparkles className="w-4 h-4" /> },
        { key: 'prestasi', label: 'Prestasi Siswa', icon: <Award className="w-4 h-4" /> },
        { key: 'pelanggaran', label: 'Buku Pelanggaran & BK', icon: <ShieldAlert className="w-4 h-4" /> }
      ]
    },
    {
      title: 'Persuratan & Agenda',
      items: [
        { key: 'kalender', label: 'Agenda & Kalender', icon: <Clock className="w-4 h-4" /> },
        { key: 'pengumuman', label: 'Pengumuman Sekolah', icon: <FileText className="w-4 h-4" /> },
        { key: 'surat', label: 'Surat & Administrasi', icon: <Mail className="w-4 h-4" /> }
      ]
    },
    {
      title: 'Laporan & Eksekutif',
      items: [
        { key: 'laporan', label: 'Statistik & Laporan', icon: <PieChart className="w-4 h-4" /> }
      ]
    },
    {
      title: 'Pengaturan Sistem',
      items: [
        { key: 'pengguna', label: 'Hak Akses & Pengguna', icon: <Settings className="w-4 h-4" /> },
        { key: 'backup_restore', label: 'Database & Cadangan', icon: <Database className="w-4 h-4" /> },
        { key: 'log_aktivitas', label: 'Audit Log Sistem', icon: <History className="w-4 h-4" /> }
      ]
    }
  ];

  const getInitials = (name: string) => {
    if (!name) return 'AD';
    return name
      .split(' ')
      .slice(0, 2)
      .map(n => n.charAt(0))
      .join('')
      .toUpperCase();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-slate-900 text-white flex flex-col shrink-0 border-r border-slate-800 transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div
          onClick={() => {
            onSelectMenu('identitas');
            onCloseMobile();
          }}
          className="p-5 flex items-center gap-3 border-b border-slate-800 cursor-pointer hover:bg-slate-800/50 transition-colors"
          title="Klik untuk melihat Profil & Logo Sekolah"
        >
          <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center font-bold text-xl text-white shadow-xs shrink-0 overflow-hidden border border-slate-700">
            {schoolProfile.logoUrl ? (
              <img
                src={schoolProfile.logoUrl}
                alt="Logo Sekolah"
                className="w-full h-full object-contain bg-white p-0.5"
                referrerPolicy="no-referrer"
              />
            ) : (
              <span className="text-blue-400 font-black">
                {schoolProfile.name ? schoolProfile.name.charAt(0) : 'S'}
              </span>
            )}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-bold text-sm tracking-tight text-white truncate">
              {schoolProfile.name || 'SMP MERDEKA'}
            </span>
            <span className="text-[10px] text-slate-400 font-medium">
              Kurikulum Merdeka • SMP
            </span>
          </div>
        </div>

        {/* Navigation List */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800">
          <div className="text-slate-500 text-[10px] font-bold uppercase px-3 py-2">
            Menu Utama
          </div>

          <button
            onClick={() => {
              onSelectMenu('dashboard');
              onCloseMobile();
            }}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors text-left font-medium ${
              activeMenu === 'dashboard'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span>Dashboard</span>
          </button>

          {/* Grouped Sub-Menus */}
          {menuGroups.map(group => {
            const isOpen = openSections[group.title] ?? true;
            return (
              <div key={group.title} className="space-y-1 mt-4">
                <button
                  onClick={() => toggleSection(group.title)}
                  className="w-full flex items-center justify-between text-slate-500 text-[10px] font-bold uppercase px-3 py-1.5 hover:text-slate-300 transition-colors"
                >
                  <span>{group.title}</span>
                  {isOpen ? <ChevronDown className="w-3 h-3 text-slate-500" /> : <ChevronRight className="w-3 h-3 text-slate-500" />}
                </button>

                {isOpen && (
                  <div className="space-y-1 mt-1">
                    {group.items.map(item => {
                      const isActive = activeMenu === item.key;
                      return (
                        <button
                          key={item.key}
                          onClick={() => {
                            onSelectMenu(item.key);
                            onCloseMobile();
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors text-left ${
                            isActive
                              ? 'bg-blue-600 text-white font-medium shadow-sm'
                              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-3 truncate">
                            <span className={isActive ? 'text-white' : 'text-slate-400'}>{item.icon}</span>
                            <span className="truncate">{item.label}</span>
                          </div>
                          {item.badge && (
                            <span className={`text-[9px] px-1.5 py-0.2 rounded font-semibold ${
                              isActive ? 'bg-white/20 text-white' : 'bg-blue-500/20 text-blue-300'
                            }`}>
                              {item.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* User Footer Profile */}
        <div className="p-3.5 border-t border-slate-800 bg-slate-900 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div className="w-8 h-8 rounded-full bg-slate-700 text-white flex items-center justify-center text-xs font-bold shrink-0">
              {getInitials(currentUser?.name || 'AD')}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-white truncate">
                {currentUser?.name || 'Administrator'}
              </span>
              <span className="text-[10px] text-slate-400 capitalize truncate">
                {(currentUser?.role || 'admin').replace(/_/g, ' ')}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => {
                if (confirm('Kembalikan database ke contoh demo?')) {
                  resetToDemoData();
                }
              }}
              title="Reset data demo"
              className="p-1.5 text-slate-400 hover:text-amber-400 hover:bg-slate-800 rounded-md transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                if (confirm('Apakah Anda yakin ingin keluar dari sistem?')) {
                  logout();
                }
              }}
              title="Keluar / Logout"
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-slate-800 rounded-md transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
