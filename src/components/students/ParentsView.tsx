import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { UserCheck, Search, Filter, Phone, MessageSquare, Download, Edit2, Shield, User } from 'lucide-react';
import { exportToExcel } from '../../utils/excelExport';

export const ParentsView: React.FC = () => {
  const { students, parents, classes, showToast } = useApp();
  const [filterClass, setFilterClass] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Map each student with their corresponding parent data
  const studentParentList = students.map(st => {
    const parent = parents.find(p => p.studentId === st.id);
    const cls = classes.find(c => c.id === st.classId);

    const fatherName = parent?.fatherName || '-';
    const motherName = parent?.motherName || '-';
    const guardianName = parent?.guardianName || '-';
    const fatherJob = parent?.fatherJob || '-';
    const motherJob = parent?.motherJob || '-';
    const phone = parent?.fatherPhone || parent?.motherPhone || parent?.guardianPhone || st.phone || '';
    const income = parent?.fatherIncome || parent?.motherIncome || 'Rp 3.000.000 - Rp 5.000.000';

    return {
      student: st,
      parent,
      classInfo: cls,
      fatherName,
      motherName,
      guardianName,
      fatherJob,
      motherJob,
      phone,
      income,
      address: st.address || '-'
    };
  });

  const filtered = studentParentList.filter(item => {
    const matchClass = filterClass === 'all' || item.student.classId === filterClass;
    const term = searchTerm.toLowerCase();
    const matchSearch =
      (item.student.fullName || '').toLowerCase().includes(term) ||
      (item.fatherName || '').toLowerCase().includes(term) ||
      (item.motherName || '').toLowerCase().includes(term) ||
      (item.phone || '').includes(searchTerm);
    return matchClass && matchSearch;
  });

  const handleExport = () => {
    const exportData = filtered.map(item => {
      return {
        'Nama Siswa': item.student.fullName,
        'NISN': item.student.nisn,
        'Kelas': item.classInfo?.name || '-',
        'Nama Ayah': item.fatherName,
        'Pekerjaan Ayah': item.fatherJob,
        'Nama Ibu': item.motherName,
        'Pekerjaan Ibu': item.motherJob,
        'Nama Wali': item.guardianName,
        'No. WhatsApp / HP': item.phone || '-',
        'Penghasilan': item.income,
        'Alamat Rumah': item.address
      };
    });
    exportToExcel(exportData, `Data_OrangTua_Siswa_SMP_${new Date().toISOString().split('T')[0]}`);
    showToast('success', 'Ekspor Berhasil', 'Data orang tua / wali berhasil diekspor ke Excel');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
            <UserCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Data Orang Tua & Wali Peserta Didik
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Direktori kontak dan identitas orang tua / wali untuk koordinasi sekolah, pelaporan perkembangan, dan presensi.
            </p>
          </div>
        </div>

        <button
          onClick={handleExport}
          className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          Ekspor Kontak (.xlsx)
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="font-semibold text-slate-600">Rombel:</span>
          <select
            value={filterClass}
            onChange={(e) => setFilterClass(e.target.value)}
            className="p-1.5 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-700"
          >
            <option value="all">Semua Rombel Kelas</option>
            {classes.map(c => (
              <option key={c.id} value={c.id}>{c.name} (Tingkat {c.gradeLevel})</option>
            ))}
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari siswa, ayah, ibu, atau HP..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-[11px] font-semibold text-slate-500 uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Peserta Didik & Rombel</th>
                <th className="px-4 py-3">Ayah & Pekerjaan</th>
                <th className="px-4 py-3">Ibu & Pekerjaan</th>
                <th className="px-4 py-3">Kontak WhatsApp / Telp</th>
                <th className="px-4 py-3">Penghasilan Ortu</th>
                <th className="px-5 py-3 text-right">Aksi Cepat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-400 text-xs">
                    Tidak ada data orang tua yang sesuai dengan kriteria.
                  </td>
                </tr>
              ) : (
                filtered.map(item => {
                  const cleanPhone = (item.phone || '').replace(/[^0-9]/g, '');
                  const formattedPhone = cleanPhone.startsWith('0') ? '62' + cleanPhone.slice(1) : cleanPhone;

                  return (
                    <tr key={item.student.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-5 py-3.5">
                        <span className="font-bold text-slate-900 block">{item.student.fullName}</span>
                        <span className="text-[10px] text-blue-600 font-semibold">
                          {item.classInfo?.name || '-'} • NISN: {item.student.nisn}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="font-semibold text-slate-800 block">{item.fatherName}</span>
                        <span className="text-[10px] text-slate-400">{item.fatherJob}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="font-semibold text-slate-800 block">{item.motherName}</span>
                        <span className="text-[10px] text-slate-400">{item.motherJob}</span>
                      </td>
                      <td className="px-4 py-3.5">
                        {item.phone ? (
                          <div className="flex items-center gap-1.5 font-mono font-bold text-emerald-700">
                            <Phone className="w-3.5 h-3.5" />
                            <span>{item.phone}</span>
                          </div>
                        ) : (
                          <span className="text-slate-400 text-[11px]">-</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium">
                          {item.income}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        {formattedPhone ? (
                          <a
                            href={`https://wa.me/${formattedPhone}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-semibold text-[11px] transition-colors shadow-xs"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            WhatsApp
                          </a>
                        ) : (
                          <span className="text-[10px] text-slate-400">Tidak ada nomor</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
