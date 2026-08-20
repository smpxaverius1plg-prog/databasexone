import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Achievement } from '../../types';
import { Award, Plus, Search, Filter, Trash2, Edit2, Download, Calendar } from 'lucide-react';
import { exportToExcel } from '../../utils/excelExport';
import { ConfirmDialog } from '../common/NotificationToast';

export const AchievementView: React.FC = () => {
  const {
    achievements,
    students,
    addAchievement,
    deleteAchievement,
    currentUser,
    showToast
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterLevel, setFilterLevel] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Form State
  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<Achievement['category']>('Akademik');
  const [level, setLevel] = useState<Achievement['level']>('Kota/Kabupaten');
  const [rank, setRank] = useState('Juara 1');
  const [organizer, setOrganizer] = useState('Dinas Pendidikan');
  const [date, setDate] = useState('2025-01-20');
  const [description, setDescription] = useState('');

  const canManage = currentUser.role === 'admin' || currentUser.role === 'guru' || currentUser.role === 'tata_usaha' || currentUser.role === 'kepala_sekolah';

  const handleOpenAdd = () => {
    setTitle('');
    setCategory('Akademik');
    setLevel('Kota/Kabupaten');
    setRank('Juara 1');
    setOrganizer('Dinas Pendidikan & Kebudayaan');
    setDate('2025-01-20');
    setDescription('');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAchievement({
      studentId,
      title,
      category,
      level,
      rank,
      organizer,
      date,
      description
    });
    setIsModalOpen(false);
  };

  const handleExport = () => {
    const data = filtered.map(a => {
      const st = students.find(s => s.id === a.studentId);
      return {
        'Nama Siswa': st?.fullName || '-',
        'NISN': st?.nisn || '-',
        'Nama Kejuaraan / Prestasi': a.title,
        'Peringkat': a.rank,
        'Kategori': a.category,
        'Tingkat': a.level,
        'Penyelenggara': a.organizer,
        'Tanggal': a.date
      };
    });
    exportToExcel(data, `Prestasi_Siswa_SMP_${new Date().toISOString().split('T')[0]}`);
    showToast('Data prestasi berhasil diekspor!', 'success');
  };

  const filtered = achievements.filter(a => {
    const st = students.find(s => s.id === a.studentId);
    const matchLevel = filterLevel === 'all' || a.level === filterLevel;
    const term = (searchTerm || '').toLowerCase();
    const matchSearch = (a.title || '').toLowerCase().includes(term) ||
      (st && (st.fullName || '').toLowerCase().includes(term));
    return matchLevel && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-100 text-amber-700 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Prestasi & Penghargaan Siswa</h2>
            <p className="text-xs text-slate-500">Pencatatan prestasi akademik, riset, olahraga, dan seni tingkat kota hingga internasional</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-xl transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Excel</span>
          </button>

          {canManage && (
            <button
              onClick={handleOpenAdd}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Prestasi</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="font-semibold text-slate-600">Tingkat Prestasi:</span>
          <select
            value={filterLevel}
            onChange={(e) => setFilterLevel(e.target.value)}
            className="p-1.5 border border-slate-200 rounded-lg font-medium"
          >
            <option value="all">Semua Tingkat</option>
            <option value="Kecamatan">Kecamatan</option>
            <option value="Kota/Kabupaten">Kota / Kabupaten</option>
            <option value="Provinsi">Provinsi</option>
            <option value="Nasional">Nasional</option>
            <option value="Internasional">Internasional</option>
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama siswa atau kejuaraan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200/80">
              <tr>
                <th className="p-3.5 pl-5">Nama Siswa</th>
                <th className="p-3.5">Nama Kejuaraan / Prestasi</th>
                <th className="p-3.5">Peringkat</th>
                <th className="p-3.5">Tingkat & Kategori</th>
                <th className="p-3.5">Penyelenggara & Tanggal</th>
                {canManage && <th className="p-3.5 text-right pr-5">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(ach => {
                const st = students.find(s => s.id === ach.studentId);
                return (
                  <tr key={ach.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-3.5 pl-5">
                      <span className="font-bold text-slate-900 block">{st?.fullName || 'Peserta Didik'}</span>
                      <span className="text-[10px] text-slate-400 font-mono">NISN: {st?.nisn || '-'}</span>
                    </td>
                    <td className="p-3.5">
                      <span className="font-bold text-slate-800 block">{ach.title}</span>
                      <span className="text-[10px] text-slate-500">{ach.description || '-'}</span>
                    </td>
                    <td className="p-3.5">
                      <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 font-bold text-[11px] inline-flex items-center gap-1">
                        <Award className="w-3.5 h-3.5 text-amber-600" />
                        {ach.rank}
                      </span>
                    </td>
                    <td className="p-3.5">
                      <span className="font-semibold text-blue-700 block">{ach.level}</span>
                      <span className="text-[10px] text-slate-500">{ach.category}</span>
                    </td>
                    <td className="p-3.5">
                      <span className="font-medium text-slate-800 block">{ach.organizer}</span>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {ach.date}
                      </span>
                    </td>
                    {canManage && (
                      <td className="p-3.5 pr-5 text-right">
                        <button
                          onClick={() => setDeleteTargetId(ach.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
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

      {/* Modal Add */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-4">Catat Prestasi Siswa Baru</h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Peserta Didik Berprestasi</label>
                <select
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.fullName} ({s.nisn})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Nama Kompetisi / Penghargaan</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Olimpiade Sains Nasional (OSN) Matematika"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Peringkat / Juara</label>
                  <input
                    type="text"
                    required
                    placeholder="Juara 1 / Medali Emas"
                    value={rank}
                    onChange={(e) => setRank(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-bold text-amber-700"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Tingkat</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                  >
                    <option value="Kecamatan">Kecamatan</option>
                    <option value="Kota/Kabupaten">Kota / Kabupaten</option>
                    <option value="Provinsi">Provinsi</option>
                    <option value="Nasional">Nasional</option>
                    <option value="Internasional">Internasional</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Bidang / Kategori</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                  >
                    <option value="Akademik">Akademik</option>
                    <option value="Olahraga">Olahraga</option>
                    <option value="Seni & Budaya">Seni & Budaya</option>
                    <option value="Keagamaan">Keagamaan</option>
                    <option value="Riset & Teknologi">Riset & Teknologi</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Tanggal</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Lembaga Penyelenggara</label>
                <input
                  type="text"
                  placeholder="Kementerian Pendidikan / Dinas Pemuda Olahraga"
                  value={organizer}
                  onChange={(e) => setOrganizer(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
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
                  Simpan Prestasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="Hapus Catatan Prestasi?"
        message="Apakah Anda yakin ingin menghapus data prestasi peserta didik ini?"
        confirmLabel="Hapus Prestasi"
        isDestructive={true}
        onConfirm={() => {
          if (deleteTargetId) {
            deleteAchievement(deleteTargetId);
            setDeleteTargetId(null);
          }
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
