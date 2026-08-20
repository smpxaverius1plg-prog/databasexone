import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Student } from '../../types';
import {
  Users,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  Printer,
  CreditCard,
  Edit2,
  Trash2,
  Eye,
  CheckCircle2,
  XCircle,
  FileSpreadsheet
} from 'lucide-react';
import { exportToExcel, importFromExcel } from '../../utils/excelExport';
import { ConfirmDialog } from '../common/NotificationToast';
import { CardStudentIdModal } from '../common/CardStudentIdModal';

export const StudentListView: React.FC = () => {
  const {
    students,
    classes,
    addStudent,
    updateStudent,
    deleteStudent,
    currentUser,
    showToast
  } = useApp();

  const [filterClass, setFilterClass] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('Aktif');
  const [filterGender, setFilterGender] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Modals
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [cardModalStudent, setCardModalStudent] = useState<Student | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Form State
  const [formState, setFormState] = useState<Partial<Student>>({
    nis: '',
    nisn: '',
    fullName: '',
    nik: '',
    gender: 'L',
    birthPlace: 'Palembang',
    birthDate: '2011-05-12',
    religion: 'Islam',
    address: '',
    phone: '',
    email: '',
    classId: classes[0]?.id || '',
    entryYear: '2024',
    status: 'Aktif',
    fatherName: '',
    fatherJob: '',
    motherName: '',
    motherJob: '',
    parentPhone: '',
    parentIncome: '< 3.000.000'
  });

  const canManage = currentUser.role === 'admin' || currentUser.role === 'tata_usaha' || currentUser.role === 'wali_kelas';

  const handleOpenAdd = () => {
    setSelectedStudent(null);
    setFormState({
      nis: '24' + Math.floor(1000 + Math.random() * 9000),
      nisn: '00' + Math.floor(10000000 + Math.random() * 90000000),
      fullName: '',
      nik: '16710' + Math.floor(10000000000 + Math.random() * 90000000000),
      gender: 'L',
      birthPlace: 'Palembang',
      birthDate: '2011-05-12',
      religion: 'Islam',
      address: 'Jl. Merdeka No. 12, Palembang',
      phone: '081234567890',
      email: '',
      classId: classes[0]?.id || '',
      entryYear: '2024',
      status: 'Aktif',
      fatherName: '',
      fatherJob: 'Karyawan Swasta',
      motherName: '',
      motherJob: 'Ibu Rumah Tangga',
      parentPhone: '081298765432',
      parentIncome: '3.000.000 - 5.000.000'
    });
    setIsFormModalOpen(true);
  };

  const handleOpenEdit = (st: Student) => {
    setSelectedStudent(st);
    setFormState(st);
    setIsFormModalOpen(true);
  };

  const handleOpenDetail = (st: Student) => {
    setSelectedStudent(st);
    setIsDetailModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedStudent) {
      updateStudent(selectedStudent.id, formState);
    } else {
      addStudent(formState as Omit<Student, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setIsFormModalOpen(false);
  };

  // Excel Export
  const handleExportExcel = () => {
    const dataToExport = filteredStudents.map(s => {
      const cls = classes.find(c => c.id === s.classId);
      return {
        'NIS': s.nis,
        'NISN': s.nisn,
        'Nama Lengkap': s.fullName,
        'L/P': s.gender,
        'Kelas': cls?.name || '-',
        'Tempat Lahir': s.birthPlace,
        'Tanggal Lahir': s.birthDate,
        'Agama': s.religion,
        'Alamat': s.address,
        'No. HP Siswa': s.phone || '-',
        'Nama Ayah': s.fatherName,
        'Pekerjaan Ayah': s.fatherJob || '-',
        'Nama Ibu': s.motherName,
        'Pekerjaan Ibu': s.motherJob || '-',
        'No. HP Orang Tua': s.parentPhone,
        'Penghasilan Ortu': s.parentIncome || '-',
        'Status': s.status
      };
    });
    exportToExcel(dataToExport, `Data_Peserta_Didik_SMP_${new Date().toISOString().split('T')[0]}`);
    showToast('Berhasil mengekspor data siswa ke format Excel!', 'success');
  };

  // Excel Import
  const handleImportExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      importFromExcel<any>(file, (rows) => {
        let imported = 0;
        rows.forEach(r => {
          if (r['Nama Lengkap'] || r['fullName']) {
            addStudent({
              nis: String(r['NIS'] || r['nis'] || Math.floor(10000 + Math.random() * 90000)),
              nisn: String(r['NISN'] || r['nisn'] || Math.floor(1000000000 + Math.random() * 9000000000)),
              fullName: r['Nama Lengkap'] || r['fullName'],
              nik: String(r['NIK'] || '1671000000000000'),
              gender: r['L/P'] === 'P' || r['gender'] === 'P' ? 'P' : 'L',
              birthPlace: r['Tempat Lahir'] || 'Palembang',
              birthDate: r['Tanggal Lahir'] || '2011-01-01',
              religion: r['Agama'] || 'Islam',
              address: r['Alamat'] || 'Jl. Contoh Alamat',
              phone: r['No. HP Siswa'] || '',
              classId: classes[0]?.id || '',
              entryYear: '2024',
              status: 'Aktif',
              fatherName: r['Nama Ayah'] || 'Nama Ayah',
              motherName: r['Nama Ibu'] || 'Nama Ibu',
              parentPhone: r['No. HP Orang Tua'] || '08123456789'
            });
            imported++;
          }
        });
        showToast(`Berhasil mengimpor ${imported} data peserta didik!`, 'success');
      });
    }
  };

  // Filtered Students
  const filteredStudents = students.filter(s => {
    const matchClass = filterClass === 'all' || s.classId === filterClass;
    const matchStatus = filterStatus === 'all' || s.status === filterStatus;
    const matchGender = filterGender === 'all' || s.gender === filterGender;
    const term = (searchTerm || '').toLowerCase();
    const matchSearch = (s.fullName || '').toLowerCase().includes(term) ||
      (s.nisn || '').includes(searchTerm) || (s.nis || '').includes(searchTerm);
    return matchClass && matchStatus && matchGender && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Buku Induk & Data Peserta Didik</h2>
            <p className="text-xs text-slate-500">Kelola identitas lengkap, orang tua/wali, dan status keaktifan siswa SMP</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {canManage && (
            <>
              <label className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl cursor-pointer transition-all">
                <Upload className="w-3.5 h-3.5" />
                <span>Import Excel</span>
                <input type="file" accept=".xlsx,.xls" onChange={handleImportExcel} className="hidden" />
              </label>

              <button
                onClick={handleExportExcel}
                className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-xl transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Excel</span>
              </button>

              <button
                onClick={handleOpenAdd}
                className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Siswa</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <span className="font-semibold text-slate-600">Kelas:</span>
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="p-1.5 border border-slate-200 rounded-lg font-medium"
            >
              <option value="all">Semua Kelas</option>
              {classes.map(c => (
                <option key={c.id} value={c.id}>{c.name} (Tingkat {c.gradeLevel})</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-slate-600">Status:</span>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="p-1.5 border border-slate-200 rounded-lg font-medium"
            >
              <option value="all">Semua Status</option>
              <option value="Aktif">Aktif</option>
              <option value="Mutasi Keluar">Mutasi Keluar</option>
              <option value="Lulus">Lulus</option>
              <option value="Drop Out">Drop Out</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="font-semibold text-slate-600">Gender:</span>
            <select
              value={filterGender}
              onChange={(e) => setFilterGender(e.target.value)}
              className="p-1.5 border border-slate-200 rounded-lg font-medium"
            >
              <option value="all">Semua (L/P)</option>
              <option value="L">Laki-Laki (L)</option>
              <option value="P">Perempuan (P)</option>
            </select>
          </div>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama, NIS, atau NISN..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between text-xs">
          <span className="font-bold text-slate-800">Menampilkan {filteredStudents.length} dari {students.length} Peserta Didik</span>
          <span className="text-slate-400">SMP Kurikulum Merdeka Fase D</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200/80">
              <tr>
                <th className="p-3.5 pl-5">Foto & Nama Lengkap</th>
                <th className="p-3.5">NIS / NISN</th>
                <th className="p-3.5">L/P</th>
                <th className="p-3.5">Kelas</th>
                <th className="p-3.5">TTL</th>
                <th className="p-3.5">Nama Orang Tua</th>
                <th className="p-3.5 text-center">Status</th>
                <th className="p-3.5 text-right pr-5">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map(student => {
                const cls = classes.find(c => c.id === student.classId);
                return (
                  <tr key={student.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-3.5 pl-5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg overflow-hidden bg-slate-200 shrink-0 flex items-center justify-center font-bold text-slate-500">
                          {student.photoUrl ? (
                            <img src={student.photoUrl} alt="" className="w-full h-full object-cover" />
                          ) : (
                            student.fullName.charAt(0)
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900">{student.fullName}</div>
                          <div className="text-[10px] text-slate-400 font-mono">NIK: {student.nik}</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-3.5 font-mono">
                      <div className="font-bold text-blue-700">{student.nisn}</div>
                      <div className="text-[10px] text-slate-400">NIS: {student.nis}</div>
                    </td>
                    <td className="p-3.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        student.gender === 'L' ? 'bg-blue-100 text-blue-700' : 'bg-pink-100 text-pink-700'
                      }`}>
                        {student.gender}
                      </span>
                    </td>
                    <td className="p-3.5 font-bold text-slate-800">
                      {cls?.name || '-'}
                    </td>
                    <td className="p-3.5">
                      <div>{student.birthPlace}</div>
                      <div className="text-[10px] text-slate-400 font-mono">{student.birthDate}</div>
                    </td>
                    <td className="p-3.5">
                      <div className="font-medium text-slate-800">A: {student.fatherName}</div>
                      <div className="text-[10px] text-slate-500">I: {student.motherName}</div>
                    </td>
                    <td className="p-3.5 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1 ${
                        student.status === 'Aktif'
                          ? 'bg-emerald-100 text-emerald-800'
                          : student.status === 'Lulus'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {student.status === 'Aktif' ? <CheckCircle2 className="w-3 h-3" /> : null}
                        {student.status}
                      </span>
                    </td>
                    <td className="p-3.5 pr-5 text-right space-x-1.5">
                      <button
                        onClick={() => handleOpenDetail(student)}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Lihat Detail Siswa"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => setCardModalStudent(student)}
                        className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                        title="Cetak Kartu Tanda Pelajar (KTPD)"
                      >
                        <CreditCard className="w-4 h-4" />
                      </button>

                      {canManage && (
                        <>
                          <button
                            onClick={() => handleOpenEdit(student)}
                            className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Edit Data"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setDeleteTargetId(student.id)}
                            className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                            title="Hapus Siswa"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      {isDetailModalOpen && selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div>
                <h3 className="text-base font-bold text-slate-800">Biodata Lengkap Peserta Didik</h3>
                <p className="text-xs text-slate-500">Nomor Induk Siswa Nasional: {selectedStudent.nisn}</p>
              </div>
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 text-xs">
              <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <h4 className="font-bold text-slate-800 pb-1 border-b border-slate-200">Data Pribadi</h4>
                <div><span className="text-slate-400 block">Nama Lengkap:</span><span className="font-bold text-slate-900">{selectedStudent.fullName}</span></div>
                <div><span className="text-slate-400 block">NIS / NISN / NIK:</span><span className="font-mono">{selectedStudent.nis} / {selectedStudent.nisn} / {selectedStudent.nik}</span></div>
                <div><span className="text-slate-400 block">Jenis Kelamin / Agama:</span><span>{selectedStudent.gender === 'L' ? 'Laki-Laki' : 'Perempuan'} • {selectedStudent.religion}</span></div>
                <div><span className="text-slate-400 block">Tempat, Tanggal Lahir:</span><span>{selectedStudent.birthPlace}, {selectedStudent.birthDate}</span></div>
                <div><span className="text-slate-400 block">Alamat Domisili:</span><span>{selectedStudent.address}</span></div>
                <div><span className="text-slate-400 block">No. Telepon / HP:</span><span>{selectedStudent.phone || '-'}</span></div>
              </div>

              <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <h4 className="font-bold text-slate-800 pb-1 border-b border-slate-200">Data Orang Tua / Wali</h4>
                <div><span className="text-slate-400 block">Nama Ayah Kandung:</span><span className="font-bold text-slate-900">{selectedStudent.fatherName}</span></div>
                <div><span className="text-slate-400 block">Pekerjaan Ayah:</span><span>{selectedStudent.fatherJob || '-'}</span></div>
                <div><span className="text-slate-400 block">Nama Ibu Kandung:</span><span className="font-bold text-slate-900">{selectedStudent.motherName}</span></div>
                <div><span className="text-slate-400 block">Pekerjaan Ibu:</span><span>{selectedStudent.motherJob || '-'}</span></div>
                <div><span className="text-slate-400 block">No. Telepon Orang Tua:</span><span className="font-mono text-blue-700">{selectedStudent.parentPhone}</span></div>
                <div><span className="text-slate-400 block">Rentang Penghasilan:</span><span>{selectedStudent.parentIncome || '-'}</span></div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
              <button
                onClick={() => setCardModalStudent(selectedStudent)}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5"
              >
                <CreditCard className="w-4 h-4" />
                Cetak KTPD
              </button>
              <button
                onClick={() => setIsDetailModalOpen(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
            <h3 className="text-base font-bold text-slate-800 mb-4">
              {selectedStudent ? 'Edit Data Peserta Didik' : 'Tambah Peserta Didik Baru'}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                <h4 className="font-bold text-slate-700">Identitas Siswa</h4>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">NISN (10 Digit)</label>
                    <input
                      type="text"
                      required
                      value={formState.nisn}
                      onChange={(e) => setFormState({ ...formState, nisn: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 font-mono font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">NIS Lokal</label>
                    <input
                      type="text"
                      required
                      value={formState.nis}
                      onChange={(e) => setFormState({ ...formState, nis: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 font-mono"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">NIK Siswa (16 Digit)</label>
                    <input
                      type="text"
                      value={formState.nik}
                      onChange={(e) => setFormState({ ...formState, nik: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-2">
                    <label className="font-semibold text-slate-700 block mb-1">Nama Lengkap</label>
                    <input
                      type="text"
                      required
                      value={formState.fullName}
                      onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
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
                    <label className="font-semibold text-slate-700 block mb-1">Tempat Lahir</label>
                    <input
                      type="text"
                      value={formState.birthPlace}
                      onChange={(e) => setFormState({ ...formState, birthPlace: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Tanggal Lahir</label>
                    <input
                      type="date"
                      value={formState.birthDate}
                      onChange={(e) => setFormState({ ...formState, birthDate: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Agama</label>
                    <select
                      value={formState.religion}
                      onChange={(e) => setFormState({ ...formState, religion: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200"
                    >
                      <option value="Islam">Islam</option>
                      <option value="Kristen Protestan">Kristen Protestan</option>
                      <option value="Katolik">Katolik</option>
                      <option value="Hindu">Hindu</option>
                      <option value="Buddha">Buddha</option>
                      <option value="Konghucu">Konghucu</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Rombel Kelas</label>
                    <select
                      value={formState.classId}
                      onChange={(e) => setFormState({ ...formState, classId: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                    >
                      {classes.map(c => (
                        <option key={c.id} value={c.id}>{c.name} (Tingkat {c.gradeLevel})</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Status Siswa</label>
                    <select
                      value={formState.status}
                      onChange={(e) => setFormState({ ...formState, status: e.target.value as any })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 font-semibold"
                    >
                      <option value="Aktif">Aktif</option>
                      <option value="Mutasi Keluar">Mutasi Keluar</option>
                      <option value="Lulus">Lulus</option>
                      <option value="Drop Out">Drop Out</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Data Orang Tua */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-3">
                <h4 className="font-bold text-slate-700">Data Orang Tua / Wali</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Nama Ayah</label>
                    <input
                      type="text"
                      value={formState.fatherName}
                      onChange={(e) => setFormState({ ...formState, fatherName: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Pekerjaan Ayah</label>
                    <input
                      type="text"
                      value={formState.fatherJob}
                      onChange={(e) => setFormState({ ...formState, fatherJob: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">Nama Ibu</label>
                    <input
                      type="text"
                      value={formState.motherName}
                      onChange={(e) => setFormState({ ...formState, motherName: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">No. HP Orang Tua / WhatsApp</label>
                    <input
                      type="text"
                      value={formState.parentPhone}
                      onChange={(e) => setFormState({ ...formState, parentPhone: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-slate-200 font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsFormModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-slate-600 hover:bg-slate-100 font-medium"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-sm"
                >
                  Simpan Data Siswa
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Printable Student Badge Modal */}
      <CardStudentIdModal
        student={cardModalStudent}
        onClose={() => setCardModalStudent(null)}
      />

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="Hapus Data Peserta Didik?"
        message="Apakah Anda yakin ingin menghapus data siswa ini? Seluruh data nilai dan absensi siswa ini akan dihapus permanen."
        confirmLabel="Hapus Siswa"
        isDestructive={true}
        onConfirm={() => {
          if (deleteTargetId) {
            deleteStudent(deleteTargetId);
            setDeleteTargetId(null);
          }
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
