import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TeacherAttendance } from '../../types';
import {
  UserCheck,
  Calendar,
  Save,
  Download,
  CheckCircle2,
  Clock,
  Briefcase,
  Check
} from 'lucide-react';
import { exportToExcel } from '../../utils/excelExport';

export const TeacherAttendanceView: React.FC = () => {
  const {
    teachers,
    employees,
    teacherAttendances,
    saveTeacherAttendance,
    showToast
  } = useApp();

  const [selectedStaffType, setSelectedStaffType] = useState<'Guru' | 'Karyawan'>('Guru');
  const [selectedDate, setSelectedDate] = useState<string>('2025-02-17');

  const staffList = selectedStaffType === 'Guru'
    ? teachers.map(t => ({ id: t.id, name: `${t.fullName}, ${t.title}`, role: t.position }))
    : employees.map(e => ({ id: e.id, name: e.fullName, role: e.role }));

  // Local state
  const [attendanceState, setAttendanceState] = useState<Record<string, {
    status: TeacherAttendance['status'];
    checkInTime: string;
    notes: string;
  }>>({});

  React.useEffect(() => {
    const map: Record<string, { status: TeacherAttendance['status']; checkInTime: string; notes: string }> = {};
    staffList.forEach(st => {
      const existing = teacherAttendances.find(
        a => a.staffId === st.id && a.date === selectedDate
      );
      if (existing) {
        map[st.id] = {
          status: existing.status,
          checkInTime: existing.checkInTime || '07:15',
          notes: existing.notes || ''
        };
      } else {
        map[st.id] = {
          status: 'Hadir',
          checkInTime: '07:15',
          notes: ''
        };
      }
    });
    setAttendanceState(map);
  }, [selectedStaffType, selectedDate, teacherAttendances.length]);

  const handleStatusChange = (staffId: string, status: TeacherAttendance['status']) => {
    setAttendanceState(prev => ({
      ...prev,
      [staffId]: {
        ...prev[staffId],
        status
      }
    }));
  };

  const handleTimeChange = (staffId: string, checkInTime: string) => {
    setAttendanceState(prev => ({
      ...prev,
      [staffId]: {
        ...prev[staffId],
        checkInTime
      }
    }));
  };

  const handleNotesChange = (staffId: string, notes: string) => {
    setAttendanceState(prev => ({
      ...prev,
      [staffId]: {
        ...prev[staffId],
        notes
      }
    }));
  };

  const handleSave = () => {
    staffList.forEach(st => {
      const entry = attendanceState[st.id] || { status: 'Hadir', checkInTime: '07:15', notes: '' };
      saveTeacherAttendance({
        staffId: st.id,
        staffType: selectedStaffType,
        date: selectedDate,
        status: entry.status,
        checkInTime: entry.checkInTime,
        notes: entry.notes
      });
    });
    showToast(`Presensi ${selectedStaffType} berhasil disimpan!`, 'success');
  };

  const handleExport = () => {
    const data = staffList.map(st => ({
      'Tanggal': selectedDate,
      'Tipe Staf': selectedStaffType,
      'Nama PTK': st.name,
      'Jabatan': st.role,
      'Status Presensi': attendanceState[st.id]?.status || 'Hadir',
      'Jam Hadir': attendanceState[st.id]?.checkInTime || '-',
      'Keterangan': attendanceState[st.id]?.notes || '-'
    }));
    exportToExcel(data, `Presensi_PTK_${selectedStaffType}_${selectedDate}`);
    showToast('Presensi PTK berhasil diekspor!', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-100 text-purple-700 rounded-xl">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Presensi Pendidik & Tenaga Kependidikan</h2>
            <p className="text-xs text-slate-500">Pencatatan kehadiran harian guru dan staf untuk pemenuhan beban kerja dan tunjangan</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-xl transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            Export Excel
          </button>
          <button
            onClick={handleSave}
            className="flex items-center gap-1.5 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
          >
            <Save className="w-4 h-4" />
            Simpan Presensi PTK
          </button>
        </div>
      </div>

      {/* Filter and Date Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-slate-600">Kategori PTK:</span>
            <div className="flex bg-slate-100 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => setSelectedStaffType('Guru')}
                className={`px-3 py-1 rounded-lg font-bold ${
                  selectedStaffType === 'Guru' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
                }`}
              >
                Guru / Pendidik
              </button>
              <button
                type="button"
                onClick={() => setSelectedStaffType('Karyawan')}
                className={`px-3 py-1 rounded-lg font-bold ${
                  selectedStaffType === 'Karyawan' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
                }`}
              >
                Tenaga Kependidikan
              </button>
            </div>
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
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200/80">
              <tr>
                <th className="p-3.5 pl-5 w-12 text-center">No</th>
                <th className="p-3.5">Nama Staf / PTK</th>
                <th className="p-3.5">Jabatan Pokok</th>
                <th className="p-3.5 w-32 text-center">Jam Hadir</th>
                <th className="p-3.5 text-center w-80">Status Kehadiran</th>
                <th className="p-3.5 pr-5">Keterangan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {staffList.map((st, idx) => {
                const current = attendanceState[st.id]?.status || 'Hadir';
                const time = attendanceState[st.id]?.checkInTime || '07:15';
                const notes = attendanceState[st.id]?.notes || '';

                return (
                  <tr key={st.id} className="hover:bg-blue-50/20 transition-colors">
                    <td className="p-3.5 pl-5 text-center font-bold text-slate-400">{idx + 1}</td>
                    <td className="p-3.5 font-bold text-slate-900">{st.name}</td>
                    <td className="p-3.5 font-medium text-slate-600">{st.role}</td>
                    <td className="p-3.5 text-center">
                      <input
                        type="time"
                        value={time}
                        onChange={(e) => handleTimeChange(st.id, e.target.value)}
                        className="p-1.5 border border-slate-200 rounded-lg font-mono font-bold text-center"
                      />
                    </td>
                    <td className="p-3.5 text-center">
                      <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl gap-1">
                        {(['Hadir', 'Izin', 'Sakit', 'Dinas Luar', 'Cuti'] as TeacherAttendance['status'][]).map((status) => {
                          const isSelected = current === status;
                          const colorMap = {
                            Hadir: 'bg-emerald-600 text-white font-bold',
                            Izin: 'bg-blue-600 text-white font-bold',
                            Sakit: 'bg-amber-500 text-white font-bold',
                            'Dinas Luar': 'bg-purple-600 text-white font-bold',
                            Cuti: 'bg-slate-700 text-white font-bold'
                          };

                          return (
                            <button
                              key={status}
                              type="button"
                              onClick={() => handleStatusChange(st.id, status)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] transition-all ${
                                isSelected ? colorMap[status] : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              {status}
                            </button>
                          );
                        })}
                      </div>
                    </td>
                    <td className="p-3.5 pr-5">
                      <input
                        type="text"
                        placeholder="No. Surat Tugas Dinas / Keterangan..."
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
