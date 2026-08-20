import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Extracurricular } from '../../types';
import { Sparkles, Plus, Edit2, Trash2, Users, Clock, MapPin, UserCheck } from 'lucide-react';
import { ConfirmDialog } from '../common/NotificationToast';

export const ExtracurricularView: React.FC = () => {
  const {
    extracurriculars,
    teachers,
    addExtracurricular,
    updateExtracurricular,
    deleteExtracurricular,
    currentUser
  } = useApp();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState<string>('Olahraga');
  const [advisorTeacherId, setAdvisorTeacherId] = useState(teachers[0]?.id || '');
  const [scheduleDay, setScheduleDay] = useState('Sabtu');
  const [scheduleTime, setScheduleTime] = useState('14:00 - 16:30');
  const [location, setLocation] = useState('Lapangan Olahraga');
  const [description, setDescription] = useState('');

  const canManage = currentUser.role === 'admin' || currentUser.role === 'guru' || currentUser.role === 'tata_usaha';

  const handleOpenAdd = () => {
    setEditingId(null);
    setName('');
    setCategory('Olahraga');
    setAdvisorTeacherId(teachers[0]?.id || '');
    setScheduleDay('Sabtu');
    setScheduleTime('14:00 - 16:30');
    setLocation('Lapangan Olahraga');
    setDescription('');
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: Extracurricular) => {
    setEditingId(item.id);
    setName(item.name);
    setCategory(item.category || 'Olahraga');
    setAdvisorTeacherId(item.advisorTeacherId || item.instructorId || teachers[0]?.id || '');
    setScheduleDay(item.scheduleDay || 'Sabtu');
    setScheduleTime(item.scheduleTime || '14:00 - 16:30');
    setLocation(item.location || '');
    setDescription(item.description || '');
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateExtracurricular(editingId, {
        name,
        category,
        advisorTeacherId,
        instructorId: advisorTeacherId,
        schedule: `${scheduleDay}, ${scheduleTime}`,
        scheduleDay,
        scheduleTime,
        location,
        description,
        isActive: true
      });
    } else {
      addExtracurricular({
        name,
        category,
        advisorTeacherId,
        instructorId: advisorTeacherId,
        schedule: `${scheduleDay}, ${scheduleTime}`,
        scheduleDay,
        scheduleTime,
        location,
        description,
        isActive: true
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-100 text-amber-700 rounded-xl">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Kegiatan Ekstrakurikuler</h2>
            <p className="text-xs text-slate-500">Wadah pengembangan bakat, minat, dan kepemimpinan peserta didik SMP</p>
          </div>
        </div>

        {canManage && (
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Ekstrakurikuler</span>
          </button>
        )}
      </div>

      {/* Grid of Extracurriculars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {extracurriculars.map(item => {
          const advisor = teachers.find(t => t.id === (item.advisorTeacherId || item.instructorId));

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold text-[10px] border border-blue-200/60">
                    {item.category || 'Ekstrakurikuler'}
                  </span>

                  {canManage && (
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEdit(item)}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setDeleteTargetId(item.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                <h3 className="font-bold text-slate-900 text-base mt-2">{item.name}</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed line-clamp-2">
                  {item.description || 'Pengembangan kompetensi dan softskill peserta didik.'}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="font-medium text-slate-800 truncate">
                      Pembina: {advisor ? `${advisor.fullName}, ${advisor.title}` : 'Guru Pembina'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                    <span>{item.schedule || `${item.scheduleDay || 'Sabtu'}, ${item.scheduleTime || '14:00 - 16:30'}`}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span>{item.location}</span>
                  </div>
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
              {editingId ? 'Edit Ekstrakurikuler' : 'Tambah Ekstrakurikuler Baru'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Nama Kegiatan</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Robotik & Coding SMP"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Kategori</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                  >
                    <option value="Praja Muda Karana (Pramuka)">Pramuka (Wajib)</option>
                    <option value="Olahraga">Olahraga</option>
                    <option value="Seni & Budaya">Seni & Budaya</option>
                    <option value="Sains & Teknologi">Sains & Teknologi</option>
                    <option value="Keagamaan">Keagamaan</option>
                    <option value="Kepemimpinan & PMR">Kepemimpinan & PMR</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Hari Latihan</label>
                  <select
                    value={scheduleDay}
                    onChange={(e) => setScheduleDay(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  >
                    <option value="Senin">Senin</option>
                    <option value="Selasa">Selasa</option>
                    <option value="Rabu">Rabu</option>
                    <option value="Kamis">Kamis</option>
                    <option value="Jumat">Jumat</option>
                    <option value="Sabtu">Sabtu</option>
                    <option value="Minggu">Minggu</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Guru Pembina</label>
                <select
                  value={advisorTeacherId}
                  onChange={(e) => setAdvisorTeacherId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                >
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>{t.fullName}, {t.title}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Waktu</label>
                  <input
                    type="text"
                    placeholder="14:00 - 16:30"
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Lokasi Latihan</label>
                  <input
                    type="text"
                    placeholder="Lab Komputer / Lapangan"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Deskripsi Kegiatan</label>
                <textarea
                  rows={2}
                  placeholder="Penjelasan singkat aktivitas ekstrakurikuler..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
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
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="Hapus Ekstrakurikuler?"
        message="Apakah Anda yakin ingin menghapus data kegiatan ekstrakurikuler ini?"
        confirmLabel="Hapus Ekskul"
        isDestructive={true}
        onConfirm={() => {
          if (deleteTargetId) {
            deleteExtracurricular(deleteTargetId);
            setDeleteTargetId(null);
          }
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
