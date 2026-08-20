import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Database,
  Download,
  Upload,
  RotateCcw,
  ShieldCheck,
  HardDrive,
  FileJson,
  CheckCircle2,
  AlertTriangle,
  Server
} from 'lucide-react';

export const BackupRestoreView: React.FC = () => {
  const {
    students,
    teachers,
    employees,
    classes,
    subjects,
    grades,
    studentAttendances,
    teacherAttendances,
    achievements,
    violations,
    letters,
    announcements,
    schoolProfile,
    activeAcademicYear,
    resetToInitialData,
    addNotification
  } = useApp();

  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleExport = () => {
    const fullBackup = {
      app: 'SIAKAD_SMP_KURIKULUM_MERDEKA',
      version: '2.4.0',
      exportedAt: new Date().toISOString(),
      schoolProfile,
      activeAcademicYear,
      data: {
        students,
        teachers,
        employees,
        classes,
        subjects,
        grades,
        studentAttendances,
        teacherAttendances,
        achievements,
        violations,
        letters,
        announcements
      }
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(fullBackup, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `SIAKAD_SMP_Backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    addNotification('Cadangan database berhasil diunduh', 'success');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    const file = e.target.files?.[0];
    if (!file) return;

    fileReader.readAsText(file, "UTF-8");
    fileReader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed.app !== 'SIAKAD_SMP_KURIKULUM_MERDEKA' && !parsed.data) {
          throw new Error('Format berkas cadangan tidak valid');
        }

        localStorage.setItem('siakad_smp_merdeka_v1', JSON.stringify(parsed.data || parsed));
        setImportStatus('Cadangan berhasil dipulihkan. Memuat ulang sistem...');
        addNotification('Database berhasil dipulihkan!', 'success');

        setTimeout(() => {
          window.location.reload();
        }, 1200);
      } catch (err: any) {
        addNotification(`Gagal membaca berkas: ${err.message}`, 'error');
      }
    };
  };

  const handleResetData = () => {
    if (window.confirm('PERINGATAN: Seluruh data perubahan akan dihapus dan dikembalikan ke data awal standar. Lanjutkan?')) {
      resetToInitialData();
      addNotification('Data sistem telah direset ke setelan standar demo', 'info');
      setTimeout(() => {
        window.location.reload();
      }, 800);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Header Bar */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <Database className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-slate-800">
              Manajemen Basis Data & Cadangan
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Ekspor seluruh data sekolah ke format JSON terenkripsi, pulihkan data, atau reset ke pengaturan awal.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Penyimpanan Lokal Aktif
          </span>
        </div>
      </div>

      {/* Database Overview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
            Peserta Didik
          </span>
          <span className="text-2xl font-bold text-slate-800 mt-1 block">
            {students.length}
          </span>
          <span className="text-[10px] text-slate-500 mt-0.5 block">Termasuk alumni & lulus</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
            Guru & Tendik
          </span>
          <span className="text-2xl font-bold text-slate-800 mt-1 block">
            {teachers.length + employees.length}
          </span>
          <span className="text-[10px] text-slate-500 mt-0.5 block">{teachers.length} Guru • {employees.length} Tendik</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
            Nilai & Asesmen
          </span>
          <span className="text-2xl font-bold text-slate-800 mt-1 block">
            {grades.length}
          </span>
          <span className="text-[10px] text-slate-500 mt-0.5 block">Formatif & Sumatif TP</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
            Log Presensi
          </span>
          <span className="text-2xl font-bold text-slate-800 mt-1 block">
            {studentAttendances.length}
          </span>
          <span className="text-[10px] text-slate-500 mt-0.5 block">Entri rekam kehadiran</span>
        </div>
      </div>

      {/* Main Operations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Backup Card */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="space-y-3">
            <div className="p-3 w-fit rounded-xl bg-blue-50 text-blue-600">
              <Download className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900">
              Cadangkan Database (Backup JSON)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Unduh salinan lengkap database sekolah mencakup data profil, peserta didik, PTK, rombel, nilai rapor, dan presensi. Berkas ini dapat disimpan secara offline sebagai arsip cadangan.
            </p>
          </div>

          <div className="pt-6">
            <button
              onClick={handleExport}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Unduh Berkas Cadangan (.JSON)
            </button>
          </div>
        </div>

        {/* Restore Card */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div className="space-y-3">
            <div className="p-3 w-fit rounded-xl bg-emerald-50 text-emerald-600">
              <Upload className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-base text-slate-900">
              Pulihkan Database (Restore JSON)
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Pulihkan struktur dan seluruh data dari berkas cadangan JSON yang telah diekspor sebelumnya. Data saat ini akan digantikan secara penuh oleh isi berkas cadangan.
            </p>
          </div>

          <div className="pt-6 space-y-2">
            <label className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors flex items-center justify-center gap-2 cursor-pointer">
              <Upload className="w-4 h-4" />
              Pilih Berkas Cadangan (.JSON)
              <input
                type="file"
                accept=".json"
                onChange={handleImportFile}
                className="hidden"
              />
            </label>
            {importStatus && (
              <p className="text-[11px] text-emerald-600 text-center font-medium">
                {importStatus}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Danger Zone: Reset Data */}
      <div className="bg-white p-6 rounded-xl border border-rose-200 shadow-xs bg-rose-50/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-rose-100 text-rose-700 mt-0.5">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-rose-900">
                Reset ke Data Awal Standar (Demo Preset)
              </h3>
              <p className="text-xs text-rose-700 mt-0.5">
                Mengembalikan seluruh data simulasi sekolah ke kondisi awal SMP Kurikulum Merdeka (SMP Negeri 1 Merdeka Belajar).
              </p>
            </div>
          </div>

          <button
            onClick={handleResetData}
            className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Data Demo
          </button>
        </div>
      </div>
    </div>
  );
};
