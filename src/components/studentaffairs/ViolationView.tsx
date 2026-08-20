import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Violation } from '../../types';
import { AlertTriangle, Plus, Search, Filter, Trash2, Printer, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { exportToExcel } from '../../utils/excelExport';
import { ConfirmDialog } from '../common/NotificationToast';

export const ViolationView: React.FC = () => {
  const {
    violations,
    students,
    schoolProfile,
    addViolation,
    deleteViolation,
    currentUser,
    showToast
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [selectedViolationForLetter, setSelectedViolationForLetter] = useState<Violation | null>(null);

  // Form State
  const [studentId, setStudentId] = useState(students[0]?.id || '');
  const [violationName, setViolationName] = useState('');
  const [category, setCategory] = useState<Violation['category']>('Ringan');
  const [points, setPoints] = useState(5);
  const [date, setDate] = useState('2025-02-10');
  const [actionTaken, setActionTaken] = useState('Teguran lisan dan bimbingan wali kelas');
  const [reportedBy, setReportedBy] = useState('Guru Piket / BK');

  const canManage = currentUser.role === 'admin' || currentUser.role === 'guru' || currentUser.role === 'tata_usaha';

  const handleOpenAdd = () => {
    setViolationName('');
    setCategory('Ringan');
    setPoints(5);
    setDate('2025-02-10');
    setActionTaken('Bimbingan konseling dan surat pernyataan');
    setReportedBy('Guru BK / Wali Kelas');
    setIsModalOpen(true);
  };

  const handleCategoryChange = (cat: Violation['category']) => {
    setCategory(cat);
    if (cat === 'Ringan') setPoints(5);
    else if (cat === 'Sedang') setPoints(20);
    else setPoints(50);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addViolation({
      studentId,
      violationName,
      category,
      points,
      date,
      actionTaken,
      reportedBy,
      isResolved: false
    });
    setIsModalOpen(false);
  };

  const filtered = violations.filter(v => {
    const st = students.find(s => s.id === v.studentId);
    const matchCategory = filterCategory === 'all' || v.category === filterCategory;
    const term = (searchTerm || '').toLowerCase();
    const matchSearch = (v.violationName || '').toLowerCase().includes(term) ||
      (st && (st.fullName || '').toLowerCase().includes(term));
    return matchCategory && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-rose-100 text-rose-700 rounded-xl">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Tata Tertib & Poin Pelanggaran Siswa</h2>
            <p className="text-xs text-slate-500">Pencatatan pelanggaran disiplin, akumulasi poin, serta surat pemanggilan orang tua</p>
          </div>
        </div>

        {canManage && (
          <button
            onClick={handleOpenAdd}
            className="flex items-center gap-1.5 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Catat Pelanggaran</span>
          </button>
        )}
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="font-semibold text-slate-600">Kategori:</span>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="p-1.5 border border-slate-200 rounded-lg font-medium"
          >
            <option value="all">Semua Kategori</option>
            <option value="Ringan">Pelanggaran Ringan</option>
            <option value="Sedang">Pelanggaran Sedang</option>
            <option value="Berat">Pelanggaran Berat</option>
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari siswa atau jenis pelanggaran..."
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
                <th className="p-3.5 pl-5">Nama Siswa</th>
                <th className="p-3.5">Bentuk Pelanggaran</th>
                <th className="p-3.5 text-center">Poin</th>
                <th className="p-3.5">Kategori</th>
                <th className="p-3.5">Tindak Lanjut Pembinaan</th>
                <th className="p-3.5 text-right pr-5">Aksi / Surat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(v => {
                const st = students.find(s => s.id === v.studentId);
                return (
                  <tr key={v.id} className="hover:bg-rose-50/30 transition-colors">
                    <td className="p-3.5 pl-5">
                      <span className="font-bold text-slate-900 block">{st?.fullName || 'Peserta Didik'}</span>
                      <span className="text-[10px] text-slate-400 font-mono">NISN: {st?.nisn || '-'}</span>
                    </td>
                    <td className="p-3.5">
                      <span className="font-bold text-slate-800 block">{v.violationName}</span>
                      <span className="text-[10px] text-slate-400">Tanggal: {v.date}</span>
                    </td>
                    <td className="p-3.5 text-center">
                      <span className="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 font-black text-[11px] font-mono">
                        +{v.points} Poin
                      </span>
                    </td>
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded font-bold text-[10px] ${
                        v.category === 'Ringan' ? 'bg-amber-100 text-amber-800' :
                        v.category === 'Sedang' ? 'bg-orange-100 text-orange-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {v.category}
                      </span>
                    </td>
                    <td className="p-3.5 font-medium text-slate-700">
                      {v.actionTaken}
                    </td>
                    <td className="p-3.5 pr-5 text-right space-x-2">
                      <button
                        onClick={() => setSelectedViolationForLetter(v)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg font-semibold transition-colors"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        Surat Panggilan
                      </button>

                      {canManage && (
                        <button
                          onClick={() => setDeleteTargetId(v.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg"
                        >
                          <Trash2 className="w-4 h-4" />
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

      {/* Modal Add */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-4">Catat Pelanggaran Tata Tertib</h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Peserta Didik</label>
                <select
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                >
                  {students.map(s => (
                    <option key={s.id} value={s.id}>{s.fullName} ({s.nisn})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Bentuk Pelanggaran</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Terlambat masuk sekolah > 3 kali"
                  value={violationName}
                  onChange={(e) => setViolationName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Kategori Bobot</label>
                  <select
                    value={category}
                    onChange={(e) => handleCategoryChange(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-bold text-rose-700"
                  >
                    <option value="Ringan">Ringan (5 Poin)</option>
                    <option value="Sedang">Sedang (20 Poin)</option>
                    <option value="Berat">Berat (50 Poin)</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Poin Pelanggaran</label>
                  <input
                    type="number"
                    value={points}
                    onChange={(e) => setPoints(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-black text-rose-700 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Tindak Lanjut Pembinaan</label>
                <textarea
                  rows={2}
                  value={actionTaken}
                  onChange={(e) => setActionTaken(e.target.value)}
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
                  className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold shadow-sm"
                >
                  Simpan Catatan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Official Parent Call Letter Modal */}
      {selectedViolationForLetter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-800">Surat Pemanggilan Orang Tua / Wali</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Cetak Surat
                </button>
                <button
                  onClick={() => setSelectedViolationForLetter(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Paper Container */}
            <div className="p-8 mt-4 border border-slate-300 rounded-xl bg-white text-slate-900 text-xs font-serif leading-relaxed">
              <div className="text-center pb-4 border-b-2 border-slate-900 space-y-1">
                <h3 className="text-xs font-sans font-bold uppercase tracking-wider text-slate-700">
                  DINAS PENDIDIKAN KOTA {schoolProfile.regency.toUpperCase()}
                </h3>
                <h2 className="text-base font-sans font-black uppercase text-slate-900">
                  {schoolProfile.name}
                </h2>
                <p className="text-[10px] font-sans text-slate-500">
                  {schoolProfile.address} | Telp: {schoolProfile.phone}
                </p>
              </div>

              <div className="flex justify-between my-6 font-sans">
                <div>
                  <p>Nomor : 421.3/BK-089/SMP/2025</p>
                  <p>Lamp. : -</p>
                  <p>Hal &nbsp;&nbsp;: <span className="font-bold underline">Pemanggilan Orang Tua / Wali Murid</span></p>
                </div>
                <div className="text-right">
                  <p>{schoolProfile.regency}, 17 Februari 2025</p>
                </div>
              </div>

              <p className="font-sans">
                Kepada Yth.<br />
                Bapak/Ibu Orang Tua/Wali dari <b>{students.find(s => s.id === selectedViolationForLetter.studentId)?.fullName}</b><br />
                di Tempat
              </p>

              <p className="my-4 text-justify font-sans">
                Dengan hormat, sehubungan dengan pembinaan kedisiplinan peserta didik di {schoolProfile.name}, kami mengharap kehadiran Bapak/Ibu pada:
              </p>

              <div className="pl-6 space-y-1 my-3 font-sans">
                <p>Hari / Tanggal : Kamis, 20 Februari 2025</p>
                <p>Waktu &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: Pukul 09.00 WIB s.d. Selesai</p>
                <p>Tempat &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: Ruang Bimbingan Konseling (BK)</p>
                <p>Keperluan &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;: Konsultasi tindak lanjut ({selectedViolationForLetter.violationName})</p>
              </div>

              <p className="my-4 text-justify font-sans">
                Demikian surat pemanggilan ini kami sampaikan. Atas perhatian dan kerja sama yang baik, kami ucapkan terima kasih.
              </p>

              <div className="flex justify-end pt-6 font-sans">
                <div className="text-center w-52 space-y-16">
                  <div>
                    <p>Guru BK / Wali Kelas,</p>
                  </div>
                  <div>
                    <p className="font-bold underline uppercase">TIM BIMBINGAN KONSELING</p>
                    <p className="text-[10px] text-slate-500">NIP. 198204122008012011</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="Hapus Catatan Pelanggaran?"
        message="Apakah Anda yakin ingin menghapus data pelanggaran tata tertib ini?"
        confirmLabel="Hapus"
        isDestructive={true}
        onConfirm={() => {
          if (deleteTargetId) {
            deleteViolation(deleteTargetId);
            setDeleteTargetId(null);
          }
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
