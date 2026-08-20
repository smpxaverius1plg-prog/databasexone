import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  Calendar,
  Layers,
  UserCircle,
  Bell,
  Shield,
  GraduationCap,
  Sparkles,
  ChevronDown,
  Settings,
  Database,
  CheckCircle2,
  LogOut
} from 'lucide-react';

interface NavbarProps {
  onOpenMobileMenu: () => void;
  onNavigate: (menuKey: string) => void;
  activeMenuTitle?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenMobileMenu, onNavigate, activeMenuTitle = 'Beranda Dashboard' }) => {
  const {
    schoolProfile,
    currentUser,
    switchUserRole,
    academicYears,
    selectedAcademicYearId,
    setSelectedAcademicYearId,
    activeSemester,
    setActiveSemester,
    announcements,
    backupDatabase,
    logout
  } = useApp();

  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotificationModal, setShowNotificationModal] = useState(false);

  const roleLabels: Record<UserRole, { label: string; bg: string; text: string }> = {
    admin: { label: 'Administrator / Operator', bg: 'bg-rose-100', text: 'text-rose-700' },
    kepala_sekolah: { label: 'Kepala Sekolah', bg: 'bg-purple-100', text: 'text-purple-700' },
    guru: { label: 'Guru Mata Pelajaran', bg: 'bg-emerald-100', text: 'text-emerald-700' },
    wali_kelas: { label: 'Wali Kelas', bg: 'bg-blue-100', text: 'text-blue-700' },
    tata_usaha: { label: 'Tata Usaha', bg: 'bg-amber-100', text: 'text-amber-700' },
    siswa: { label: 'Peserta Didik', bg: 'bg-sky-100', text: 'text-sky-700' }
  };

  const activeAcademicYear = academicYears.find(a => a.id === selectedAcademicYearId) || academicYears[0];
  const activeAnnouncements = announcements.filter(a => a.isPublished);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between shrink-0 sticky top-0 z-30 shadow-xs">
      {/* Left section */}
      <div className="flex items-center gap-3 sm:gap-4">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
          title="Buka Menu"
        >
          <Layers className="w-5 h-5" />
        </button>

        <h1 className="text-base sm:text-xl font-bold text-slate-800 tracking-tight truncate max-w-[180px] sm:max-w-none">
          {activeMenuTitle}
        </h1>

        <div className="hidden md:block h-6 w-px bg-slate-200" />

        {/* Academic Year Info Badge */}
        <div className="hidden md:flex flex-col">
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
            Tahun Pelajaran
          </span>
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <select
              value={selectedAcademicYearId}
              onChange={(e) => setSelectedAcademicYearId(e.target.value)}
              className="bg-transparent font-medium text-slate-700 focus:outline-none cursor-pointer hover:text-blue-600"
            >
              {academicYears.map(ay => (
                <option key={ay.id} value={ay.id}>
                  {ay.name}
                </option>
              ))}
            </select>
            <span>-</span>
            <button
              onClick={() => setActiveSemester(activeSemester === 'Ganjil' ? 'Genap' : 'Ganjil')}
              className="hover:text-blue-600 font-semibold"
              title="Klik untuk ubah semester"
            >
              {activeSemester}
            </button>
          </div>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* System Online Status Badge */}
        <div className="hidden sm:flex relative px-3 sm:px-4 py-1.5 bg-slate-100 rounded-full items-center gap-2 border border-slate-200">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-semibold text-slate-700 uppercase tracking-tighter">
            System Online
          </span>
        </div>

        {/* Backup tool for admin */}
        {currentUser.role === 'admin' && (
          <button
            onClick={backupDatabase}
            className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors border border-slate-200"
            title="Unduh Backup Database JSON"
          >
            <Database className="w-3.5 h-3.5 text-slate-600" />
            <span>Backup</span>
          </button>
        )}

        {/* Notifications button */}
        <div className="relative">
          <button
            onClick={() => setShowNotificationModal(!showNotificationModal)}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors relative"
            title="Pengumuman & Notifikasi"
          >
            <Bell className="w-5 h-5" />
            {activeAnnouncements.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />
            )}
          </button>

          {/* Notification Dropdown */}
          {showNotificationModal && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-4 z-40 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
                <h4 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5 text-blue-600" />
                  Pengumuman Sekolah
                </h4>
                <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                  {activeAnnouncements.length} Aktif
                </span>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {activeAnnouncements.map(item => (
                  <div key={item.id} className="p-2.5 bg-slate-50 hover:bg-blue-50/50 rounded-lg transition-colors text-left border border-slate-100">
                    <p className="text-xs font-bold text-slate-800 line-clamp-1">{item.title}</p>
                    <p className="text-[11px] text-slate-500 line-clamp-2 mt-0.5">{item.content}</p>
                    <span className="text-[9px] text-slate-400 mt-1 block">{item.date}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Role Switcher */}
        <div className="relative">
          <button
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            className="flex items-center gap-2 px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-all border border-slate-200"
          >
            <div className="w-6 h-6 rounded-full bg-slate-700 text-white flex items-center justify-center font-bold text-xs shrink-0">
              {currentUser.name.charAt(0)}
            </div>
            <span className="hidden md:inline text-xs font-semibold text-slate-700 max-w-[120px] truncate">
              {currentUser.name}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Role Switcher Menu */}
          {showRoleDropdown && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-200 p-2.5 z-50 animate-in fade-in zoom-in-95">
              <div className="px-2 py-1.5 mb-1.5 bg-blue-50/80 rounded-lg border border-blue-100">
                <p className="text-[11px] font-bold text-slate-800">Simulasi Hak Akses</p>
                <p className="text-[10px] text-slate-500">Pilih role untuk memeriksa akses modul</p>
              </div>

              <div className="space-y-1">
                {(Object.keys(roleLabels) as UserRole[]).map((roleKey) => {
                  const info = roleLabels[roleKey];
                  const isSelected = currentUser.role === roleKey;
                  return (
                    <button
                      key={roleKey}
                      onClick={() => {
                        switchUserRole(roleKey);
                        setShowRoleDropdown(false);
                      }}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-all ${
                        isSelected
                          ? 'bg-blue-600 text-white font-bold'
                          : 'hover:bg-slate-100 text-slate-700 font-medium'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Shield className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-slate-400'}`} />
                        {info.label.split('/')[0]}
                      </span>
                      {isSelected && <span className="text-[10px] bg-white/20 px-1.5 py-0.2 rounded">Aktif</span>}
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 mt-2 border-t border-slate-100 flex items-center justify-between px-1 text-xs">
                <button
                  onClick={() => {
                    onNavigate('pengguna');
                    setShowRoleDropdown(false);
                  }}
                  className="text-slate-600 hover:text-blue-600 flex items-center gap-1.5 py-0.5 font-medium"
                >
                  <Settings className="w-3.5 h-3.5" />
                  Kelola Pengguna
                </button>
                <button
                  onClick={() => {
                    setShowRoleDropdown(false);
                    logout();
                  }}
                  className="text-rose-600 hover:text-rose-700 hover:bg-rose-50 px-2 py-1 rounded-md flex items-center gap-1 font-semibold transition-colors"
                  title="Keluar dari sistem"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Keluar
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
