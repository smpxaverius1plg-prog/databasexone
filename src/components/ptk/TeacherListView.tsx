import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Teacher } from '../../types';
import {
  Briefcase,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Edit2,
  Trash2,
  Eye,
  CheckCircle2,
  Award,
  BookOpen,
  Clock
} from 'lucide-react';
import { exportToExcel } from '../../utils/excelExport';
import { ConfirmDialog } from '../common/NotificationToast';

export const TeacherListView: React.FC = () => {
  const {
    teachers,
    subjects,
    addTeacher,
    updateTeacher,
    deleteTeacher,
    currentUser,
    showToast
  } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterEmployment, setFilterEmployment] = useState('all');
  const [filterCertification, setFilterCertification] = useState('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Form State
  const [formState, setFormState] = useState<Partial<Teacher>>({
    nip: '',
    nuptk: '',
    fullName: '',
    title: 'S.Pd.',
    nik: '',
    gender: 'L',
    birthPlace: 'Palembang',
    birthDate: '1985-06-15',
    employmentStatus: 'PNS',
    rank: 'Penata Tk. I / III-d',
    position: 'Guru Madya',
    isCertified: true,
    weeklyTeachingHours: 24,
    educationLevel: 'S1',
    major: 'Pendidikan',
    university: 'Universitas Sriwijaya',
    graduationYear: '2008',
    email: '',
    phone: '',
    address: 'Palembang',
    isActive: true
  });

  const canManage = currentUser.role === 'admin' || currentUser.role === 'kepala_sekolah' || currentUser.role === 'tata_usaha';

  const handleOpenAdd = () => {
    setSelectedTeacher(null);
    setFormState({
      nip: '19850615' + Math.floor(1000000000 + Math.random() * 9000000000),
      nuptk: '764575' + Math.floor(1000000000 + Math.random() * 9000000000),
      fullName: '',
      title: 'S.Pd.',
      nik: '16710' + Math.floor(10000000000 + Math.random() * 90000000000),
      gender: 'L',
      birthPlace: 'Palembang',
      birthDate: '1985-06-15',
      employmentStatus: 'PNS',
      rank: 'Penata / III-c',
      position: 'Guru Muda',
      isCertified: true,
      weeklyTeachingHours: 24,
      educationLevel: 'S1',
      major: 'Pendidikan Matematika',
      university: 'Universitas Sriwijaya',
      graduationYear: '2008',
      email: 'guru@smp.sch.id',
      phone: '0812' + Math.floor(10000000 + Math.random() * 90000000),
      address: 'Jl. Ahmad Yani No. 45, Palembang',
      isActive: true
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (tch: Teacher) => {
    setSelectedTeacher(tch);
    setFormState(tch);
    setIsModalOpen(true);
  };

  const handleOpenDetail = (tch: Teacher) => {
    setSelectedTeacher(tch);
    setIsDetailModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedTeacher) {
      updateTeacher(selectedTeacher.id, formState);
    } else {
      addTeacher(formState as Omit<Teacher, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setIsModalOpen(false);
  };

  const handleExport = () => {
    const data = filteredTeachers.map(t => ({
      'NIP': t.nip || '-',
      'NUPTK': t.nuptk || '-',
      'Nama Lengkap': `${t.fullName}, ${t.title}`,
      'L/P': t.gender,
      'Status Kepegawaian': t.employmentStatus,
      'Pangkat / Golongan': t.rank || '-',
      'Jabatan': t.position,
      'Sertifikasi Pendidik': t.isCertified ? 'Sudah Sertifikasi' : 'Belum',
      'Beban Mengajar': `${t.weeklyTeachingHours} JP/Minggu`,
      'Pendidikan Terakhir': `${t.educationLevel} ${t.major} - ${t.university}`,
      'No. HP': t.phone,
      'Email': t.email
    }));
    exportToExcel(data, `Data_Guru_SMP_${new Date().toISOString().split('T')[0]}`);
    showToast('Data guru berhasil diekspor ke Excel!', 'success');
  };

  const filteredTeachers = teachers.filter(t => {
    const matchEmp = filterEmployment === 'all' || t.employmentStatus === filterEmployment;
    const matchCert = filterCertification === 'all' || (filterCertification === 'true' ? t.isCertified : !t.isCertified);
    const term = (searchTerm || '').toLowerCase();
    const matchSearch = (t.fullName || '').toLowerCase().includes(term) ||
      (t.nip || '').includes(searchTerm) || (t.nuptk || '').includes(searchTerm) ||
      (t.position || '').toLowerCase().includes(term);
    return matchEmp && matchCert && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Data Pendidik / Guru (PTK)</h2>
            <p className="text-xs text-slate-500">Profil tenaga pendidik, nomor kepegawaian (NIP/NUPTK), dan sertifikasi guru SMP</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExport}
            className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-xl transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Excel</span>
          </button>

          {canManage && (
            <button
              onClick={handleOpenAdd}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Guru</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-slate-600">Status Kepegawaian:</span>
            <select
              value={filterEmployment}
              onChange={(e) => setFilterEmployment(e.target.value)}
              className="p-1.5 border border-slate-200 rounded-lg font-medium"
            >
              <option value="all">Semua Status (PNS, PPPK, Honorer)</option>
              <option value="PNS">PNS</option>
              <option value="PPPK">PPPK</option>
              <option value="Honorer">Honorer / GTT</option>
              <option value="GTY">GTY</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-slate-600">Sertifikasi:</span>
            <select
              value={filterCertification}
              onChange={(e) => setFilterCertification(e.target.value)}
              className="p-1.5 border border-slate-200 rounded-lg font-medium"
            >
              <option value="all">Semua</option>
              <option value="true">Tersertifikasi (Gr.)</option>
              <option value="false">Belum Sertifikasi</option>
            </select>
          </div>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama guru, NIP, NUPTK..."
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
                <th className="p-3.5 pl-5">Nama Guru & Gelar</th>
                <th className="p-3.5">NIP / NUPTK</th>
                <th className="p-3.5">Status & Golongan</th>
                <th className="p-3.5">Jabatan Pokok</th>
                <th className="p-3.5 text-center">Beban Mengajar</th>
                <th className="p-3.5 text-center">Sertifikasi</th>
                <th className="p-3.5 text-right pr-5">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTeachers.map(tch => (
                <tr key={tch.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="p-3.5 pl-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg overflow-hidden bg-emerald-100 text-emerald-800 shrink-0 flex items-center justify-center font-bold">
                        {tch.fullName.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{tch.fullName}, {tch.title}</div>
                        <div className="text-[10px] text-slate-400">{tch.educationLevel} {tch.major}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-3.5 font-mono">
                    <div className="font-semibold text-slate-800">{tch.nip || '-'}</div>
                    <div className="text-[10px] text-slate-400">NUPTK: {tch.nuptk || '-'}</div>
                  </td>
                  <td className="p-3.5">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      tch.employmentStatus === 'PNS' ? 'bg-purple-100 text-purple-700' :
                      tch.employmentStatus === 'PPPK' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {tch.employmentStatus}
                    </span>
                    <div className="text-[10px] text-slate-500 mt-0.5">{tch.rank || '-'}</div>
                  </td>
                  <td className="p-3.5 font-semibold text-slate-800">
                    {tch.position}
                  </td>
                  <td className="p-3.5 text-center">
                    <div className="inline-flex items-center gap-1 font-bold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-lg text-[11px]">
                      <Clock className="w-3 h-3 text-blue-600" />
                      <span>{tch.weeklyTeachingHours} JP/mg</span>
                    </div>
                  </td>
                  <td className="p-3.5 text-center">
                    {tch.isCertified ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-full font-bold text-[10px]">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        Tersertifikasi
                      </span>
                    ) : (
                      <span className="text-slate-400 text-[10px]">Belum</span>
                    )}
                  </td>
                  <td className="p-3.5 pr-5 text-right space-x-1.5">
                    <button
                      onClick={() => handleOpenDetail(tch)}
                      className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Lihat Detail Guru"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    {canManage && (
                      <>
                        <button
                          onClick={() => handleOpenEdit(tch)}
                          className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                          title="Edit Guru"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteTargetId(tch.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Hapus Guru"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {isDetailModalOpen && selectedTeacher && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-800">Biodata Lengkap Tenaga Pendidik</h3>
              <button onClick={() => setIsDetailModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700">✕</button>
            </div>

            <div className="space-y-4 my-6 text-xs">
              <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-extrabold text-xl shadow-md">
                  {selectedTeacher.fullName.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{selectedTeacher.fullName}, {selectedTeacher.title}</h4>
                  <p className="text-slate-500 font-mono text-[11px]">NIP: {selectedTeacher.nip || '-'}</p>
                  <p className="text-blue-700 font-medium text-[11px]">{selectedTeacher.position} • {selectedTeacher.rank}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5">
                  <span className="font-bold text-slate-700 block pb-1 border-b border-slate-200">Kualifikasi Akademik</span>
                  <p><span className="text-slate-400">Jenjang:</span> {selectedTeacher.educationLevel}</p>
                  <p><span className="text-slate-400">Jurusan:</span> {selectedTeacher.major}</p>
                  <p><span className="text-slate-400">Kampus:</span> {selectedTeacher.university}</p>
                  <p><span className="text-slate-400">Lulus Tahun:</span> {selectedTeacher.graduationYear}</p>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1.5">
                  <span className="font-bold text-slate-700 block pb-1 border-b border-slate-200">Kontak & Alamat</span>
                  <p><span className="text-slate-400">No. HP:</span> {selectedTeacher.phone}</p>
                  <p><span className="text-slate-400">Email:</span> {selectedTeacher.email}</p>
                  <p><span className="text-slate-400">Alamat:</span> {selectedTeacher.address}</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t border-slate-100">
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-semibold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <h3 className="text-base font-bold text-slate-800 mb-4">
              {selectedTeacher ? 'Edit Data Pendidik' : 'Tambah Guru Baru'}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2">
                  <label className="font-semibold text-slate-700 block mb-1">Nama Lengkap Guru (tanpa gelar)</label>
                  <input
                    type="text"
                    required
                    value={formState.fullName}
                    onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Gelar Akademik</label>
                  <input
                    type="text"
                    placeholder="S.Pd., M.Pd."
                    value={formState.title}
                    onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">NIP (18 Digit)</label>
                  <input
                    type="text"
                    value={formState.nip}
                    onChange={(e) => setFormState({ ...formState, nip: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">NUPTK (16 Digit)</label>
                  <input
                    type="text"
                    value={formState.nuptk}
                    onChange={(e) => setFormState({ ...formState, nuptk: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Jenis Kelamin</label>
                  <select
                    value={formState.gender}
                    onChange={(e) => setFormState({ ...formState, gender: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  >
                    <option value="L">Laki-Laki (L)</option>
                    <option value="P">Perempuan (P)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Status Kepegawaian</label>
                  <select
                    value={formState.employmentStatus}
                    onChange={(e) => setFormState({ ...formState, employmentStatus: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-semibold"
                  >
                    <option value="PNS">PNS</option>
                    <option value="PPPK">PPPK</option>
                    <option value="Honorer">Honorer / GTT</option>
                    <option value="GTY">GTY</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Pangkat / Golongan</label>
                  <input
                    type="text"
                    placeholder="Penata / III-c"
                    value={formState.rank}
                    onChange={(e) => setFormState({ ...formState, rank: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Jabatan Fungsional</label>
                  <input
                    type="text"
                    value={formState.position}
                    onChange={(e) => setFormState({ ...formState, position: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Beban Mengajar (JP/Minggu)</label>
                  <input
                    type="number"
                    min={1}
                    max={40}
                    value={formState.weeklyTeachingHours}
                    onChange={(e) => setFormState({ ...formState, weeklyTeachingHours: Number(e.target.value) })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Status Sertifikasi Pendidik</label>
                  <select
                    value={formState.isCertified ? 'true' : 'false'}
                    onChange={(e) => setFormState({ ...formState, isCertified: e.target.value === 'true' })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                  >
                    <option value="true">Sudah Bersertifikat Pendidik (Gr.)</option>
                    <option value="false">Belum Bersertifikat Pendidik</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">No. HP / WhatsApp</label>
                  <input
                    type="text"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Email Resmi</label>
                  <input
                    type="email"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  />
                </div>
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
                  Simpan Guru
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="Hapus Data Guru?"
        message="Apakah Anda yakin ingin menghapus data tenaga pendidik ini?"
        confirmLabel="Hapus Guru"
        isDestructive={true}
        onConfirm={() => {
          if (deleteTargetId) {
            deleteTeacher(deleteTargetId);
            setDeleteTargetId(null);
          }
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
