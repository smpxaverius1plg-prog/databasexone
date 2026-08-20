import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Schedule } from '../../types';
import { Clock, Plus, Filter, Trash2, Edit2, UserCheck, BookOpen, AlertCircle, Printer } from 'lucide-react';
import { ConfirmDialog } from '../common/NotificationToast';

export const ScheduleView: React.FC = () => {
  const {
    schedules,
    classes,
    subjects,
    teachers,
    addSchedule,
    deleteSchedule,
    selectedAcademicYearId,
    activeSemester,
    currentUser
  } = useApp();

  const [selectedClassId, setSelectedClassId] = useState<string>(classes[0]?.id || '');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Form
  const [day, setDay] = useState<Schedule['day']>('Senin');
  const [period, setPeriod] = useState<number>(1);
  const [startTime, setStartTime] = useState('07:30');
  const [endTime, setEndTime] = useState('08:10');
  const [subjectId, setSubjectId] = useState(subjects[0]?.id || '');
  const [teacherId, setTeacherId] = useState(teachers[0]?.id || '');

  const canManage = currentUser.role === 'admin' || currentUser.role === 'tata_usaha' || currentUser.role === 'guru';

  const days: Schedule['day'][] = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

  const handleOpenAdd = (defaultDay?: Schedule['day']) => {
    if (defaultDay) setDay(defaultDay);
    setPeriod(1);
    setStartTime('07:30');
    setEndTime('08:10');
    setSubjectId(subjects[0]?.id || '');
    setTeacherId(teachers[0]?.id || '');
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const success = addSchedule({
      classId: selectedClassId,
      subjectId,
      teacherId,
      day,
      period,
      startTime,
      endTime,
      academicYearId: selectedAcademicYearId,
      semester: activeSemester
    });

    if (success) {
      setIsModalOpen(false);
    }
  };

  const selectedClass = classes.find(c => c.id === selectedClassId);
  const classSchedules = schedules.filter(s => s.classId === selectedClassId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Jadwal Pelajaran Mingguan (Fase D)</h2>
            <p className="text-xs text-slate-500">Struktur alokasi jam belajar dengan deteksi bentrok guru & ruang otomatis</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-all"
          >
            <Printer className="w-4 h-4" />
            Cetak Jadwal
          </button>

          {canManage && (
            <button
              onClick={() => handleOpenAdd()}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              Tambah Jadwal
            </button>
          )}
        </div>
      </div>

      {/* Class Selector */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="font-semibold text-slate-700">Pilih Rombongan Belajar:</span>
          <select
            value={selectedClassId}
            onChange={(e) => setSelectedClassId(e.target.value)}
            className="p-2 border border-slate-200 rounded-xl font-bold text-blue-700 focus:ring-2 focus:ring-blue-500 focus:outline-none text-xs"
          >
            {classes.map(c => (
              <option key={c.id} value={c.id}>
                {c.name} (Tingkat {c.gradeLevel} Fase D) - Ruang: {c.roomNumber}
              </option>
            ))}
          </select>
        </div>

        <span className="text-xs text-slate-500 font-medium">
          Semester {activeSemester}
        </span>
      </div>

      {/* 5 Days Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {days.map(d => {
          const dayItems = classSchedules
            .filter(s => s.day === d)
            .sort((a, b) => a.period - b.period);

          return (
            <div key={d} className="bg-white rounded-2xl border border-slate-200/80 shadow-xs flex flex-col overflow-hidden">
              <div className="p-3.5 bg-gradient-to-r from-slate-900 to-slate-800 text-white flex items-center justify-between">
                <span className="font-bold text-xs uppercase tracking-wider">{d}</span>
                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-mono font-semibold">
                  {dayItems.length} Sesi
                </span>
              </div>

              <div className="p-3 flex-1 space-y-2.5 min-h-[320px] bg-slate-50/40">
                {dayItems.map(item => {
                  const subj = subjects.find(s => s.id === item.subjectId);
                  const teacher = teachers.find(t => t.id === item.teacherId);

                  return (
                    <div
                      key={item.id}
                      className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs hover:border-blue-300 transition-all text-xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                          <span className="font-bold text-blue-700 bg-blue-50 px-1.5 py-0.2 rounded font-mono">
                            Jam ke-{item.period}
                          </span>
                          <span className="font-mono">{item.startTime} - {item.endTime}</span>
                        </div>

                        <h4 className="font-bold text-slate-900 mt-1">{subj?.name || 'Mata Pelajaran'}</h4>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-1">
                          <UserCheck className="w-3 h-3 text-emerald-600 shrink-0" />
                          <span className="truncate">{teacher?.fullName || 'Guru Pengampu'}</span>
                        </p>
                      </div>

                      {canManage && (
                        <div className="mt-2 pt-2 border-t border-slate-100 flex justify-end">
                          <button
                            onClick={() => setDeleteTargetId(item.id)}
                            className="text-slate-400 hover:text-rose-600 p-1 transition-colors"
                            title="Hapus Jam Pelajaran"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}

                {dayItems.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center p-4 text-center text-slate-400 text-xs">
                    <p>Belum ada jadwal</p>
                    {canManage && (
                      <button
                        onClick={() => handleOpenAdd(d)}
                        className="mt-2 text-blue-600 hover:underline font-semibold text-[11px]"
                      >
                        + Tambah {d}
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Add Schedule */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-4">
              Tambah Jadwal Pelajaran - Kelas {selectedClass?.name}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Hari</label>
                  <select
                    value={day}
                    onChange={(e) => setDay(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                  >
                    {days.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Jam Ke-</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={period}
                    onChange={(e) => setPeriod(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Jam Mulai</label>
                  <input
                    type="time"
                    required
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Jam Selesai</label>
                  <input
                    type="time"
                    required
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Mata Pelajaran</label>
                <select
                  value={subjectId}
                  onChange={(e) => setSubjectId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                >
                  {subjects.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Guru Pengajar</label>
                <select
                  value={teacherId}
                  onChange={(e) => setTeacherId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                >
                  {teachers.map(t => (
                    <option key={t.id} value={t.id}>{t.fullName}, {t.title}</option>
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
                  Simpan Jadwal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="Hapus Sesi Jadwal?"
        message="Apakah Anda yakin ingin menghapus jam pelajaran ini dari jadwal kelas?"
        confirmLabel="Hapus Jadwal"
        isDestructive={true}
        onConfirm={() => {
          if (deleteTargetId) {
            deleteSchedule(deleteTargetId);
            setDeleteTargetId(null);
          }
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
