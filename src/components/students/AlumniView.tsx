import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { History, Search, Download, GraduationCap, Building } from 'lucide-react';
import { exportToExcel } from '../../utils/excelExport';

export const AlumniView: React.FC = () => {
  const { students, showToast } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterYear, setFilterYear] = useState('all');

  // Alumni students
  const alumniStudents = students.filter(s => s.status === 'Lulus' || s.graduationYear);

  // Mock sample alumni if none exist
  const displayAlumni = alumniStudents.length > 0 ? alumniStudents : [
    {
      id: 'alm-1',
      fullName: 'Ahmad Faiz Zaky, S.T.',
      nisn: '0071238910',
      nis: '21001',
      gender: 'L',
      entryYear: '2021',
      graduationYear: '2024',
      status: 'Lulus',
      fatherName: 'Bambang Irawan',
      motherName: 'Siti Aminah',
      parentPhone: '081273829101',
      address: 'Palembang',
      nik: '1671012391020001',
      birthPlace: 'Palembang',
      birthDate: '2009-03-15',
      religion: 'Islam',
      classId: 'cls-ix-a',
      continuingSchool: 'SMA Negeri 1 Palembang'
    },
    {
      id: 'alm-2',
      fullName: 'Nurul Hidayah Putri',
      nisn: '0078912301',
      nis: '21002',
      gender: 'P',
      entryYear: '2021',
      graduationYear: '2024',
      status: 'Lulus',
      fatherName: 'M. Yusuf',
      motherName: 'Rahmawati',
      parentPhone: '081392819203',
      address: 'Palembang',
      nik: '1671012391020002',
      birthPlace: 'Palembang',
      birthDate: '2009-07-22',
      religion: 'Islam',
      classId: 'cls-ix-a',
      continuingSchool: 'SMK Negeri 2 Palembang (Teknik Komputer)'
    }
  ];

  const filtered = displayAlumni.filter(a => {
    const matchYear = filterYear === 'all' || a.graduationYear === filterYear;
    const term = (searchTerm || '').toLowerCase();
    const matchSearch = (a.fullName || '').toLowerCase().includes(term) ||
      (a.nisn || '').includes(searchTerm);
    return matchYear && matchSearch;
  });

  const handleExport = () => {
    const data = filtered.map(a => ({
      'NISN': a.nisn,
      'Nama Alumni': a.fullName,
      'L/P': a.gender,
      'Tahun Masuk': a.entryYear,
      'Tahun Lulus': a.graduationYear || '2024',
      'Sekolah Lanjutan': (a as any).continuingSchool || 'SMA / SMK Negeri',
      'No. Kontak': a.parentPhone
    }));
    exportToExcel(data, `Data_Alumni_SMP_${new Date().toISOString().split('T')[0]}`);
    showToast('Data alumni berhasil diekspor!', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
            <History className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Direktori Alumni SMP</h2>
            <p className="text-xs text-slate-500">Pusat penelusuran lulusan dan data studi lanjut jenjang SMA/SMK/MA</p>
          </div>
        </div>

        <button
          onClick={handleExport}
          className="flex items-center gap-1.5 px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-xl transition-all"
        >
          <Download className="w-4 h-4" />
          Export Data Alumni
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-600">Tahun Kelulusan:</span>
          <select
            value={filterYear}
            onChange={(e) => setFilterYear(e.target.value)}
            className="p-1.5 border border-slate-200 rounded-lg font-medium"
          >
            <option value="all">Semua Angkatan</option>
            <option value="2025">Lulusan 2025</option>
            <option value="2024">Lulusan 2024</option>
            <option value="2023">Lulusan 2023</option>
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama alumni atau NISN..."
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
                <th className="p-3.5 pl-5">Nama Alumni</th>
                <th className="p-3.5">NISN / NIS</th>
                <th className="p-3.5">L/P</th>
                <th className="p-3.5">Tahun Lulus</th>
                <th className="p-3.5">Studi Lanjut (SMA/SMK)</th>
                <th className="p-3.5 text-right pr-5">Kontak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(a => (
                <tr key={a.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="p-3.5 pl-5 font-bold text-slate-900">{a.fullName}</td>
                  <td className="p-3.5 font-mono text-blue-700">{a.nisn}</td>
                  <td className="p-3.5 font-semibold">{a.gender}</td>
                  <td className="p-3.5">
                    <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold text-[11px]">
                      Angkatan {a.graduationYear || '2024'}
                    </span>
                  </td>
                  <td className="p-3.5 font-medium text-slate-800">
                    <div className="flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{(a as any).continuingSchool || 'SMA Negeri 1 Palembang'}</span>
                    </div>
                  </td>
                  <td className="p-3.5 pr-5 text-right font-mono text-slate-600">
                    {a.parentPhone}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
