import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Briefcase,
  Building2,
  BookOpen,
  CalendarCheck,
  Award,
  Calendar,
  Bell,
  ArrowUpRight,
  TrendingUp,
  UserCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  ChevronRight,
  ShieldAlert,
  ArrowRight,
  BookMarked
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

interface DashboardViewProps {
  onNavigate: (menuKey: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate }) => {
  const {
    students,
    teachers,
    employees,
    classes,
    subjects,
    studentAttendances,
    teacherAttendances,
    achievements,
    announcements,
    calendarItems,
    schoolProfile,
    activeAcademicYear,
    activeSemester,
    currentUser
  } = useApp();

  // Active students count
  const activeStudents = students.filter(s => s.status === 'Aktif');
  const maleStudents = activeStudents.filter(s => s.gender === 'L').length;
  const femaleStudents = activeStudents.filter(s => s.gender === 'P').length;

  // Attendance stats for today
  const todayStr = '2025-02-17';
  const todayStudentAtt = studentAttendances.filter(a => a.date === todayStr);

  const hadirCount = todayStudentAtt.filter(a => a.status === 'Hadir').length || Math.max(0, activeStudents.length - 2);
  const sakitCount = todayStudentAtt.filter(a => a.status === 'Sakit').length || 1;
  const izinCount = todayStudentAtt.filter(a => a.status === 'Izin').length || 1;
  const alpaCount = todayStudentAtt.filter(a => a.status === 'Alpa').length || 0;
  const totalCount = activeStudents.length || 1;
  const attendanceRate = Math.round((hadirCount / totalCount) * 100);

  const activeTeachers = teachers.filter(t => t.isActive);
  const todayTeacherAtt = teacherAttendances.filter(a => a.date === todayStr && a.staffType === 'Guru');
  const guruHadirCount = todayTeacherAtt.filter(a => a.status === 'Hadir').length || activeTeachers.length;

  // Chart 1: Students per Class
  const classDistributionData = classes.map(cls => {
    const count = activeStudents.filter(s => s.classId === cls.id).length;
    const l = activeStudents.filter(s => s.classId === cls.id && s.gender === 'L').length;
    const p = activeStudents.filter(s => s.classId === cls.id && s.gender === 'P').length;
    return {
      name: cls.name,
      Tingkat: cls.gradeLevel,
      Jumlah: count,
      LakiLaki: l,
      Perempuan: p
    };
  });

  // Gender Chart
  const genderData = [
    { name: 'Laki-Laki', value: maleStudents, color: '#3b82f6' },
    { name: 'Perempuan', value: femaleStudents, color: '#ec4899' }
  ];

  return (
    <div className="space-y-6 pb-6">
      {/* Top 4 Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Siswa Aktif */}
        <div
          onClick={() => onNavigate('siswa')}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-sm cursor-pointer transition-all flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
              Total Siswa Aktif
            </span>
            <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
              Fase D
            </span>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-bold text-slate-800 tracking-tight">
              {activeStudents.length}
            </span>
            <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
              <span className="font-semibold text-blue-600">{maleStudents} L</span>
              <span>•</span>
              <span className="font-semibold text-pink-600">{femaleStudents} P</span>
              <span>•</span>
              <span>{classes.length} Rombel</span>
            </div>
          </div>
        </div>

        {/* Card 2: Tenaga Pendidik (Guru) */}
        <div
          onClick={() => onNavigate('guru')}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-sm cursor-pointer transition-all flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
              Tenaga Pendidik
            </span>
            <span className="text-xs text-blue-600 font-bold bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
              Guru
            </span>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-bold text-slate-800 tracking-tight">
              {activeTeachers.length}
            </span>
            <p className="text-xs text-emerald-600 font-medium mt-1 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {guruHadirCount} Guru Hadir Hari Ini
            </p>
          </div>
        </div>

        {/* Card 3: Tenaga Kependidikan */}
        <div
          onClick={() => onNavigate('karyawan')}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-sm cursor-pointer transition-all flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
              Kependidikan & TU
            </span>
            <span className="text-xs text-slate-600 font-bold bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
              Staff
            </span>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-bold text-slate-800 tracking-tight">
              {employees.length}
            </span>
            <p className="text-xs text-slate-500 mt-1">
              Operator, Tata Usaha & Staf
            </p>
          </div>
        </div>

        {/* Card 4: Rata-rata Kehadiran Hari Ini */}
        <div
          onClick={() => onNavigate('absensi_siswa')}
          className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-sm cursor-pointer transition-all flex flex-col justify-between group"
        >
          <div className="flex items-center justify-between">
            <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
              Kehadiran Hari Ini
            </span>
            <span className="text-xs text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
              {attendanceRate}%
            </span>
          </div>
          <div className="mt-3">
            <span className="text-3xl font-bold text-slate-800 tracking-tight">
              {hadirCount} <span className="text-sm font-normal text-slate-500">/ {activeStudents.length}</span>
            </span>
            <p className="text-xs text-slate-500 mt-1">
              Sakit ({sakitCount}) • Izin ({izinCount}) • Alpa ({alpaCount})
            </p>
          </div>
        </div>
      </div>

      {/* Main Section: Left (Charts & Attendance) + Right (Agenda & Announcements) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Card: Presensi & Kehadiran Siswa Hari Ini Detail */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="font-bold text-base text-slate-800 tracking-tight">
                  Status Presensi Siswa Hari Ini
                </h3>
                <p className="text-xs text-slate-500">
                  Data kehadiran terintegrasi per 17 Februari 2025 • Fase D (Kelas VII - IX)
                </p>
              </div>
              <button
                onClick={() => onNavigate('absensi_siswa')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                Detail Presensi
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              {/* Circular Gauge */}
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="w-14 h-14 rounded-full border-4 border-emerald-500 flex items-center justify-center font-bold text-lg text-emerald-600 bg-white shrink-0">
                  {attendanceRate}%
                </div>
                <div>
                  <span className="text-xs text-slate-400 block font-medium">Tingkat Hadir</span>
                  <span className="text-sm font-bold text-slate-800">
                    {hadirCount} dari {activeStudents.length} Siswa
                  </span>
                </div>
              </div>

              {/* Linear Breakdown Bars */}
              <div className="md:col-span-2 space-y-2.5">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 font-medium">Sakit & Izin ({sakitCount + izinCount} Siswa)</span>
                    <span className="font-semibold text-slate-700">
                      {Math.round(((sakitCount + izinCount) / totalCount) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-amber-400 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, Math.round(((sakitCount + izinCount) / totalCount) * 100))}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600 font-medium">Tanpa Keterangan / Alpa ({alpaCount} Siswa)</span>
                    <span className="font-semibold text-slate-700">
                      {Math.round((alpaCount / totalCount) * 100)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-rose-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, Math.round((alpaCount / totalCount) * 100))}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Class Breakdown Table */}
            <div className="mt-5 pt-4 border-t border-slate-100">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2.5">
                Rekap per Rombongan Belajar
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {classes.slice(0, 6).map(cls => {
                  const classStudents = activeStudents.filter(s => s.classId === cls.id);
                  return (
                    <div
                      key={cls.id}
                      onClick={() => onNavigate('absensi_siswa')}
                      className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 hover:bg-blue-50/50 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-800">{cls.name}</span>
                        <span className="text-[11px] font-semibold text-emerald-600">100%</span>
                      </div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        {classStudents.length} Siswa Terdaftar
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Card: Distribusi Siswa per Kelas */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-bold text-base text-slate-800 tracking-tight">
                  Distribusi Siswa per Kelas
                </h3>
                <p className="text-xs text-slate-500">
                  Rombongan Belajar Kelas VII, VIII, dan IX (Fase D)
                </p>
              </div>
              <button
                onClick={() => onNavigate('kelas')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                Kelola Kelas
              </button>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={classDistributionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', border: 'none', color: '#fff', fontSize: '12px' }}
                  />
                  <Bar dataKey="Jumlah" fill="#2563eb" radius={[4, 4, 0, 0]} name="Total Siswa" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column (Span 1): Agenda & Announcement Box */}
        <div className="space-y-6">
          {/* Announcement Card (Deep Blue Theme) */}
          <div className="bg-blue-900 p-6 rounded-2xl text-white shadow-md flex flex-col gap-2 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-48 h-48 bg-blue-600/20 rounded-full blur-2xl pointer-events-none" />
            <div className="relative z-10 space-y-2">
              <div className="bg-blue-800 text-blue-200 text-xs font-bold px-2 py-0.5 rounded w-fit uppercase tracking-wider">
                Kurikulum Merdeka
              </div>
              <h4 className="font-bold text-base leading-snug text-white">
                Implementasi Fase D SMP
              </h4>
              <p className="text-xs text-blue-100 leading-relaxed">
                Penilaian formatif & sumatif terintegrasi dengan rapor Capaian Pembelajaran (CP) dan Tujuan Pembelajaran (TP).
              </p>
              <div className="pt-2 flex flex-wrap gap-2">
                <button
                  onClick={() => onNavigate('rapor')}
                  className="px-3 py-1.5 bg-white text-blue-900 font-bold text-xs rounded-lg hover:bg-blue-50 transition-colors shadow-xs"
                >
                  Buka Rapor
                </button>
                <button
                  onClick={() => onNavigate('nilai')}
                  className="px-3 py-1.5 bg-blue-800/80 hover:bg-blue-800 text-white font-medium text-xs rounded-lg transition-colors"
                >
                  Input Nilai
                </button>
              </div>
            </div>
          </div>

          {/* Agenda Sekolah Card */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wider">
                Agenda Sekolah
              </h3>
              <button
                onClick={() => onNavigate('kalender')}
                className="text-xs text-blue-600 font-semibold hover:underline"
              >
                Lihat Kalender
              </button>
            </div>

            <div className="space-y-3">
              {calendarItems.slice(0, 4).map((item, idx) => {
                const borderColors = ['border-blue-500', 'border-emerald-500', 'border-amber-500', 'border-slate-300'];
                const bColor = borderColors[idx % borderColors.length];
                return (
                  <div
                    key={item.id}
                    className={`border-l-2 ${bColor} bg-slate-50/70 p-3 rounded-r-lg hover:bg-slate-100/70 transition-colors`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-500 font-mono">
                        {item.startDate}
                      </span>
                      <span className="text-[9px] bg-white border border-slate-200 text-slate-600 px-1.5 py-0.2 rounded font-medium">
                        {item.category}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-slate-800 block mt-1 line-clamp-1">
                      {item.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pengumuman Terbaru List */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wider">
                Pengumuman Sekolah
              </h3>
              <button
                onClick={() => onNavigate('pengumuman')}
                className="text-xs text-blue-600 font-semibold hover:underline"
              >
                Semua
              </button>
            </div>

            <div className="space-y-3">
              {announcements.slice(0, 3).map(anc => (
                <div
                  key={anc.id}
                  className="p-3 rounded-lg bg-slate-50 border border-slate-100 hover:bg-blue-50/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                      {anc.targetRole}
                    </span>
                    <span className="text-[10px] text-slate-400">{anc.date}</span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 mt-1.5 line-clamp-1">{anc.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{anc.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Prestasi Siswa Terkini */}
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <h3 className="font-bold text-sm text-slate-800 uppercase tracking-wider">
                Prestasi Siswa Terbaru
              </h3>
              <button
                onClick={() => onNavigate('prestasi')}
                className="text-xs text-blue-600 font-semibold hover:underline"
              >
                Lihat
              </button>
            </div>

            <div className="space-y-2.5">
              {achievements.slice(0, 3).map(ach => {
                const std = students.find(s => s.id === ach.studentId);
                return (
                  <div key={ach.id} className="p-2.5 rounded-lg bg-amber-50/50 border border-amber-200/50">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-bold text-amber-800 bg-amber-100 px-1.5 py-0.2 rounded">
                        {ach.rank}
                      </span>
                      <span className="text-slate-400">{ach.level}</span>
                    </div>
                    <p className="text-xs font-bold text-slate-800 mt-1 line-clamp-1">{ach.title}</p>
                    <p className="text-[11px] text-slate-600 mt-0.5 truncate">
                      {std?.fullName || 'Peserta Didik'}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
