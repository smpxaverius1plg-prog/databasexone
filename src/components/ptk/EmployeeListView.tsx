import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Employee } from '../../types';
import { Users, Plus, Search, Filter, Download, Edit2, Trash2, Phone, Mail, Shield } from 'lucide-react';
import { exportToExcel } from '../../utils/excelExport';
import { ConfirmDialog } from '../common/NotificationToast';

export const EmployeeListView: React.FC = () => {
  const { employees, addEmployee, updateEmployee, deleteEmployee, currentUser, showToast } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Form
  const [formState, setFormState] = useState<Partial<Employee>>({
    nip: '',
    fullName: '',
    nik: '',
    gender: 'L',
    role: 'Tata Usaha',
    employmentStatus: 'PNS',
    phone: '',
    email: '',
    address: 'Palembang',
    isActive: true
  });

  const canManage = currentUser.role === 'admin' || currentUser.role === 'kepala_sekolah' || currentUser.role === 'tata_usaha';

  const handleOpenAdd = () => {
    setSelectedEmployee(null);
    setFormState({
      nip: '19900101' + Math.floor(1000000000 + Math.random() * 9000000000),
      fullName: '',
      nik: '16710' + Math.floor(10000000000 + Math.random() * 90000000000),
      gender: 'L',
      role: 'Tata Usaha',
      employmentStatus: 'PNS',
      phone: '0812' + Math.floor(10000000 + Math.random() * 90000000),
      email: 'staff@smp.sch.id',
      address: 'Palembang',
      isActive: true
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (emp: Employee) => {
    setSelectedEmployee(emp);
    setFormState(emp);
    setIsModalOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedEmployee) {
      updateEmployee(selectedEmployee.id, formState);
    } else {
      addEmployee(formState as Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>);
    }
    setIsModalOpen(false);
  };

  const handleExport = () => {
    const data = filtered.map(e => ({
      'NIP': e.nip || '-',
      'Nama Tenaga Kependidikan': e.fullName,
      'L/P': e.gender,
      'Tugas / Posisi': e.role,
      'Status Kepegawaian': e.employmentStatus,
      'No. HP': e.phone,
      'Email': e.email,
      'Alamat': e.address
    }));
    exportToExcel(data, `Data_TenagaKependidikan_SMP_${new Date().toISOString().split('T')[0]}`);
    showToast('Data tenaga kependidikan berhasil diekspor!', 'success');
  };

  const filtered = employees.filter(e => {
    const matchRole = filterRole === 'all' || e.role === filterRole;
    const term = (searchTerm || '').toLowerCase();
    const matchSearch = (e.fullName || '').toLowerCase().includes(term) ||
      (e.nip && e.nip.includes(searchTerm)) || (e.role || '').toLowerCase().includes(term);
    return matchRole && matchSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-purple-100 text-purple-700 rounded-xl">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Tenaga Kependidikan (Tendik / Karyawan)</h2>
            <p className="text-xs text-slate-500">Staf Tata Usaha, Operator SIM/Dapodik, Pustakawan, Laboran, dan Tenaga Kebersihan/Keamanan</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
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
              <span>Tambah Tendik</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="font-semibold text-slate-600">Posisi Tugas:</span>
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="p-1.5 border border-slate-200 rounded-lg font-medium"
          >
            <option value="all">Semua Posisi</option>
            <option value="Tata Usaha">Tata Usaha</option>
            <option value="Operator SIM/Dapodik">Operator SIM/Dapodik</option>
            <option value="Pustakawan">Pustakawan</option>
            <option value="Laboran IPA">Laboran IPA</option>
            <option value="Satpam / Keamanan">Satpam / Keamanan</option>
            <option value="Kebersihan">Kebersihan</option>
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama atau NIP tendik..."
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
                <th className="p-3.5 pl-5">Nama Lengkap</th>
                <th className="p-3.5">NIP</th>
                <th className="p-3.5">L/P</th>
                <th className="p-3.5">Tugas & Fungsi</th>
                <th className="p-3.5">Status Kepegawaian</th>
                <th className="p-3.5">No. HP</th>
                {canManage && <th className="p-3.5 text-right pr-5">Aksi</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(emp => (
                <tr key={emp.id} className="hover:bg-blue-50/30 transition-colors">
                  <td className="p-3.5 pl-5">
                    <span className="font-bold text-slate-900 block">{emp.fullName}</span>
                    <span className="text-[10px] text-slate-400">NIK: {emp.nik}</span>
                  </td>
                  <td className="p-3.5 font-mono text-slate-700">{emp.nip || '-'}</td>
                  <td className="p-3.5 font-bold">{emp.gender}</td>
                  <td className="p-3.5">
                    <span className="px-2.5 py-1 rounded-full bg-purple-100 text-purple-800 font-bold text-[11px]">
                      {emp.role}
                    </span>
                  </td>
                  <td className="p-3.5">
                    <span className="font-medium text-slate-800">{emp.employmentStatus}</span>
                  </td>
                  <td className="p-3.5 font-mono">{emp.phone}</td>
                  {canManage && (
                    <td className="p-3.5 pr-5 text-right space-x-2">
                      <button
                        onClick={() => handleOpenEdit(emp)}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit Tendik"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setDeleteTargetId(emp.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="Hapus Tendik"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-4">
              {selectedEmployee ? 'Edit Data Tenaga Kependidikan' : 'Tambah Tenaga Kependidikan'}
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={formState.fullName}
                  onChange={(e) => setFormState({ ...formState, fullName: e.target.value })}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">NIP (bila ada)</label>
                  <input
                    type="text"
                    value={formState.nip}
                    onChange={(e) => setFormState({ ...formState, nip: e.target.value })}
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
                    <option value="L">Laki-Laki</option>
                    <option value="P">Perempuan</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Posisi / Tugas</label>
                  <select
                    value={formState.role}
                    onChange={(e) => setFormState({ ...formState, role: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                  >
                    <option value="Tata Usaha">Tata Usaha</option>
                    <option value="Operator SIM/Dapodik">Operator SIM/Dapodik</option>
                    <option value="Pustakawan">Pustakawan</option>
                    <option value="Laboran IPA">Laboran IPA</option>
                    <option value="Satpam / Keamanan">Satpam / Keamanan</option>
                    <option value="Kebersihan">Kebersihan</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Status Kepegawaian</label>
                  <select
                    value={formState.employmentStatus}
                    onChange={(e) => setFormState({ ...formState, employmentStatus: e.target.value as any })}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  >
                    <option value="PNS">PNS</option>
                    <option value="PPPK">PPPK</option>
                    <option value="Honorer">Honorer / PTT</option>
                    <option value="Kontrak">Kontrak</option>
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
                  <label className="font-semibold text-slate-700 block mb-1">Email</label>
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
                  Simpan Tendik
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="Hapus Data Tenaga Kependidikan?"
        message="Apakah Anda yakin ingin menghapus data tenaga kependidikan ini?"
        confirmLabel="Hapus Tendik"
        isDestructive={true}
        onConfirm={() => {
          if (deleteTargetId) {
            deleteEmployee(deleteTargetId);
            setDeleteTargetId(null);
          }
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
