import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  GraduationCap,
  Lock,
  User,
  Eye,
  EyeOff,
  LogIn,
  ShieldCheck,
  Building2,
  Sparkles,
  School,
  KeyRound,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  BookOpen,
  Users,
  ChevronRight,
  ArrowRight,
  Info,
  X
} from 'lucide-react';

interface LoginViewProps {
  onLoginSuccess?: () => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
  const { schoolProfile, academicYears, selectedAcademicYearId, activeSemester, login, allUsers } = useApp();

  const [activeTab, setActiveTab] = useState<'form' | 'demo'>('form');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showForgotModal, setShowForgotModal] = useState(false);

  const activeAcademicYear = academicYears.find(a => a.id === selectedAcademicYearId) || academicYears[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    setTimeout(() => {
      const res = login(username, password);
      setIsLoading(false);
      if (res.success) {
        if (onLoginSuccess) onLoginSuccess();
      } else {
        setErrorMessage(res.message || 'Login gagal. Periksa kembali username dan password Anda.');
      }
    }, 450);
  };

  const handleQuickLogin = (demoUser: typeof allUsers[0]) => {
    setUsername(demoUser.username);
    setPassword(demoUser.password || 'admin123');
    setErrorMessage(null);
    setIsLoading(true);

    setTimeout(() => {
      const res = login(demoUser.username, demoUser.password || 'admin123');
      setIsLoading(false);
      if (res.success && onLoginSuccess) {
        onLoginSuccess();
      }
    }, 350);
  };

  const demoAccounts = [
    {
      role: 'admin' as UserRole,
      title: 'Administrator / Operator SIM',
      username: 'admin',
      pass: 'admin123',
      name: 'Rizky Maulana, S.Kom.',
      badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
      desc: 'Akses penuh master data, profil sekolah, pengguna, dan backup database.',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80'
    },
    {
      role: 'kepala_sekolah' as UserRole,
      title: 'Kepala Sekolah',
      username: 'kepsek',
      pass: 'kepsek123',
      name: 'Drs. H. Ahmad Fauzi, M.Pd.',
      badgeBg: 'bg-purple-50 text-purple-700 border-purple-200',
      desc: 'Monitoring kelulusan, statistik presensi, pengesahan rapor, dan rekap nilai.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80'
    },
    {
      role: 'wali_kelas' as UserRole,
      title: 'Wali Kelas (VII-A)',
      username: 'walas7a',
      pass: 'walas123',
      name: 'Siti Rahmawati, S.Pd., M.Si.',
      badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
      desc: 'Kelola catatan wali kelas, presensi rombel, dan cetak lembar rapor siswa.',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80'
    },
    {
      role: 'guru' as UserRole,
      title: 'Guru Mata Pelajaran (IPA)',
      username: 'guru_ipa',
      pass: 'guru123',
      name: 'Budi Santoso, S.Pd.',
      badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      desc: 'Input Tujuan Pembelajaran (TP), asesmen formatif, sumatif, & deskripsi kompetensi.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80'
    },
    {
      role: 'tata_usaha' as UserRole,
      title: 'Tata Usaha (TU)',
      username: 'tatausaha',
      pass: 'tu123',
      name: 'Bambang Irawan, S.E.',
      badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      desc: 'Administrasi persuratan, buku induk siswa, surat keterangan, dan kepegawaian.',
      avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80'
    },
    {
      role: 'siswa' as UserRole,
      title: 'Peserta Didik / Siswa',
      username: 'siswa',
      pass: 'siswa123',
      name: 'Ahmad Faiz Al-Ghifari',
      badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
      desc: 'Akses jadwal belajar, riwayat absensi harian, nilai tugas, dan kegiatan ekstrakurikuler.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-blue-950 flex flex-col justify-between text-slate-100 relative overflow-hidden font-sans selection:bg-blue-600 selection:text-white">
      {/* Background Decorative Graphic Elements */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Brand Header */}
      <header className="p-4 sm:p-6 max-w-7xl w-full mx-auto flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          {schoolProfile.logoUrl ? (
            <img
              src={schoolProfile.logoUrl}
              alt="Logo Sekolah"
              className="w-10 h-10 object-contain rounded-lg bg-white/10 p-1 border border-white/20 shadow-md backdrop-blur-xs"
            />
          ) : (
            <div className="w-10 h-10 rounded-lg bg-blue-600/20 border border-blue-400/30 flex items-center justify-center text-blue-400 shadow-md">
              <School className="w-6 h-6" />
            </div>
          )}
          <div>
            <h1 className="text-sm sm:text-base font-bold tracking-tight text-white leading-tight">
              {schoolProfile.name || 'SMP MERDEKA 1'}
            </h1>
            <p className="text-[11px] text-slate-400 font-medium">
              NPSN: {schoolProfile.npsn || '10609876'} • Akreditasi {schoolProfile.accreditation || 'A (Unggul)'}
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300 backdrop-blur-xs">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>TP {activeAcademicYear?.name || '2024/2025'} - Semester {activeSemester}</span>
        </div>
      </header>

      {/* Main Login Content Canvas */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 z-10 my-4">
        <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Hero Brand Panel (Desktop) */}
          <div className="lg:col-span-5 space-y-6 hidden lg:block pr-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-400/20 rounded-full text-blue-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Sistem Informasi Akademik Terpadu
            </div>

            <div className="space-y-3">
              <h2 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
                Portal Resmi SIAKAD Kurikulum Merdeka
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Manajemen pembelajaran Fase D (SMP), buku induk peserta didik, penilaian capaian TP, ledger rapor, dan administrasi sekolah dalam satu platform.
              </p>
            </div>

            {/* Quick feature list */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 text-xs text-slate-300">
                <div className="p-1 rounded bg-blue-500/20 text-blue-400 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-white">Kurikulum Merdeka Fase D</span>
                  <p className="text-[11px] text-slate-400">Terstandarisasi format rapor resmi & deskripsi kompetensi.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-slate-300">
                <div className="p-1 rounded bg-emerald-500/20 text-emerald-400 mt-0.5">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-white">Multi-Role RBAC Aman</span>
                  <p className="text-[11px] text-slate-400">Akses khusus untuk Kepala Sekolah, Wali Kelas, Guru, TU, dan Siswa.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs text-slate-300">
                <div className="p-1 rounded bg-amber-500/20 text-amber-400 mt-0.5">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-semibold text-white">Presensi & Ekspor Excel/PDF</span>
                  <p className="text-[11px] text-slate-400">Rekapitulasi cepat siap cetak format A4 dan ekspor .xlsx.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Login Card */}
          <div className="lg:col-span-7 bg-white text-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl border border-slate-100 relative">
            
            {/* Header Tabs */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">Masuk ke SIAKAD</h3>
                <p className="text-xs text-slate-500 mt-0.5">Gunakan akun terdaftar atau coba akses demo</p>
              </div>

              <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setActiveTab('form')}
                  className={`px-3 py-1.5 rounded-lg transition-all ${
                    activeTab === 'form'
                      ? 'bg-white text-blue-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Form Login
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('demo')}
                  className={`px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5 ${
                    activeTab === 'demo'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  Akun Demo (1-Click)
                </button>
              </div>
            </div>

            {/* Error Message banner */}
            {errorMessage && (
              <div className="mb-5 p-3.5 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-2.5 text-xs text-rose-700 animate-in fade-in">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
                <div className="flex-1">
                  <span className="font-bold">Gagal Masuk:</span> {errorMessage}
                </div>
              </div>
            )}

            {/* Tab 1: Form Login */}
            {activeTab === 'form' && (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Username Field */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Username / Email / NIK / NISN
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Contoh: admin, kepsek, guru_ipa, siswa"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Kata Sandi (Password)
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowForgotModal(true)}
                      className="text-[11px] font-semibold text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      Lupa Sandi?
                    </button>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Masukkan kata sandi..."
                      className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Remember Me & Academic info */}
                <div className="flex items-center justify-between pt-1 text-xs">
                  <label className="flex items-center gap-2 text-slate-600 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 h-4 w-4"
                    />
                    <span className="font-medium text-slate-700">Ingat sesi di perangkat ini</span>
                  </label>
                  <span className="text-[11px] text-slate-400 font-medium hidden sm:inline">
                    Semester {activeSemester}
                  </span>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 py-3 px-4 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <LogIn className="w-4 h-4" />
                      <span>Masuk ke SIAKAD SMP</span>
                    </>
                  )}
                </button>

                {/* Quick Hint Footer */}
                <div className="pt-3 text-center border-t border-slate-100">
                  <p className="text-[11px] text-slate-500">
                    Ingin mencoba akun role lain?{' '}
                    <button
                      type="button"
                      onClick={() => setActiveTab('demo')}
                      className="text-blue-600 font-bold hover:underline"
                    >
                      Klik di sini untuk Akun Demo 1-Click
                    </button>
                  </p>
                </div>
              </form>
            )}

            {/* Tab 2: 1-Click Demo Accounts */}
            {activeTab === 'demo' && (
              <div className="space-y-3">
                <div className="p-3 bg-blue-50/60 border border-blue-100 rounded-xl text-xs text-blue-800 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <p>
                    Pilih salah satu akun di bawah ini untuk langsung masuk dan menguji hak akses serta fitur spesifik masing-masing role.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto pr-1">
                  {demoAccounts.map((acc) => (
                    <button
                      key={acc.username}
                      type="button"
                      onClick={() => {
                        const target = allUsers.find(u => u.username === acc.username) || allUsers[0];
                        handleQuickLogin(target);
                      }}
                      className="p-3 bg-slate-50 hover:bg-blue-50/80 border border-slate-200 hover:border-blue-300 rounded-xl text-left transition-all group flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${acc.badgeBg}`}>
                            {acc.title}
                          </span>
                          <span className="text-[10px] font-mono text-slate-400 group-hover:text-blue-600">
                            {acc.username}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-slate-800 truncate group-hover:text-blue-700">
                          {acc.name}
                        </p>
                        <p className="text-[10px] text-slate-500 line-clamp-2 mt-1 leading-normal">
                          {acc.desc}
                        </p>
                      </div>

                      <div className="mt-2.5 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] font-bold text-blue-600">
                        <span>Klik untuk Masuk</span>
                        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveTab('form')}
                  className="w-full py-2 text-center text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  ← Kembali ke Form Login Manual
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer Info */}
      <footer className="p-4 sm:p-6 max-w-7xl w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400 border-t border-white/10 z-10">
        <p>© {new Date().getFullYear()} {schoolProfile.name || 'SMP MERDEKA 1'} • Sistem Informasi Manajemen Akademik</p>
        <p className="text-[11px]">Kurikulum Merdeka Fase D • v2.4.0 (Terverifikasi)</p>
      </footer>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white text-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 text-slate-800 font-bold text-sm">
                <HelpCircle className="w-5 h-5 text-blue-600" />
                <span>Bantuan Lupa Kata Sandi</span>
              </div>
              <button
                onClick={() => setShowForgotModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
              <p>
                Untuk menjaga keamanan data akademik sekolah, reset kata sandi dikelola secara tersentralisasi:
              </p>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="font-semibold text-slate-800 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-blue-600" />
                  <span>Untuk Guru & Karyawan (PTK):</span>
                </div>
                <p className="text-[11px] text-slate-500 pl-5">
                  Hubungi staf Tata Usaha atau Operator SIM Dapodik sekolah untuk melakukan reset password akun SIM PKB / SIAKAD.
                </p>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                <div className="font-semibold text-slate-800 flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Untuk Peserta Didik & Orang Tua:</span>
                </div>
                <p className="text-[11px] text-slate-500 pl-5">
                  Silakan konfirmasi ke Wali Kelas masing-masing dengan mencantumkan NISN dan Nama Lengkap siswa.
                </p>
              </div>

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-[11px]">
                <span className="font-bold">Password Default Demo:</span>
                <p className="mt-0.5 font-mono">admin123 / kepsek123 / walas123 / guru123 / tu123 / siswa123</p>
              </div>
            </div>

            <button
              onClick={() => setShowForgotModal(false)}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-colors"
            >
              Mengerti & Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
