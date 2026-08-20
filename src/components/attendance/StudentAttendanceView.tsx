import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AttendanceStatus } from '../../types';
import {
  CalendarCheck,
  Calendar,
  Filter,
  Save,
  Download,
  CheckCircle2,
  AlertCircle,
  Clock,
  Check
} from 'lucide-react';
import { exportToExcel } from '../../utils/excelExport';

export const StudentAttendanceView: React.FC = () => {
  const {
    students,
    classes,
    studentAttendances,
    saveStudentAttendance,
    currentUser,
    showToast
  } = useApp();

  const [selectedClassId, setSelectedClassId] = useState<string>(classes[0]?.id || '');
  const [selectedDate, setSelectedDate] = useState<string>('2025-02-17');

  const classStudents = students.filter(s => s.classId === selectedClassId && s.status === 'Aktif');

  // Local state for fast radio clicking
  const [attendanceState, setAttendanceState] = useState<Record<string, {
    status: AttendanceStatus;
    notes: string;
  }>>({});

  // Sync state with context
  React.useEffect(() => {
    const map: Record<string, { status: AttendanceStatus; notes: string }> = {};
    classStudents.forEach(st => {
      const existing = studentAttendances.find(
        a => a.studentId === st.id && a.date === selectedDate
      );
      if (existing) {
        map[st.id] = { status: existing.status, notes: existing.notes || '' };
      } else {
        map[st.id] = { status: 'Hadir', notes: '' };
      }
    });
    setAttendanceState(map);
  }, [selectedClassId, selectedDate, studentAttendances.length]);

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceState(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        status
      }
    }));
  };

  const handleNotesChange = (studentId: string, notes: string) => {
    setAttendanceState(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        notes
      }
    }));
  };

  const handleSetAllPresent = () => {
    const updated: Record<string, { status: AttendanceStatus; notes: string }> = {};
    classStudents.forEach(st => {
      updated[st.id] = { status: 'Hadir', notes: '' };
    });
    setAttendanceState(updated);
    showToast('Seluruh peserta didik ditandai HADIR.', 'info');
  };

  const handleSaveAttendance = () => {
    classStudents.forEach(st => {
      const entry = attendanceState[st.id] || { status: 'Hadir', notes: '' };
      saveStudentAttendance({
        studentId: st.id,
        classId: selectedClassId,
        date: selectedDate,
        status: entry.status,
        notes: entry.notes
      });
    });
    showToast(`Presensi tanggal ${selectedDate} berhasil disimpan!`, 'success');
  };

  const handleExportAttendance = () => {
    const cls = classes.find(c => c.id === selectedClassId);
    const data = classStudents.map(st => ({
      'Tanggal': selectedDate,
      'Kelas': cls?.name,
      'NISN': st.nisn,
      'Nama Siswa': st.fullName,
      'Status Presensi': attendanceState[st.id]?.status || 'Hadir',
      'Catatan': attendanceState[st.id]?.notes || '-'
    }));
    exportToExcel(data, `Presensi_Siswa_${cls?.name}_${selectedDate}`);
    showToast('Presensi berhasil diekspor!', 'success');
  };

  const selectedClass = classes.find(c => c.id === selectedClassId);

  // Summary counts
  const attendanceList = Object.values(attendanceState) as { status: AttendanceStatus; notes: string }[];
  const presentCount = attendanceList.filter(x => x.status === 'Hadir').length;
  const sickCount = attendanceList.filter(x => x.status === 'Sakit').length;
  const permitCount = attendanceList.filter(x => x.status === 'Izin').length;
  const absentCount = attendanceList.filter(x => x.status === 'Alpa').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl">
            <CalendarCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Presensi Harian Peserta Didik</h2>
            <p className="text-xs text-slate-500">Pencatatan kehadiran kelas, rekapitulasi ketidakhadiran, dan sinkronisasi ke buku rapor</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportAttendance}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-xl transition-all"
          >
            <Download className="w-4 h-4" />
            Export Excel
          </button>
          <button
            onClick={handleSaveAttendance}
            className="flex items-center gap-1.5 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
          >
            <Save className="w-4 h-4" />
            Simpan Presensi
          </button>
        </div>
      </div>

      {/* Filter and Quick Action Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <Filter className="w-4 h-4 text-slate-400" />
            <span className="font-semibold text-slate-600">Rombel:</span>
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="p-2 border border-slate-200 rounded-xl font-bold text-blue-700"
            >
              {classes.map(c => (
                <option key={c.id} value={c.id}>{c.name} (Tingkat {c.gradeLevel})</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-slate-400" />
            <span className="font-semibold text-slate-600">Tanggal:</span>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="p-2 border border-slate-200 rounded-xl font-medium"
            />
          </div>
        </div>

        <button
          onClick={handleSetAllPresent}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold rounded-xl transition-colors"
        >
          <Check className="w-4 h-4 text-emerald-600" />
          Set Semua Hadir (H)
        </button>
      </div>

      {/* Attendance Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 bg-emerald-50 border border-emerald-200/70 rounded-2xl text-center">
          <span className="text-xs text-emerald-700 font-semibold block">Hadir (H)</span>
          <span className="text-2xl font-black text-emerald-800 mt-0.5 block">{presentCount}</span>
        </div>
        <div className="p-4 bg-blue-50 border border-blue-200/70 rounded-2xl text-center">
          <span className="text-xs text-blue-700 font-semibold block">Izin (I)</span>
          <span className="text-2xl font-black text-blue-800 mt-0.5 block">{permitCount}</span>
        </div>
        <div className="p-4 bg-amber-50 border border-amber-200/70 rounded-2xl text-center">
          <span className="text-xs text-amber-700 font-semibold block">Sakit (S)</span>
          <span className="text-2xl font-black text-amber-800 mt-0.5 block">{sickCount}</span>
        </div>
        <div className="p-4 bg-rose-50 border border-rose-200/70 rounded-2xl text-center">
          <span className="text-xs text-rose-700 font-semibold block">Alpa / Tanpa Ket. (A)</span>
          <span className="text-2xl font-black text-rose-800 mt-0.5 block">{absentCount}</span>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200/80">
              <tr>
                <th className="p-3.5 pl-5 w-12 text-center">No</th>
                <th className="p-3.5">Nama Peserta Didik</th>
                <th className="p-3.5">NISN / NIS</th>
                <th className="p-3.5 text-center w-72">Status Kehadiran</th>
                <th className="p-3.5 pr-5">Keterangan / Alasan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {classStudents.map((st, idx) => {
                const current = attendanceState[st.id]?.status || 'Hadir';
                const notes = attendanceState[st.id]?.notes || '';

                return (
                  <tr key={st.id} className="hover:bg-blue-50/20 transition-colors">
                    <td className="p-3.5 pl-5 text-center font-bold text-slate-400">{idx + 1}</td>
                    <td className="p-3.5">
                      <span className="font-bold text-slate-900 block">{st.fullName}</span>
                      <span className="text-[10px] text-slate-400">{st.gender === 'L' ? 'Laki-Laki' : 'Perempuan'}</span>
                    </td>
                    <td className="p-3.5 font-mono text-slate-500">{st.nisn}</td>
                    <td className="p-3.5 text-center">
                      <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl gap-1">
                        {(['Hadir', 'Izin', 'Sakit', 'Alpa'] as AttendanceStatus[]).map((status) => {
                          const isSelected = current === status;
                          const colorMap = {
                            Hadir: 'bg-emerald-600 text-white font-bold',
                            Izin: 'bg-blue-600 text-white font-bold',
                            Sakit: 'bg-amber-500 text-white font-bold',
                            Alpa: 'bg-rose-600 text-white font-bold'
                          };

                          return (
                            <button
                              key={status}
                              type="button"
                              onClick={() => handleStatusChange(st.id, status)}
                              className={`px-3 py-1 rounded-lg text-xs transition-all ${
                                isSelected ? colorMap[status] : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              {status === 'Hadir' ? 'H (Hadir)' :
                               status === 'Izin' ? 'I (Izin)' :
                               status === 'Sakit' ? 'S (Sakit)' : 'A (Alpa)'}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                    <td className="p-3.5 pr-5">
                      <input
                        type="text"
                        placeholder="Catatan surat izin/dokter jika ada..."
                        value={notes}
                        onChange={(e) => handleNotesChange(st.id, e.target.value)}
                        className="w-full p-2 rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
