import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileText,
  Download,
  Users,
  Briefcase,
  Layers,
  GraduationCap,
  CalendarCheck,
  Award,
  ShieldAlert,
  Printer
} from 'lucide-react';
import { exportToExcel } from '../../utils/excelExport';

export const ReportRecapView: React.FC = () => {
  const {
    students,
    teachers,
    employees,
    classes,
    subjects,
    grades,
    studentAttendances,
    achievements,
    violations,
    schoolProfile,
    showToast
  } = useApp();

  const activeStudents = students.filter(s => s.status === 'Aktif');
  const maleStudents = activeStudents.filter(s => s.gender === 'L').length;
  const femaleStudents = activeStudents.filter(s => s.gender === 'P').length;

  const grade7 = activeStudents.filter(s => classes.find(c => c.id === s.classId)?.gradeLevel === 'VII').length;
  const grade8 = activeStudents.filter(s => classes.find(c => c.id === s.classId)?.gradeLevel === 'VIII').length;
  const grade9 = activeStudents.filter(s => classes.find(c => c.id === s.classId)?.gradeLevel === 'IX').length;

  const handleExportFullRecap = () => {
    const recapData = [
      { 'Indikator / Kategori': 'Total Peserta Didik Aktif', 'Jumlah / Nilai': activeStudents.length, 'Satuan': 'Siswa' },
      { 'Indikator / Kategori': 'Peserta Didik Laki-Laki (L)', 'Jumlah / Nilai': maleStudents, 'Satuan': 'Siswa' },
      { 'Indikator / Kategori': 'Peserta Didik Perempuan (P)', 'Jumlah / Nilai': femaleStudents, 'Satuan': 'Siswa' },
      { 'Indikator / Kategori': 'Siswa Tingkat VII (Fase D Awal)', 'Jumlah / Nilai': grade7, 'Satuan': 'Siswa' },
      { 'Indikator / Kategori': 'Siswa Tingkat VIII', 'Jumlah / Nilai': grade8, 'Satuan': 'Siswa' },
      { 'Indikator / Kategori': 'Siswa Tingkat IX (Fase D Akhir)', 'Jumlah / Nilai': grade9, 'Satuan': 'Siswa' },
      { 'Indikator / Kategori': 'Total Tenaga Pendidik (Guru)', 'Jumlah / Nilai': teachers.length, 'Satuan': 'Guru' },
      { 'Indikator / Kategori': 'Guru Bersertifikat Pendidik (Gr.)', 'Jumlah / Nilai': teachers.filter(t => t.isCertified).length, 'Satuan': 'Guru' },
      { 'Indikator / Kategori': 'Tenaga Kependidikan / Tendik', 'Jumlah / Nilai': employees.length, 'Satuan': 'Staf' },
      { 'Indikator / Kategori': 'Rombongan Belajar (Rombel)', 'Jumlah / Nilai': classes.length, 'Satuan': 'Kelas' },
      { 'Indikator / Kategori': 'Mata Pelajaran Kurikulum Merdeka', 'Jumlah / Nilai': subjects.length, 'Satuan': 'Mapel' },
      { 'Indikator / Kategori': 'Total Prestasi Kejuaraan Tercatat', 'Jumlah / Nilai': achievements.length, 'Satuan': 'Prestasi' },
      { 'Indikator / Kategori': 'Catatan Pelanggaran Kedisiplinan', 'Jumlah / Nilai': violations.length, 'Satuan': 'Kasus' },
      { 'Indikator / Kategori': 'Rasio Guru terhadap Siswa', 'Jumlah / Nilai': `1 : ${Math.round(activeStudents.length / (teachers.length || 1))}`, 'Satuan': 'Rasio' }
    ];

    exportToExcel(recapData, `Rekapitulasi_Data_Pokok_SMP_${new Date().toISOString().split('T')[0]}`);
    showToast('Rekapitulasi laporan pokok sekolah berhasil diekspor!', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
            <FileText className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Laporan & Rekapitulasi Eksekutif Sekolah</h2>
            <p className="text-xs text-slate-500">Ringkasan statistik data pokok pendidikan untuk Kepala Sekolah, Pengawas & Dinas Pendidikan</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-all"
          >
            <Printer className="w-4 h-4" />
            Cetak Laporan
          </button>
          <button
            onClick={handleExportFullRecap}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
          >
            <Download className="w-4 h-4" />
            Export Rekap Excel
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-xs text-slate-500 font-medium">Total Siswa Aktif</span>
          <div className="text-2xl font-black text-slate-900">{activeStudents.length}</div>
          <span className="text-[10px] text-blue-600 font-semibold">{maleStudents} Laki-Laki • {femaleStudents} Perempuan</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-xs text-slate-500 font-medium">Total Pendidik (PTK)</span>
          <div className="text-2xl font-black text-slate-900">{teachers.length}</div>
          <span className="text-[10px] text-emerald-600 font-semibold">{teachers.filter(t => t.isCertified).length} Bersertifikasi</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-xs text-slate-500 font-medium">Rombongan Belajar</span>
          <div className="text-2xl font-black text-slate-900">{classes.length}</div>
          <span className="text-[10px] text-purple-600 font-semibold">Tingkat VII, VIII, IX</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-1">
          <span className="text-xs text-slate-500 font-medium">Rasio Guru - Murid</span>
          <div className="text-2xl font-black text-blue-700">1 : {Math.round(activeStudents.length / (teachers.length || 1))}</div>
          <span className="text-[10px] text-slate-400 font-semibold">Standar Ideal Kemendikbud</span>
        </div>
      </div>

      {/* Detailed Tables Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Table 1: Rombel Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
            <h3 className="font-bold text-xs text-slate-800 flex items-center gap-2">
              <Layers className="w-4 h-4 text-blue-600" />
              Rekapitulasi per Rombongan Belajar (Fase D)
            </h3>
          </div>
          <div className="p-4">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-slate-200 text-slate-500 font-bold">
                <tr>
                  <th className="pb-2">Rombel</th>
                  <th className="pb-2">Tingkat</th>
                  <th className="pb-2 text-center">Wali Kelas</th>
                  <th className="pb-2 text-right">Jumlah Siswa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {classes.map(c => {
                  const teacher = teachers.find(t => t.id === c.homeroomTeacherId);
                  const count = students.filter(s => s.classId === c.id && s.status === 'Aktif').length;
                  return (
                    <tr key={c.id} className="py-2">
                      <td className="py-2.5 font-bold text-slate-900">{c.name}</td>
                      <td className="py-2.5 font-semibold text-blue-700">Tingkat {c.gradeLevel}</td>
                      <td className="py-2.5 text-center text-[11px] text-slate-600 truncate max-w-[120px]">
                        {teacher?.fullName || '-'}
                      </td>
                      <td className="py-2.5 text-right font-black text-slate-800">{count} Siswa</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Table 2: Kepegawaian & Tendik */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
          <div className="p-4 bg-slate-50 border-b border-slate-200/80 flex items-center justify-between">
            <h3 className="font-bold text-xs text-slate-800 flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-emerald-600" />
              Statistik Kepegawaian (PTK & Tendik)
            </h3>
          </div>
          <div className="p-4 space-y-3 text-xs">
            <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl">
              <span className="font-medium text-slate-700">Guru Status Pegawai Negeri Sipil (PNS)</span>
              <span className="font-bold text-slate-900">{teachers.filter(t => t.employmentStatus === 'PNS').length} Orang</span>
            </div>
            <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl">
              <span className="font-medium text-slate-700">Guru Pegawai Pemerintah dg PK (PPPK)</span>
              <span className="font-bold text-slate-900">{teachers.filter(t => t.employmentStatus === 'PPPK').length} Orang</span>
            </div>
            <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl">
              <span className="font-medium text-slate-700">Guru Honorer / GTT</span>
              <span className="font-bold text-slate-900">{teachers.filter(t => t.employmentStatus === 'Honorer').length} Orang</span>
            </div>
            <div className="flex justify-between items-center p-2.5 bg-slate-50 rounded-xl">
              <span className="font-medium text-slate-700">Tenaga Kependidikan / Administrasi</span>
              <span className="font-bold text-slate-900">{employees.length} Orang</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
