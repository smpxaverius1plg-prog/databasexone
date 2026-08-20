import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AcademicCalendarItem } from '../../types';
import {
  Calendar,
  Plus,
  Search,
  Filter,
  Clock,
  Edit2,
  Trash2,
  CalendarCheck,
  Tag,
  Sparkles
} from 'lucide-react';

export const AcademicCalendarView: React.FC = () => {
  const { calendarItems, activeAcademicYear, activeSemester, addNotification } = useApp();
  const [items, setItems] = useState<AcademicCalendarItem[]>(calendarItems);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<AcademicCalendarItem | null>(null);

  const [formData, setFormData] = useState<Omit<AcademicCalendarItem, 'id'>>({
    title: '',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
    category: 'Kegiatan Sekolah',
    description: '',
    color: '#3b82f6'
  });

  const filteredItems = items.filter(item => {
    const matchCategory = categoryFilter === 'all' || item.category === categoryFilter;
    const term = (searchTerm || '').toLowerCase();
    const matchSearch =
      (item.title || '').toLowerCase().includes(term) ||
      (item.description || '').toLowerCase().includes(term);
    return matchCategory && matchSearch;
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0],
      category: 'Kegiatan Sekolah',
      description: '',
      color: '#3b82f6'
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: AcademicCalendarItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      startDate: item.startDate,
      endDate: item.endDate,
      category: item.category,
      description: item.description,
      color: item.color || '#3b82f6'
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      addNotification('Judul kegiatan wajib diisi', 'warning');
      return;
    }

    if (editingItem) {
      setItems(prev => prev.map(it => it.id === editingItem.id ? { ...formData, id: editingItem.id } : it));
      addNotification('Agenda kalender berhasil diperbarui', 'success');
    } else {
      const newItem: AcademicCalendarItem = {
        ...formData,
        id: `cal-${Date.now()}`
      };
      setItems(prev => [newItem, ...prev]);
      addNotification('Agenda baru berhasil ditambahkan ke kalender', 'success');
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Hapus agenda ini dari kalender?')) {
      setItems(prev => prev.filter(it => it.id !== id));
      addNotification('Agenda telah dihapus', 'info');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-emerald-50 text-emerald-600">
              <Calendar className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-slate-800">
              Kalender Akademik Sekolah
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Tahun Pelajaran {activeAcademicYear?.name || '2024/2025'} Semester {activeSemester} • Agenda kegiatan, asesmen, libur & proyek P5.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Tambah Agenda
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700"
          >
            <option value="all">Semua Kategori</option>
            <option value="Awal Semester">Awal Semester</option>
            <option value="Asesmen/Ujian">Asesmen / Ujian</option>
            <option value="Kegiatan Sekolah">Kegiatan Sekolah</option>
            <option value="P5/Projek">Projek P5</option>
            <option value="Rapat Guru">Rapat Guru / Dinas</option>
            <option value="Libur Nasional">Libur Nasional</option>
            <option value="Libur Semester">Libur Semester</option>
          </select>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari agenda sekolah..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Agenda Timeline List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs divide-y divide-slate-100 overflow-hidden">
        {filteredItems.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs">
            Tidak ada agenda yang ditemukan.
          </div>
        ) : (
          filteredItems.map(item => (
            <div
              key={item.id}
              className="p-4 sm:p-5 hover:bg-slate-50/70 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className="w-3.5 h-3.5 rounded-full mt-1 shrink-0"
                  style={{ backgroundColor: item.color || '#3b82f6' }}
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-slate-900">
                      {item.title}
                    </h3>
                    <span className="text-[10px] font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                <div className="text-left sm:text-right">
                  <span className="text-xs font-bold font-mono text-slate-700 block">
                    {item.startDate}
                  </span>
                  {item.endDate !== item.startDate && (
                    <span className="text-[10px] text-slate-400 font-mono block">
                      s.d. {item.endDate}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleOpenEdit(item)}
                    className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">
              {editingItem ? 'Edit Agenda Kalender' : 'Tambah Agenda Kalender'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Kegiatan / Agenda
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                  placeholder="Contoh: Asesmen Sumatif Tengah Semester (ASTS)"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tanggal Mulai
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tanggal Selesai
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Kategori Agenda
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                  >
                    <option value="Awal Semester">Awal Semester</option>
                    <option value="Asesmen/Ujian">Asesmen / Ujian</option>
                    <option value="Kegiatan Sekolah">Kegiatan Sekolah</option>
                    <option value="P5/Projek">Projek P5</option>
                    <option value="Rapat Guru">Rapat Guru / Dinas</option>
                    <option value="Libur Nasional">Libur Nasional</option>
                    <option value="Libur Semester">Libur Semester</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Warna Penanda
                  </label>
                  <div className="flex items-center gap-2 mt-1">
                    {['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'].map(col => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setFormData({ ...formData, color: col })}
                        className={`w-6 h-6 rounded-full border-2 transition-all ${
                          formData.color === col ? 'border-slate-800 scale-110' : 'border-transparent'
                        }`}
                        style={{ backgroundColor: col }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Deskripsi / Keterangan
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs"
                  placeholder="Keterangan singkat tentang agenda atau teknis pelaksanaan..."
                />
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
                  Simpan Agenda
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
