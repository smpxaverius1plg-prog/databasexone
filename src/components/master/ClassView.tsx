import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ClassRoom } from '../../types';
import { Building2, Plus, Edit2, Trash2, Users, Search, Filter, Shield } from 'lucide-react';
import { ConfirmDialog } from '../common/NotificationToast';

export const ClassView: React.FC = () => {
  const {
    classes,
    teachers,
    students,
    addClass,
    updateClass,
    deleteClass,
    selectedAcademicYearId,
    activeSemester,
    currentUser
  } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Filters
  const [filterGrade, setFilterGrade] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Form states
  const [name, setName] = useState('VII-C');
  const [gradeLevel, setGradeLevel] = useState<'VII' | 'VIII' | 'IX'>('VII');
  const [homeroomTeacherId, setHomeroomTeacherId] = useState('');
  const [roomNumber, setRoomNumber] = useState('R-103');
  const [capacity, setCapacity] = useState(32);

  const canManage = currentUser.role === 'admin' || currentUser.role === 'kepala_sekolah';

  const handleOpenAdd = () => {
    setEditingId(null);
    setName('');
    setGradeLevel('VII');
    setHomeroomTeacherId(teachers[0]?.id || '');
    setRoomNumber('');
    setCapacity(32);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cls: ClassRoom) => {
    setEditingId(cls.id);
    setName(cls.name);
    setGradeLevel(cls.gradeLevel);
    setHomeroomTeacherId(cls.homeroomTeacherId);
    setRoomNumber(cls.roomNumber);
    setCapacity(cls.capacity);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateClass(editingId, {
        name,
        gradeLevel,
        homeroomTeacherId,
        roomNumber,
        capacity,
        phase: 'D',
        academicYearId: selectedAcademicYearId,
        semester: activeSemester,
        isActive: true
      });
    } else {
      addClass({
        name,
        gradeLevel,
        phase: 'D',
        homeroomTeacherId,
        roomNumber,
        capacity,
        academicYearId: selectedAcademicYearId,
        semester: activeSemester,
        isActive: true
      });
    }
    setIsModalOpen(false);
  };

  const filteredClasses = classes.filter(cls => {
    const matchGrade = filterGrade === 'all' || cls.gradeLevel === filterGrade;
    const term = (searchTerm || '').toLowerCase();
    const matchSearch = (cls.name || '').toLowerCase().includes(term) ||
      (cls.roomNumber || '').toLowerCase().includes(term);
    return matchGrade && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Kelas & Rombongan Belajar</h2>
            <p className="text-xs text-slate-500">Struktur kelas Fase D Kurikulum Merdeka (Tingkat VII, VIII, IX) beserta Wali Kelas</p>
          </div>
        </div>

        {canManage && (
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            Tambah Kelas Baru
          </button>
        )}
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="font-semibold text-slate-600">Tingkat Kelas:</span>
          <select
            value={filterGrade}
            onChange={(e) => setFilterGrade(e.target.value)}
            className="p-2 border border-slate-200 rounded-xl font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">Semua Tingkat (VII, VIII, IX)</option>
            <option value="VII">Kelas VII (Tujuh)</option>
            <option value="VIII">Kelas VIII (Delapan)</option>
            <option value="IX">Kelas IX (Sembilan)</option>
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama kelas atau ruangan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Grid of Classes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredClasses.map(cls => {
          const teacher = teachers.find(t => t.id === cls.homeroomTeacherId);
          const studentCount = students.filter(s => s.classId === cls.id && s.status === 'Aktif').length;
          const maleCount = students.filter(s => s.classId === cls.id && s.status === 'Aktif' && s.gender === 'L').length;
          const femaleCount = students.filter(s => s.classId === cls.id && s.status === 'Aktif' && s.gender === 'P').length;

          return (
            <div
              key={cls.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-extrabold text-lg shadow-md shadow-blue-500/20">
                      {cls.name}
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">{cls.name}</h3>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.2 rounded-full">
                          Tingkat {cls.gradeLevel}
                        </span>
                        <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.2 rounded-full">
                          Fase D
                        </span>
                      </div>
                    </div>
                  </div>

                  {canManage && (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEdit(cls)}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit Kelas"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTargetId(cls.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Hapus Kelas"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-4 border-t border-slate-100 space-y-2.5 text-xs">
                  <div>
                    <span className="text-[11px] text-slate-400 block font-medium">Wali Kelas:</span>
                    <span className="font-bold text-slate-800 flex items-center gap-1.5 mt-0.5">
                      <Shield className="w-3.5 h-3.5 text-blue-600" />
                      {teacher ? `${teacher.fullName}, ${teacher.title}` : 'Belum Ditentukan'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-slate-600">
                    <div>
                      <span className="text-[11px] text-slate-400 block">Ruangan:</span>
                      <span className="font-semibold text-slate-800">{cls.roomNumber || '-'}</span>
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 block">Kapasitas:</span>
                      <span className="font-semibold text-slate-800">{cls.capacity} Siswa</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Progress and Count */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-slate-700">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span className="font-bold">{studentCount}</span>
                  <span className="text-slate-400">/ {cls.capacity} Siswa</span>
                </div>
                <div className="flex items-center gap-2 text-[10px]">
                  <span className="text-blue-600 font-bold">{maleCount} L</span>
                  <span>•</span>
                  <span className="text-pink-600 font-bold">{femaleCount} P</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-4">
              {editingId ? 'Edit Data Kelas' : 'Tambah Rombel Kelas Baru'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Nama Kelas</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: VII-A"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-bold uppercase"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Tingkat</label>
                  <select
                    value={gradeLevel}
                    onChange={(e) => setGradeLevel(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                  >
                    <option value="VII">Kelas VII (Tujuh)</option>
                    <option value="VIII">Kelas VIII (Delapan)</option>
                    <option value="IX">Kelas IX (Sembilan)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Wali Kelas</label>
                <select
                  value={homeroomTeacherId}
                  onChange={(e) => setHomeroomTeacherId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                >
                  <option value="">-- Pilih Guru Wali Kelas --</option>
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>
                      {t.fullName}, {t.title} ({t.position})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Nomor Ruangan</label>
                  <input
                    type="text"
                    placeholder="Contoh: R-101"
                    value={roomNumber}
                    onChange={(e) => setRoomNumber(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Kapasitas Maksimal</label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={capacity}
                    onChange={(e) => setCapacity(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                  />
                </div>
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
                  Simpan Kelas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="Hapus Kelas?"
        message="Apakah Anda yakin ingin menghapus rombel kelas ini? Pastikan tidak ada siswa yang masih terdaftar di dalam kelas ini."
        confirmLabel="Hapus Kelas"
        isDestructive={true}
        onConfirm={() => {
          if (deleteTargetId) {
            deleteClass(deleteTargetId);
            setDeleteTargetId(null);
          }
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
