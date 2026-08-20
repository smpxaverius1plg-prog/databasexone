import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Announcement } from '../../types';
import {
  Bell,
  Plus,
  Search,
  Calendar,
  Users,
  Edit2,
  Trash2,
  CheckCircle,
  Eye,
  Send,
  Sparkles
} from 'lucide-react';

export const AnnouncementsView: React.FC = () => {
  const { announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement, addNotification } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [targetFilter, setTargetFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Announcement | null>(null);

  const [formData, setFormData] = useState<Omit<Announcement, 'id'>>({
    title: '',
    content: '',
    date: new Date().toISOString().split('T')[0],
    targetRole: 'Semua',
    isPublished: true,
    attachmentName: ''
  });

  const filteredAnnouncements = announcements.filter(anc => {
    const matchTarget = targetFilter === 'all' || anc.targetRole === targetFilter;
    const term = (searchTerm || '').toLowerCase();
    const matchSearch =
      (anc.title || '').toLowerCase().includes(term) ||
      (anc.content || '').toLowerCase().includes(term);
    return matchTarget && matchSearch;
  });

  const handleOpenAdd = () => {
    setEditingItem(null);
    setFormData({
      title: '',
      content: '',
      date: new Date().toISOString().split('T')[0],
      targetRole: 'Semua',
      isPublished: true,
      attachmentName: ''
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: Announcement) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      content: item.content,
      date: item.date,
      targetRole: item.targetRole,
      isPublished: item.isPublished,
      attachmentName: item.attachmentName || ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) {
      addNotification('Judul dan isi pengumuman wajib diisi', 'warning');
      return;
    }

    if (editingItem) {
      updateAnnouncement({
        ...formData,
        id: editingItem.id
      });
      addNotification('Pengumuman berhasil diperbarui', 'success');
    } else {
      addAnnouncement(formData);
      addNotification('Pengumuman baru berhasil diterbitkan', 'success');
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Hapus pengumuman ini?')) {
      deleteAnnouncement(id);
      addNotification('Pengumuman telah dihapus', 'info');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <Bell className="w-5 h-5" />
            </span>
            <h2 className="text-xl font-bold text-slate-800">
              Pengumuman & Surat Edaran Internal
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Media publikasi informasi resmi untuk Guru, Peserta Didik, dan Orang Tua / Wali Siswa.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          Buat Pengumuman
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={targetFilter}
            onChange={(e) => setTargetFilter(e.target.value)}
            className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-700"
          >
            <option value="all">Semua Sasaran</option>
            <option value="Semua">Sasaran: Semua Warga Sekolah</option>
            <option value="Guru">Sasaran: Pendidik / Guru</option>
            <option value="Siswa">Sasaran: Peserta Didik</option>
            <option value="Orang Tua">Sasaran: Orang Tua / Wali</option>
          </select>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari pengumuman..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Announcements List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAnnouncements.length === 0 ? (
          <div className="col-span-full p-8 bg-white rounded-xl border border-slate-200 text-center text-slate-400 text-xs">
            Tidak ada pengumuman yang sesuai dengan kriteria.
          </div>
        ) : (
          filteredAnnouncements.map(anc => (
            <div
              key={anc.id}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">
                      Untuk: {anc.targetRole}
                    </span>
                    {anc.isPublished ? (
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded font-medium">
                        Tayang
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.2 rounded font-medium">
                        Draf
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {anc.date}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 line-clamp-2 mt-1">
                  {anc.title}
                </h3>
                <p className="text-xs text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                  {anc.content}
                </p>

                {anc.attachmentName && (
                  <div className="mt-3 p-2 bg-slate-50 rounded border border-slate-100 text-[11px] text-slate-600 flex items-center gap-1.5">
                    <span className="font-semibold text-slate-500">Lampiran:</span> {anc.attachmentName}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 mt-4 border-t border-slate-100">
                <button
                  onClick={() => handleOpenEdit(anc)}
                  className="px-2.5 py-1 text-slate-600 hover:text-blue-600 hover:bg-blue-50 text-xs font-semibold rounded transition-colors flex items-center gap-1"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(anc.id)}
                  className="px-2.5 py-1 text-slate-600 hover:text-rose-600 hover:bg-rose-50 text-xs font-semibold rounded transition-colors flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Hapus
                </button>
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
              {editingItem ? 'Edit Pengumuman' : 'Buat Pengumuman Baru'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Judul Pengumuman
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                  placeholder="Contoh: Rangkaian Asesmen Sumatif Akhir Semester"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Sasaran Penerima
                  </label>
                  <select
                    value={formData.targetRole}
                    onChange={(e) => setFormData({ ...formData, targetRole: e.target.value as any })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                  >
                    <option value="Semua">Semua Warga Sekolah</option>
                    <option value="Guru">Pendidik / Guru</option>
                    <option value="Siswa">Peserta Didik</option>
                    <option value="Orang Tua">Orang Tua / Wali</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tanggal Terbit
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Isi / Uraian Pengumuman
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs leading-relaxed"
                  placeholder="Tulis rincian pengumuman secara jelas dan terstruktur..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Lampiran (Opsional)
                </label>
                <input
                  type="text"
                  value={formData.attachmentName}
                  onChange={(e) => setFormData({ ...formData, attachmentName: e.target.value })}
                  className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                  placeholder="Contoh: Jadwal_ASAS_Ganjil.pdf"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isPublished"
                  checked={formData.isPublished}
                  onChange={(e) => setFormData({ ...formData, isPublished: e.target.checked })}
                  className="w-4 h-4 rounded text-blue-600 border-slate-300"
                />
                <label htmlFor="isPublished" className="text-xs font-medium text-slate-700">
                  Langsung Publikasikan ke Dashboard
                </label>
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
                  Simpan Pengumuman
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
