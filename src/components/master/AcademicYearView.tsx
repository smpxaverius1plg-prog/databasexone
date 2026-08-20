import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AcademicYear } from '../../types';
import {
  BookMarked,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Calendar,
  Sparkles,
  Clock,
  ArrowRight,
  ShieldCheck,
  Layers
} from 'lucide-react';

export const AcademicYearView: React.FC = () => {
  const {
    academicYears,
    classes,
    students,
    addAcademicYear,
    updateAcademicYear,
    deleteAcademicYear,
    setActiveAcademicYear,
    currentUser,
    addNotification,
    logActivity
  } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState('2025/2026');
  const [semester, setSemester] = useState<'Ganjil' | 'Genap'>('Ganjil');
  const [startDate, setStartDate] = useState('2025-07-14');
  const [endDate, setEndDate] = useState('2025-12-19');
  const [isActive, setIsActive] = useState(false);

  const canManage = currentUser.role === 'admin' || currentUser.role === 'kepala_sekolah';
  const currentActive = academicYears.find(ay => ay.isActive) || academicYears[0];

  const handleOpenAdd = (presetName?: string, presetSemester?: 'Ganjil' | 'Genap') => {
    setEditingId(null);
    setName(presetName || '2025/2026');
    setSemester(presetSemester || 'Ganjil');
    if (presetSemester === 'Genap') {
      setStartDate('2026-01-05');
      setEndDate('2026-06-20');
    } else {
      setStartDate('2025-07-14');
      setEndDate('2025-12-19');
    }
    setIsActive(false);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (ay: AcademicYear) => {
    setEditingId(ay.id);
    setName(ay.name);
    setSemester(ay.semester);
    setStartDate(ay.startDate);
    setEndDate(ay.endDate);
    setIsActive(ay.isActive);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      addNotification('Tahun pelajaran wajib diisi', 'warning');
      return;
    }

    if (editingId) {
      updateAcademicYear(editingId, { name, semester, startDate, endDate, isActive });
      logActivity('Ubah TP', 'Tahun Pelajaran', `Mengubah periode ${name} ${semester}`);
      addNotification(`Tahun pelajaran ${name} (${semester}) berhasil diperbarui`, 'success');
    } else {
      addAcademicYear({ name, semester, startDate, endDate, isActive });
      logActivity('Tambah TP', 'Tahun Pelajaran', `Menambahkan periode ${name} ${semester}`);
      addNotification(`Tahun pelajaran ${name} (${semester}) baru berhasil ditambahkan`, 'success');
    }
    setIsModalOpen(false);
  };

  const handleActivate = (id: string, ayName: string, aySemester: string) => {
    setActiveAcademicYear(id);
    logActivity('Aktivasi TP', 'Tahun Pelajaran', `Mengaktifkan periode ${ayName} ${aySemester}`);
    addNotification(`Tahun Pelajaran ${ayName} Semester ${aySemester} sekarang AKTIF`, 'success');
  };

  const handleDelete = (id: string, ayName: string, aySemester: string) => {
    if (window.confirm(`Hapus periode ${ayName} ${aySemester}?`)) {
      deleteAcademicYear(id);
      logActivity('Hapus TP', 'Tahun Pelajaran', `Menghapus periode ${ayName} ${aySemester}`);
      addNotification(`Tahun Pelajaran ${ayName} ${aySemester} telah dihapus`, 'info');
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
            <BookMarked className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Tahun Pelajaran & Semester Akademik
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Kelola kalender periode tahun ajaran Kurikulum Merdeka. Sistem menerapkan 1 periode aktif sebagai acuan pembelajaran & rapor.
            </p>
          </div>
        </div>

        {canManage && (
          <button
            onClick={() => handleOpenAdd()}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            Tambah Tahun Pelajaran
          </button>
        )}
      </div>

      {/* Active Academic Year Highlight Card */}
      {currentActive && (
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-6 text-white shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-xs font-bold tracking-wide text-white">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              PERIODE AKADEMIK AKTIF SAAT INI
            </div>
            <h3 className="text-2xl font-black tracking-tight">
              Tahun Pelajaran {currentActive.name} • Semester {currentActive.semester}
            </h3>
            <p className="text-xs text-blue-100 flex items-center gap-2 font-mono">
              <Calendar className="w-3.5 h-3.5" />
              Periode Efektif: {currentActive.startDate} s.d. {currentActive.endDate}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-lg border border-white/20 text-center">
              <span className="text-[10px] uppercase font-bold text-blue-200 block">Total Kelas Aktif</span>
              <span className="text-xl font-bold text-white block mt-0.5">{classes.length} Rombel</span>
            </div>
            <div className="bg-white/10 backdrop-blur-xs p-3.5 rounded-lg border border-white/20 text-center">
              <span className="text-[10px] uppercase font-bold text-blue-200 block">Peserta Didik</span>
              <span className="text-xl font-bold text-white block mt-0.5">{students.filter(s => s.status === 'Aktif').length} Siswa</span>
            </div>
          </div>
        </div>
      )}

      {/* Quick Add Presets Bar */}
      {canManage && (
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Tambah Cepat Periode Baru:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => handleOpenAdd('2025/2026', 'Ganjil')}
              className="px-3 py-1.5 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 transition-colors"
            >
              + 2025/2026 Ganjil
            </button>
            <button
              onClick={() => handleOpenAdd('2025/2026', 'Genap')}
              className="px-3 py-1.5 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 transition-colors"
            >
              + 2025/2026 Genap
            </button>
            <button
              onClick={() => handleOpenAdd('2026/2027', 'Ganjil')}
              className="px-3 py-1.5 bg-slate-50 hover:bg-blue-50 hover:text-blue-700 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 transition-colors"
            >
              + 2026/2027 Ganjil
            </button>
          </div>
        </div>
      )}

      {/* Academic Years Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800">Daftar Tahun Pelajaran</h3>
          <span className="text-xs text-slate-500 font-medium">
            {academicYears.length} Periode Terdaftar
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Tahun Pelajaran</th>
                <th className="px-4 py-3">Semester</th>
                <th className="px-4 py-3">Rentang Tanggal Efektif</th>
                <th className="px-4 py-3 text-center">Status Sistem</th>
                {canManage && <th className="px-5 py-3 text-right">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {academicYears.map((ay) => (
                <tr key={ay.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-4 font-bold text-slate-900 text-sm">
                    {ay.name}
                  </td>
                  <td className="px-4 py-4">
                    <span className={`px-2.5 py-1 rounded-full font-bold text-[11px] ${
                      ay.semester === 'Ganjil'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-blue-50 text-blue-700 border border-blue-200'
                    }`}>
                      Semester {ay.semester}
                    </span>
                  </td>
                  <td className="px-4 py-4 font-mono text-slate-600 text-xs">
                    {ay.startDate} s.d. {ay.endDate}
                  </td>
                  <td className="px-4 py-4 text-center">
                    {ay.isActive ? (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold rounded-full text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Aktif Saat Ini
                      </span>
                    ) : (
                      canManage && (
                        <button
                          onClick={() => handleActivate(ay.id, ay.name, ay.semester)}
                          className="px-3 py-1 bg-slate-100 hover:bg-emerald-600 hover:text-white text-slate-700 rounded-lg text-xs font-semibold transition-colors"
                        >
                          Set Aktif
                        </button>
                      )
                    )}
                  </td>
                  {canManage && (
                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => handleOpenEdit(ay)}
                          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="Edit Periode"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        {!ay.isActive && (
                          <button
                            onClick={() => handleDelete(ay.id, ay.name, ay.semester)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                            title="Hapus Periode"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add / Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">
              {editingId ? 'Edit Tahun Pelajaran' : 'Tambah Tahun Pelajaran Baru'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  Tahun Pelajaran <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 2025/2026"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 font-semibold text-slate-900"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Semester</label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value as any)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 font-medium text-slate-800"
                >
                  <option value="Ganjil">Semester Ganjil</option>
                  <option value="Genap">Semester Genap</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Tanggal Mulai</label>
                  <input
                    type="date"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Tanggal Berakhir</label>
                  <input
                    type="date"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full p-2.5 rounded-lg border border-slate-200"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 rounded text-blue-600 border-slate-300"
                />
                <label htmlFor="isActive" className="font-semibold text-slate-700 cursor-pointer">
                  Jadikan periode ini sebagai tahun pelajaran aktif
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg font-semibold hover:bg-slate-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold shadow-xs transition-colors"
                >
                  {editingId ? 'Simpan Perubahan' : 'Tambah Periode'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
