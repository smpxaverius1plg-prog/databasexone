import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Subject } from '../../types';
import { BookOpen, Plus, Edit2, Trash2, Search, Filter, Clock, UserCheck } from 'lucide-react';
import { ConfirmDialog } from '../common/NotificationToast';

export const SubjectView: React.FC = () => {
  const {
    subjects,
    teachers,
    addSubject,
    updateSubject,
    deleteSubject,
    currentUser
  } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const [filterGroup, setFilterGroup] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Form
  const [code, setCode] = useState('MTK');
  const [name, setName] = useState('');
  const [group, setGroup] = useState<Subject['group']>('Kelompok A (Umum)');
  const [gradeLevel, setGradeLevel] = useState<Subject['gradeLevel']>('Semua Tingkat');
  const [weeklyHours, setWeeklyHours] = useState(4);
  const [defaultTeacherId, setDefaultTeacherId] = useState('');

  const canManage = currentUser.role === 'admin' || currentUser.role === 'kepala_sekolah';

  const handleOpenAdd = () => {
    setEditingId(null);
    setCode('');
    setName('');
    setGroup('Kelompok A (Umum)');
    setGradeLevel('Semua Tingkat');
    setWeeklyHours(3);
    setDefaultTeacherId(teachers[0]?.id || '');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (subj: Subject) => {
    setEditingId(subj.id);
    setCode(subj.code);
    setName(subj.name);
    setGroup(subj.group);
    setGradeLevel(subj.gradeLevel);
    setWeeklyHours(subj.weeklyHours);
    setDefaultTeacherId(subj.defaultTeacherId || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateSubject(editingId, {
        code,
        name,
        group,
        gradeLevel,
        phase: 'D',
        weeklyHours,
        defaultTeacherId,
        isActive: true
      });
    } else {
      addSubject({
        code,
        name,
        group,
        gradeLevel,
        phase: 'D',
        weeklyHours,
        defaultTeacherId,
        isActive: true
      });
    }
    setIsModalOpen(false);
  };

  const filteredSubjects = subjects.filter(s => {
    const matchGroup = filterGroup === 'all' || s.group === filterGroup;
    const term = (searchTerm || '').toLowerCase();
    const matchSearch = (s.name || '').toLowerCase().includes(term) ||
      (s.code || '').toLowerCase().includes(term);
    return matchGroup && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Master Mata Pelajaran</h2>
            <p className="text-xs text-slate-500">Struktur mata pelajaran Kurikulum Merdeka Fase D (Intrakurikuler & Muatan Lokal)</p>
          </div>
        </div>

        {canManage && (
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            Tambah Mata Pelajaran
          </button>
        )}
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="font-semibold text-slate-600">Kelompok:</span>
          <select
            value={filterGroup}
            onChange={(e) => setFilterGroup(e.target.value)}
            className="p-2 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Semua Kelompok Mapel</option>
            <option value="Kelompok A (Umum)">Kelompok A (Umum)</option>
            <option value="Kelompok B (Umum)">Kelompok B (Umum)</option>
            <option value="Muatan Lokal">Muatan Lokal</option>
            <option value="Pilihan">Mata Pelajaran Pilihan</option>
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari kode atau nama mapel..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200/80">
              <tr>
                <th className="p-3.5 pl-5">Kode</th>
                <th className="p-3.5">Nama Mata Pelajaran</th>
                <th className="p-3.5">Kelompok</th>
                <th className="p-3.5">Fase & Tingkat</th>
                <th className="p-3.5">Alokasi Waktu (JP)</th>
                <th className="p-3.5">Guru Pengampu Utama</th>
                {canManage && <th className="p-3.5 text-right pr-5">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredSubjects.map(subj => {
                const teacher = teachers.find(t => t.id === subj.defaultTeacherId);
                return (
                  <tr key={subj.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-3.5 pl-5 font-mono font-bold text-blue-700">{subj.code}</td>
                    <td className="p-3.5 font-bold text-slate-900">{subj.name}</td>
                    <td className="p-3.5">
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-medium text-[11px]">
                        {subj.group}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <span className="font-semibold text-slate-800">Fase {subj.phase}</span>
                      <span className="text-slate-400 ml-1">({subj.gradeLevel})</span>
                    </td>
                    <td className="p-3.5">
                      <div className="flex items-center gap-1 text-slate-700 font-bold">
                        <Clock className="w-3.5 h-3.5 text-blue-600" />
                        <span>{subj.weeklyHours} JP / Minggu</span>
                      </div>
                    </td>
                    <td className="p-3.5">
                      {teacher ? (
                        <div className="flex items-center gap-1.5 text-slate-800 font-medium">
                          <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{teacher.fullName}, {teacher.title}</span>
                        </div>
                      ) : (
                        <span className="text-slate-400 italic">Belum Diatur</span>
                      )}
                    </td>
                    {canManage && (
                      <td className="p-3.5 pr-5 text-right space-x-2">
                        <button
                          onClick={() => handleOpenEdit(subj)}
                          className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit Mapel"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTargetId(subj.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Hapus Mapel"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-4">
              {editingId ? 'Edit Mata Pelajaran' : 'Tambah Mata Pelajaran Baru'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Kode Mapel</label>
                  <input
                    type="text"
                    required
                    placeholder="MTK"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-mono font-bold uppercase"
                  />
                </div>
                <div className="col-span-2">
                  <label className="font-semibold text-slate-700 block mb-1">Nama Mata Pelajaran</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Matematika"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Kelompok</label>
                  <select
                    value={group}
                    onChange={(e) => setGroup(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  >
                    <option value="Kelompok A (Umum)">Kelompok A (Umum)</option>
                    <option value="Kelompok B (Umum)">Kelompok B (Umum)</option>
                    <option value="Muatan Lokal">Muatan Lokal</option>
                    <option value="Pilihan">Mata Pelajaran Pilihan</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Alokasi (JP/Minggu)</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={weeklyHours}
                    onChange={(e) => setWeeklyHours(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Guru Pengampu Utama</label>
                <select
                  value={defaultTeacherId}
                  onChange={(e) => setDefaultTeacherId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                >
                  <option value="">-- Pilih Guru Pengampu --</option>
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.fullName}, {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-sm"
                >
                  Simpan Mapel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="Hapus Mata Pelajaran?"
        message="Apakah Anda yakin ingin menghapus mata pelajaran ini dari daftar master kurikulum?"
        confirmLabel="Hapus Mapel"
        isDestructive={true}
        onConfirm={() => {
          if (deleteTargetId) {
            deleteSubject(deleteTargetId);
            setDeleteTargetId(null);
          }
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
