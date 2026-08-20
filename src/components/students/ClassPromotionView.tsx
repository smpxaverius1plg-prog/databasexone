import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ArrowUpRight, CheckSquare, Square, Users, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { ConfirmDialog } from '../common/NotificationToast';

export const ClassPromotionView: React.FC = () => {
  const { classes, students, promoteStudentsMassive, showToast } = useApp();

  const [fromClassId, setFromClassId] = useState(classes[0]?.id || '');
  const [toClassId, setToClassId] = useState(classes[1]?.id || '');
  const [targetStatus, setTargetStatus] = useState<'Aktif' | 'Lulus'>('Aktif');
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([]);
  const [showConfirm, setShowConfirm] = useState(false);

  // Students in source class
  const sourceStudents = students.filter(s => s.classId === fromClassId && s.status === 'Aktif');

  const handleSelectAll = () => {
    if (selectedStudentIds.length === sourceStudents.length) {
      setSelectedStudentIds([]);
    } else {
      setSelectedStudentIds(sourceStudents.map(s => s.id));
    }
  };

  const handleToggleStudent = (id: string) => {
    if (selectedStudentIds.includes(id)) {
      setSelectedStudentIds(prev => prev.filter(x => x !== id));
    } else {
      setSelectedStudentIds(prev => [...prev, id]);
    }
  };

  const handleExecutePromotion = () => {
    if (selectedStudentIds.length === 0) {
      showToast('Pilih setidaknya satu siswa untuk diproses kenaikan kelas!', 'warning');
      return;
    }
    if (targetStatus === 'Aktif' && fromClassId === toClassId) {
      showToast('Kelas tujuan tidak boleh sama dengan kelas asal!', 'warning');
      return;
    }
    setShowConfirm(true);
  };

  const onConfirmPromotion = () => {
    promoteStudentsMassive(selectedStudentIds, toClassId, targetStatus);
    setSelectedStudentIds([]);
    setShowConfirm(false);
  };

  const fromClass = classes.find(c => c.id === fromClassId);
  const toClass = classes.find(c => c.id === toClassId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
            <ArrowUpRight className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Proses Kenaikan Kelas Massal</h2>
            <p className="text-xs text-slate-500">Pindahkan rombongan belajar peserta didik dari tingkat VII ke VIII, atau VIII ke IX secara serentak</p>
          </div>
        </div>

        <button
          onClick={handleExecutePromotion}
          disabled={selectedStudentIds.length === 0}
          className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
        >
          <ShieldCheck className="w-4 h-4" />
          Proses Kenaikan ({selectedStudentIds.length} Siswa)
        </button>
      </div>

      {/* Class Selection Panels */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Source Class */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
          <label className="text-xs font-bold text-slate-700 block">1. Pilih Kelas Asal (Sumber Data)</label>
          <select
            value={fromClassId}
            onChange={(e) => {
              setFromClassId(e.target.value);
              setSelectedStudentIds([]);
            }}
            className="w-full p-2.5 border border-slate-200 rounded-xl text-xs font-bold text-blue-700"
          >
            {classes.map(c => (
              <option key={c.id} value={c.id}>
                {c.name} (Tingkat {c.gradeLevel} Fase D) - {students.filter(s => s.classId === c.id && s.status === 'Aktif').length} Siswa
              </option>
            ))}
          </select>
          <p className="text-[11px] text-slate-500">
            Ditemukan <span className="font-bold text-slate-800">{sourceStudents.length}</span> siswa aktif di kelas {fromClass?.name}.
          </p>
        </div>

        {/* Destination Class */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
          <label className="text-xs font-bold text-slate-700 block">2. Pilih Kelas Tujuan Kenaikan</label>
          <select
            value={toClassId}
            onChange={(e) => setToClassId(e.target.value)}
            className="w-full p-2.5 border border-slate-200 rounded-xl text-xs font-bold text-emerald-700"
          >
            {classes.map(c => (
              <option key={c.id} value={c.id}>
                {c.name} (Tingkat {c.gradeLevel} Fase D)
              </option>
            ))}
          </select>
          <div className="flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 p-2 rounded-xl">
            <ArrowRight className="w-4 h-4 shrink-0" />
            <span>Siswa terpilih akan dimutasi ke rombel {toClass?.name}.</span>
          </div>
        </div>
      </div>

      {/* Student List Table with Checkboxes */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={handleSelectAll}
              className="flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700"
            >
              {selectedStudentIds.length === sourceStudents.length && sourceStudents.length > 0 ? (
                <CheckSquare className="w-4 h-4 text-blue-600" />
              ) : (
                <Square className="w-4 h-4 text-slate-400" />
              )}
              <span>Pilih Semua Siswa ({sourceStudents.length})</span>
            </button>
          </div>
          <span className="text-xs text-slate-500 font-medium">
            {selectedStudentIds.length} Siswa Dipilih
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200/80">
              <tr>
                <th className="p-3.5 pl-5 w-12 text-center">Pilih</th>
                <th className="p-3.5">NISN / NIS</th>
                <th className="p-3.5">Nama Lengkap Siswa</th>
                <th className="p-3.5">L/P</th>
                <th className="p-3.5">Rombel Saat Ini</th>
                <th className="p-3.5">Rombel Baru</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sourceStudents.map(student => {
                const isSelected = selectedStudentIds.includes(student.id);
                return (
                  <tr
                    key={student.id}
                    onClick={() => handleToggleStudent(student.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <td className="p-3.5 pl-5 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => {}}
                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                      />
                    </td>
                    <td className="p-3.5 font-mono">
                      <span className="font-bold text-slate-800">{student.nisn}</span>
                      <span className="text-[10px] text-slate-400 block">{student.nis}</span>
                    </td>
                    <td className="p-3.5 font-bold text-slate-900">{student.fullName}</td>
                    <td className="p-3.5 font-bold">{student.gender}</td>
                    <td className="p-3.5 text-blue-700 font-semibold">{fromClass?.name}</td>
                    <td className="p-3.5 text-emerald-700 font-bold">{toClass?.name}</td>
                  </tr>
                );
              })}
              {sourceStudents.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400">
                    Tidak ada data peserta didik aktif di kelas yang dipilih.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <ConfirmDialog
        isOpen={showConfirm}
        title="Konfirmasi Kenaikan Kelas Massal"
        message={`Apakah Anda yakin ingin memindahkan ${selectedStudentIds.length} siswa dari rombel ${fromClass?.name} ke ${toClass?.name}?`}
        confirmLabel="Ya, Proses Kenaikan"
        isDestructive={false}
        onConfirm={onConfirmPromotion}
        onCancel={() => setShowConfirm(false)}
      />
    </div>
  );
};
