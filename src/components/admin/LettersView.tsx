import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SchoolLetter } from '../../types';
import { Mail, Plus, Search, Filter, Printer, FileText, Download, Check, Eye } from 'lucide-react';
import { exportToExcel } from '../../utils/excelExport';

export const LettersView: React.FC = () => {
  const {
    schoolLetters,
    addSchoolLetter,
    students,
    teachers,
    schoolProfile,
    currentUser,
    showToast
  } = useApp();

  const [activeTab, setActiveTab] = useState<'Keluar' | 'Masuk'>('Keluar');
  const [searchTerm, setSearchTerm] = useState('');
  const [isGeneratorOpen, setIsGeneratorOpen] = useState(false);
  const [selectedLetterForPrint, setSelectedLetterForPrint] = useState<SchoolLetter | null>(null);

  // Generator State
  const [letterType, setLetterType] = useState<'Keterangan_Siswa' | 'Tugas_Guru' | 'Undangan'>('Keterangan_Siswa');
  const [selectedStudentId, setSelectedStudentId] = useState(students[0]?.id || '');
  const [selectedTeacherId, setSelectedTeacherId] = useState(teachers[0]?.id || '');
  const [purpose, setPurpose] = useState('Persyaratan pengajuan beasiswa dan tunjangan anak PNS');
  const [destination, setDestination] = useState('Instansi Terkait');

  const filtered = schoolLetters.filter(l => {
    const matchType = l.type === activeTab;
    const term = (searchTerm || '').toLowerCase();
    const matchSearch = (l.letterNumber || '').toLowerCase().includes(term) ||
      (l.subject || '').toLowerCase().includes(term) ||
      (l.recipient && (l.recipient || '').toLowerCase().includes(term));
    return matchType && matchSearch;
  });

  const handleGenerateLetter = (e: React.FormEvent) => {
    e.preventDefault();
    const dateStr = new Date().toISOString().split('T')[0];
    const rndNum = Math.floor(100 + Math.random() * 900);

    let num = '';
    let subj = '';
    let recip = '';
    let cont = '';

    if (letterType === 'Keterangan_Siswa') {
      const st = students.find(s => s.id === selectedStudentId);
      num = `421.3/${rndNum}/SMP-MRD/AKT/2025`;
      subj = `Surat Keterangan Aktif Belajar - ${st?.fullName}`;
      recip = destination;
      cont = `Menerangkan dengan sesungguhnya bahwa ${st?.fullName} (NISN: ${st?.nisn}) adalah benar siswa aktif kelas SMP Negeri 1 Merdeka Tahun Pelajaran 2024/2025. Surat ini diterbitkan untuk keperluan ${purpose}.`;
    } else {
      const tch = teachers.find(t => t.id === selectedTeacherId);
      num = `090/${rndNum}/ST-GURU/SMP/2025`;
      subj = `Surat Tugas Mengikuti Kegiatan - ${tch?.fullName}`;
      recip = tch?.fullName || '';
      cont = `Memberikan tugas kepada ${tch?.fullName}, ${tch?.title} (NIP. ${tch?.nip}) untuk menghadiri ${purpose}.`;
    }

    const newLetter = addSchoolLetter({
      type: 'Keluar',
      letterNumber: num,
      category: letterType === 'Keterangan_Siswa' ? 'Keterangan' : 'Tugas',
      subject: subj,
      recipient: recip,
      date: dateStr,
      content: cont
    });

    setIsGeneratorOpen(false);
    setSelectedLetterForPrint(newLetter);
    showToast('Surat resmi berhasil digenerate dan dicatat ke buku agenda!', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-100 text-purple-700 rounded-xl">
            <Mail className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Administrasi Persuratan & Tata Usaha</h2>
            <p className="text-xs text-slate-500">Buku agenda surat masuk, surat keluar, dan generator surat keterangan resmi</p>
          </div>
        </div>

        <button
          onClick={() => setIsGeneratorOpen(true)}
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Surat Keterangan / Tugas</span>
        </button>
      </div>

      {/* Tabs & Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('Keluar')}
            className={`px-4 py-1.5 rounded-lg font-bold ${
              activeTab === 'Keluar' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
            }`}
          >
            Agenda Surat Keluar ({schoolLetters.filter(l => l.type === 'Keluar').length})
          </button>
          <button
            onClick={() => setActiveTab('Masuk')}
            className={`px-4 py-1.5 rounded-lg font-bold ${
              activeTab === 'Masuk' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
            }`}
          >
            Buku Surat Masuk ({schoolLetters.filter(l => l.type === 'Masuk').length})
          </button>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nomor surat atau perihal..."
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
                <th className="p-3.5 pl-5">Nomor Surat</th>
                <th className="p-3.5">Perihal / Isi Ringkas</th>
                <th className="p-3.5">Kategori</th>
                <th className="p-3.5">{activeTab === 'Keluar' ? 'Tujuan / Penerima' : 'Pengirim'}</th>
                <th className="p-3.5">Tanggal</th>
                <th className="p-3.5 text-right pr-5">Aksi / Cetak</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(l => (
                <tr key={l.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="p-3.5 pl-5 font-mono font-bold text-blue-700">{l.letterNumber}</td>
                  <td className="p-3.5 font-bold text-slate-900">{l.subject}</td>
                  <td className="p-3.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 font-semibold text-[10px]">
                      {l.category}
                    </span>
                  </td>
                  <td className="p-3.5 font-medium text-slate-800">{l.recipient || l.sender || '-'}</td>
                  <td className="p-3.5 text-slate-500 font-mono">{l.date}</td>
                  <td className="p-3.5 pr-5 text-right">
                    <button
                      onClick={() => setSelectedLetterForPrint(l)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg font-semibold transition-colors"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Cetak Surat
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Generator Modal */}
      {isGeneratorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-4">Pembuat Surat Resmi Sekolah</h3>

            <form onSubmit={handleGenerateLetter} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Jenis Surat</label>
                <select
                  value={letterType}
                  onChange={(e) => setLetterType(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-bold text-blue-700"
                >
                  <option value="Keterangan_Siswa">Surat Keterangan Aktif Siswa</option>
                  <option value="Tugas_Guru">Surat Tugas Kegiatan Guru / Staf</option>
                </select>
              </div>

              {letterType === 'Keterangan_Siswa' ? (
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Pilih Siswa</label>
                  <select
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                  >
                    {students.map(s => (
                      <option key={s.id} value={s.id}>{s.fullName} ({s.nisn})</option>
                    ))}
                  </select>
                </div>
              ) : (
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Pilih Guru / Staf Bertugas</label>
                  <select
                    value={selectedTeacherId}
                    onChange={(e) => setSelectedTeacherId(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                  >
                    {teachers.map(t => (
                      <option key={t.id} value={t.id}>{t.fullName}, {t.title}</option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Keperluan / Keterangan</label>
                <textarea
                  rows={2}
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Tujuan Instansi</label>
                <input
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsGeneratorOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-sm"
                >
                  Generate Surat
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Official Printed Document Preview Modal */}
      {selectedLetterForPrint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-800">Pratinjau Dokumen Surat Resmi</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Cetak Dokumen
                </button>
                <button
                  onClick={() => setSelectedLetterForPrint(null)}
                  className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Letter Paper Container */}
            <div className="p-8 mt-4 border border-slate-300 rounded-xl bg-white text-slate-900 text-xs font-serif leading-relaxed">
              <div className="text-center pb-4 border-b-2 border-slate-900 space-y-1">
                <h4 className="text-xs font-sans font-bold uppercase tracking-wider text-slate-600">
                  PEMERINTAH KOTA {schoolProfile.regency.toUpperCase()}
                </h4>
                <h3 className="text-xs font-sans font-bold uppercase tracking-wider text-slate-700">
                  DINAS PENDIDIKAN
                </h3>
                <h2 className="text-base font-sans font-black uppercase text-slate-900">
                  {schoolProfile.name}
                </h2>
                <p className="text-[10px] font-sans text-slate-500">
                  {schoolProfile.address} | Telp: {schoolProfile.phone} | NPSN: {schoolProfile.npsn}
                </p>
              </div>

              <div className="text-center my-6">
                <h3 className="text-sm font-sans font-bold tracking-wider uppercase underline">
                  {selectedLetterForPrint.category === 'Keterangan' ? 'SURAT KETERANGAN AKTIF' : 'SURAT TUGAS'}
                </h3>
                <p className="text-[11px] font-mono text-slate-600">Nomor: {selectedLetterForPrint.letterNumber}</p>
              </div>

              <p className="text-justify my-4">
                Yang bertanda tangan di bawah ini Kepala {schoolProfile.name}, dengan ini menerangkan:
              </p>

              <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl my-4 space-y-2">
                <p className="font-sans font-medium text-slate-800 leading-relaxed">
                  {selectedLetterForPrint.content}
                </p>
              </div>

              <p className="text-justify my-4">
                Demikian surat ini dibuat dengan sebenarnya untuk dapat dipergunakan sebagaimana mestinya.
              </p>

              <div className="flex justify-end pt-8 font-sans">
                <div className="text-center w-56 space-y-16">
                  <div>
                    <p>{schoolProfile.regency}, {selectedLetterForPrint.date}</p>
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
