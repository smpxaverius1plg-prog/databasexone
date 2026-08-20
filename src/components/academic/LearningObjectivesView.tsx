import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LearningObjective } from '../../types';
import {
  BookOpen,
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  CheckCircle,
  FileSpreadsheet,
  Layers,
  Sparkles,
  Download,
  AlertCircle
} from 'lucide-react';

export const LearningObjectivesView: React.FC = () => {
  const {
    learningObjectives,
    subjects,
    activeSemester,
    addLearningObjective,
    updateLearningObjective,
    deleteLearningObjective,
    addNotification
  } = useApp();

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('all');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingObj, setEditingObj] = useState<LearningObjective | null>(null);

  const [formData, setFormData] = useState<Omit<LearningObjective, 'id'>>({
    code: 'TP-01',
    subjectId: subjects[0]?.id || '',
    gradeLevel: 'VII',
    semester: activeSemester,
    description: '',
    topicScope: '',
    minimumScore: 75
  });

  const filteredObjectives = learningObjectives.filter(obj => {
    const matchSubject = selectedSubjectId === 'all' || obj.subjectId === selectedSubjectId;
    const matchGrade = selectedGrade === 'all' || obj.gradeLevel === selectedGrade;
    const term = (searchTerm || '').toLowerCase();
    const matchSearch =
      (obj.code || '').toLowerCase().includes(term) ||
      (obj.description || '').toLowerCase().includes(term) ||
      (obj.topicScope || '').toLowerCase().includes(term);
    return matchSubject && matchGrade && matchSearch;
  });

  const handleOpenAdd = () => {
    setEditingObj(null);
    setFormData({
      code: `TP-0${learningObjectives.length + 1}`,
      subjectId: selectedSubjectId !== 'all' ? selectedSubjectId : subjects[0]?.id || '',
      gradeLevel: (selectedGrade !== 'all' ? selectedGrade : 'VII') as 'VII' | 'VIII' | 'IX',
      semester: activeSemester,
      description: '',
      topicScope: '',
      minimumScore: 75
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (obj: LearningObjective) => {
    setEditingObj(obj);
    setFormData({
      code: obj.code,
      subjectId: obj.subjectId,
      gradeLevel: obj.gradeLevel,
      semester: obj.semester,
      description: obj.description,
      topicScope: obj.topicScope,
      minimumScore: obj.minimumScore
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.description.trim() || !formData.topicScope.trim()) {
      addNotification('Mohon lengkapi deskripsi dan lingkup materi', 'warning');
      return;
    }

    if (editingObj) {
      updateLearningObjective({
        ...formData,
        id: editingObj.id
      });
      addNotification('Tujuan Pembelajaran berhasil diperbarui', 'success');
    } else {
      addLearningObjective(formData);
      addNotification('Tujuan Pembelajaran baru berhasil ditambahkan', 'success');
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Hapus Tujuan Pembelajaran (TP) ini?')) {
      deleteLearningObjective(id);
      addNotification('Tujuan Pembelajaran telah dihapus', 'info');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <Layers className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-slate-800">
              Tujuan Pembelajaran (TP) & Lingkup Materi
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Kurikulum Merdeka Fase D (SMP) • Digunakan sebagai acuan asesmen formatif, sumatif, dan deskripsi capaian rapor.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Tambah TP
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {/* Subject Filter */}
          <select
            value={selectedSubjectId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="all">Semua Mata Pelajaran</option>
            {subjects.map(sub => (
              <option key={sub.id} value={sub.id}>{sub.name}</option>
            ))}
          </select>

          {/* Grade Level Filter */}
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
          >
            <option value="all">Semua Tingkat</option>
            <option value="VII">Kelas VII (Fase D)</option>
            <option value="VIII">Kelas VIII (Fase D)</option>
            <option value="IX">Kelas IX (Fase D)</option>
          </select>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari kode TP / materi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* TP Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 border-b border-slate-200 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3">Kode TP</th>
                <th className="px-4 py-3">Mata Pelajaran</th>
                <th className="px-4 py-3">Tingkat / Sem</th>
                <th className="px-4 py-3">Lingkup Materi (Bab)</th>
                <th className="px-4 py-3 min-w-[280px]">Rumusan Tujuan Pembelajaran (TP)</th>
                <th className="px-4 py-3 text-center">KKTP / KKM</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredObjectives.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-400">
                    Tidak ada Tujuan Pembelajaran yang sesuai dengan kriteria filter.
                  </td>
                </tr>
              ) : (
                filteredObjectives.map(obj => {
                  const sub = subjects.find(s => s.id === obj.subjectId);
                  return (
                    <tr key={obj.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-4 py-3.5 font-bold font-mono text-blue-600">
                        {obj.code}
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-slate-900">
                        {sub?.name || 'Mata Pelajaran'}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="px-2 py-0.5 rounded bg-slate-100 font-medium text-slate-700">
                          {obj.gradeLevel} • {obj.semester}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-medium text-slate-800">
                        {obj.topicScope}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600 leading-relaxed">
                        {obj.description}
                      </td>
                      <td className="px-4 py-3.5 text-center font-bold text-emerald-600">
                        {obj.minimumScore}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => handleOpenEdit(obj)}
                            className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                            title="Edit TP"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(obj.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                            title="Hapus TP"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Add/Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">
              {editingObj ? 'Edit Tujuan Pembelajaran' : 'Tambah Tujuan Pembelajaran Baru'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Kode TP
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-mono"
                    placeholder="TP-01"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tingkat Kelas
                  </label>
                  <select
                    value={formData.gradeLevel}
                    onChange={(e) => setFormData({ ...formData, gradeLevel: e.target.value as any })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                  >
                    <option value="VII">Kelas VII (Fase D)</option>
                    <option value="VIII">Kelas VIII (Fase D)</option>
                    <option value="IX">Kelas IX (Fase D)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Mata Pelajaran
                </label>
                <select
                  value={formData.subjectId}
                  onChange={(e) => setFormData({ ...formData, subjectId: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                >
                  {subjects.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Lingkup Materi (Elemen/Bab)
                </label>
                <input
                  type="text"
                  required
                  value={formData.topicScope}
                  onChange={(e) => setFormData({ ...formData, topicScope: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                  placeholder="Contoh: Bilangan Bulat & Pecahan / Teks Deskripsi"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Rumusan Deskripsi Tujuan Pembelajaran
                </label>
                <textarea
                  rows={3}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs text-slate-800"
                  placeholder="Peserta didik mampu memahami dan menerapkan operasi hitung..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Semester
                  </label>
                  <select
                    value={formData.semester}
                    onChange={(e) => setFormData({ ...formData, semester: e.target.value as any })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                  >
                    <option value="Ganjil">Semester Ganjil</option>
                    <option value="Genap">Semester Genap</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    KKTP Minimum (0-100)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={formData.minimumScore}
                    onChange={(e) => setFormData({ ...formData, minimumScore: Number(e.target.value) })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors"
                >
                  Simpan TP
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
