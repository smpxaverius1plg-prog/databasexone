import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Student } from '../../types';
import { GraduationCap, Printer, Award, FileText, CheckCircle2, Search, X } from 'lucide-react';

export const GraduationView: React.FC = () => {
  const { students, classes, schoolProfile, updateStudent, showToast } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudentForSKL, setSelectedStudentForSKL] = useState<Student | null>(null);

  // Grade IX students or alumni
  const grade9ClassIds = classes.filter(c => c.gradeLevel === 'IX').map(c => c.id);
  const grade9Students = students.filter(s => grade9ClassIds.includes(s.classId) || s.status === 'Lulus');

  const term = (searchTerm || '').toLowerCase();
  const filtered = grade9Students.filter(s =>
    (s.fullName || '').toLowerCase().includes(term) ||
    (s.nisn || '').includes(searchTerm)
  );

  const handleSetGraduate = (student: Student, isLulus: boolean) => {
    updateStudent(student.id, {
      status: isLulus ? 'Lulus' : 'Aktif',
      graduationYear: isLulus ? '2025' : undefined
    });
    showToast(`Status kelulusan ${student.fullName} berhasil diperbarui!`, 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-100 text-purple-700 rounded-xl">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Kelulusan Peserta Didik Kelas IX</h2>
            <p className="text-xs text-slate-500">Penetapan kelulusan, nomor Surat Keterangan Lulus (SKL), dan arsip penamatan SMP</p>
          </div>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari siswa kelas IX..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl text-xs"
          />
        </div>
      </div>

      {/* Graduation Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200/80">
              <tr>
                <th className="p-3.5 pl-5">Nama Lengkap Siswa</th>
                <th className="p-3.5">NISN / NIS</th>
                <th className="p-3.5">Kelas Asal</th>
                <th className="p-3.5 text-center">Status Kelulusan</th>
                <th className="p-3.5 text-right pr-5">Aksi / Cetak SKL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(st => {
                const cls = classes.find(c => c.id === st.classId);
                const isLulus = st.status === 'Lulus';
                return (
                  <tr key={st.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-3.5 pl-5">
                      <span className="font-bold text-slate-900 block">{st.fullName}</span>
                      <span className="text-[10px] text-slate-400">NIK: {st.nik}</span>
                    </td>
                    <td className="p-3.5 font-mono">
                      <span className="font-bold text-blue-700">{st.nisn}</span>
                      <span className="text-[10px] text-slate-400 block">{st.nis}</span>
                    </td>
                    <td className="p-3.5 font-semibold text-slate-800">{cls?.name || 'Kelas IX'}</td>
                    <td className="p-3.5 text-center">
                      {isLulus ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-800 font-bold rounded-full text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Lulus Tahun 2025
                        </span>
                      ) : (
                        <button
                          onClick={() => handleSetGraduate(st, true)}
                          className="px-3 py-1 bg-slate-100 hover:bg-emerald-50 hover:text-emerald-700 text-slate-600 rounded-lg text-[11px] font-semibold transition-colors"
                        >
                          Tetapkan LULUS
                        </button>
                      )}
                    </td>
                    <td className="p-3.5 pr-5 text-right space-x-2">
                      <button
                        onClick={() => setSelectedStudentForSKL(st)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-semibold transition-colors"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Cetak SKL Resmi
                      </button>
                      {isLulus && (
                        <button
                          onClick={() => handleSetGraduate(st, false)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg"
                          title="Batalkan Kelulusan"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* SKL Printable Modal */}
      {selectedStudentForSKL && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-800">Surat Keterangan Lulus (SKL) Sementara</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Cetak Dokumen
                </button>
                <button
                  onClick={() => setSelectedStudentForSKL(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Official Certificate Paper Container */}
            <div className="p-8 mt-4 border border-slate-300 rounded-xl bg-white text-slate-900 text-xs font-serif leading-relaxed print:m-0 print:border-none">
              <div className="text-center pb-4 border-b-2 border-slate-900 space-y-1">
                <h4 className="text-xs font-sans font-bold uppercase tracking-widest text-slate-600">
                  PEMERINTAH KOTA {schoolProfile.regency.toUpperCase()}
                </h4>
                <h3 className="text-sm font-sans font-bold uppercase tracking-wider text-slate-700">
                  DINAS PENDIDIKAN KOTA {schoolProfile.regency.toUpperCase()}
                </h3>
                <h2 className="text-base font-sans font-black uppercase tracking-wide text-slate-900">
                  {schoolProfile.name}
                </h2>
                <p className="text-[10px] font-sans text-slate-500">
                  {schoolProfile.address} | NPSN: {schoolProfile.npsn} | Email: {schoolProfile.email}
                </p>
              </div>

              <div className="text-center my-6">
                <h3 className="text-sm font-bold tracking-wider uppercase underline">SURAT KETERANGAN LULUS</h3>
                <p className="text-[11px] font-mono text-slate-600">Nomor: 421.3/SKL-{selectedStudentForSKL.nis}/SMP-MRD/2025</p>
              </div>

              <p className="text-justify mb-4">
                Kepala {schoolProfile.name} Kota {schoolProfile.regency}, menerangkan dengan sebenarnya bahwa peserta didik di bawah ini:
              </p>

              <div className="space-y-1.5 pl-6 my-4">
                <div className="grid grid-cols-3">
                  <span className="font-semibold">Nama Lengkap</span>
                  <span className="col-span-2 font-bold uppercase">: {selectedStudentForSKL.fullName}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="font-semibold">Tempat, Tanggal Lahir</span>
                  <span className="col-span-2">: {selectedStudentForSKL.birthPlace}, {selectedStudentForSKL.birthDate}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="font-semibold">Nomor Induk Siswa (NIS)</span>
                  <span className="col-span-2 font-mono">: {selectedStudentForSKL.nis}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="font-semibold">NISN</span>
                  <span className="col-span-2 font-mono">: {selectedStudentForSKL.nisn}</span>
                </div>
                <div className="grid grid-cols-3">
                  <span className="font-semibold">Nama Orang Tua / Wali</span>
                  <span className="col-span-2">: {selectedStudentForSKL.fatherName}</span>
                </div>
              </div>

              <p className="text-justify my-4">
                Berdasarkan kriteria kelulusan satuan pendidikan yang mengacu pada standar Kurikulum Merdeka Tahun Ajaran 2024/2025, peserta didik tersebut di atas dinyatakan:
              </p>

              <div className="p-3 my-4 text-center font-sans font-black text-lg bg-emerald-50 text-emerald-900 border-2 border-emerald-600 rounded-xl tracking-widest uppercase">
                LULUS
              </div>

              <p className="text-justify mb-8">
                Surat Keterangan ini berlaku sementara sampai dengan diterbitkannya Ijazah resmi dari Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi Republik Indonesia.
              </p>

              <div className="flex justify-end pt-4 font-sans text-xs">
                <div className="text-center w-56 space-y-16">
                  <div>
                    <p>{schoolProfile.regency}, 15 Juni 2025</p>
                    <p className="font-bold">Kepala Sekolah,</p>
                  </div>
                  <div>
                    <p className="font-bold underline uppercase">{schoolProfile.principalName}</p>
                    <p className="font-mono text-[10px] text-slate-500">NIP. {schoolProfile.principalNip}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
