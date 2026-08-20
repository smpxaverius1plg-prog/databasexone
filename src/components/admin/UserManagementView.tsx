import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { User, UserRole } from '../../types';
import { Shield, Plus, Search, Filter, Edit2, Trash2, Key, CheckCircle, XCircle } from 'lucide-react';
import { ConfirmDialog } from '../common/NotificationToast';

export const UserManagementView: React.FC = () => {
  const { users, addUser, updateUser, deleteUser, currentUser, showToast } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  // Form State
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<UserRole>('guru');
  const [email, setEmail] = useState('');
  const [isActive, setIsActive] = useState(true);

  const handleOpenAdd = () => {
    setEditingUser(null);
    setUsername('');
    setFullName('');
    setRole('guru');
    setEmail('');
    setIsActive(true);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (user: User) => {
    setEditingUser(user);
    setUsername(user.username);
    setFullName(user.fullName || user.name);
    setRole(user.role);
    setEmail(user.email);
    setIsActive(user.isActive);
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      updateUser(editingUser.id, {
        name: fullName,
        fullName,
        role,
        email,
        isActive
      });
      showToast('Data akun pengguna berhasil diperbarui!', 'success');
    } else {
      addUser({
        username,
        name: fullName,
        fullName,
        role,
        email,
        isActive
      });
      showToast('Akun pengguna baru berhasil ditambahkan!', 'success');
    }
    setIsModalOpen(false);
  };

  const handleResetPassword = (u: User) => {
    updateUser(u.id, { password: 'smp123' });
    showToast(`Password untuk akun ${u.username} berhasil di-reset ke default (smp123)!`, 'success');
  };

  const filtered = users.filter(u => {
    const uName = u.fullName || u.name || '';
    const matchRole = filterRole === 'all' || u.role === filterRole;
    const term = (searchTerm || '').toLowerCase();
    const matchSearch = uName.toLowerCase().includes(term) ||
      (u.username || '').toLowerCase().includes(term) ||
      (u.email || '').toLowerCase().includes(term);
    return matchRole && matchSearch;
  });

  const getRoleBadge = (r: UserRole) => {
    const map: Record<UserRole, { label: string; color: string }> = {
      admin: { label: 'Administrator', color: 'bg-rose-100 text-rose-800' },
      kepala_sekolah: { label: 'Kepala Sekolah', color: 'bg-purple-100 text-purple-800' },
      guru: { label: 'Guru Mapel', color: 'bg-emerald-100 text-emerald-800' },
      wali_kelas: { label: 'Wali Kelas', color: 'bg-blue-100 text-blue-800' },
      tata_usaha: { label: 'Tata Usaha', color: 'bg-amber-100 text-amber-800' },
      siswa: { label: 'Peserta Didik', color: 'bg-slate-100 text-slate-800' }
    };
    return map[r] || { label: r, color: 'bg-slate-100 text-slate-800' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Manajemen Pengguna & Hak Akses (RBAC)</h2>
            <p className="text-xs text-slate-500">Kelola akun, penugasan peran sistem, reset kata sandi, dan otorisasi akses</p>
          </div>
        </div>

        <button
          onClick={handleOpenAdd}
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Pengguna</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="font-semibold text-slate-600">Peran / Role:</span>
          <select
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            className="p-1.5 border border-slate-200 rounded-lg font-medium"
          >
            <option value="all">Semua Peran (Admin, Guru, Tendik)</option>
            <option value="admin">Administrator</option>
            <option value="kepala_sekolah">Kepala Sekolah</option>
            <option value="guru">Guru Mapel</option>
            <option value="wali_kelas">Wali Kelas</option>
            <option value="tata_usaha">Tata Usaha</option>
            <option value="siswa">Peserta Didik</option>
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama, username, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl"
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200/80">
              <tr>
                <th className="p-3.5 pl-5">Nama Lengkap</th>
                <th className="p-3.5">Username</th>
                <th className="p-3.5">Hak Akses (Role)</th>
                <th className="p-3.5">Email</th>
                <th className="p-3.5 text-center">Status</th>
                <th className="p-3.5 text-right pr-5">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(u => {
                const badge = getRoleBadge(u.role);
                return (
                  <tr key={u.id} className="hover:bg-blue-50/30 transition-colors">
                    <td className="p-3.5 pl-5">
                      <div className="flex items-center gap-3">
                        <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
                          {(u.fullName || u.name).charAt(0)}
                        </div>
                        <span className="font-bold text-slate-900">{u.fullName || u.name}</span>
                      </div>
                    </td>
                    <td className="p-3.5 font-mono text-blue-700 font-semibold">{u.username}</td>
                    <td className="p-3.5">
                      <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${badge.color}`}>
                        {badge.label}
                      </span>
                    </td>
                    <td className="p-3.5 text-slate-600">{u.email}</td>
                    <td className="p-3.5 text-center">
                      {u.isActive ? (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-bold text-[11px]">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                          Aktif
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-slate-400 font-medium text-[11px]">
                          <XCircle className="w-3.5 h-3.5" />
                          Nonaktif
                        </span>
                      )}
                    </td>
                    <td className="p-3.5 pr-5 text-right space-x-1.5">
                      <button
                        onClick={() => handleResetPassword(u)}
                        className="p-1.5 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                        title="Reset Password Default"
                      >
                        <Key className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleOpenEdit(u)}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit Pengguna"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      {u.id !== currentUser.id && (
                        <button
                          onClick={() => setDeleteTargetId(u.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Hapus Pengguna"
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

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-4">
              {editingUser ? 'Edit Akun Pengguna' : 'Tambah Akun Pengguna Baru'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                />
              </div>

              {!editingUser && (
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Username Login</label>
                  <input
                    type="text"
                    required
                    placeholder="nama.pengguna"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-mono"
                  />
                </div>
              )}

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Hak Akses / Peran</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-bold text-blue-700"
                >
                  <option value="admin">Administrator (Akses Penuh)</option>
                  <option value="kepala_sekolah">Kepala Sekolah (Monitoring & Approval)</option>
                  <option value="guru">Guru Mata Pelajaran (Input Nilai & Presensi)</option>
                  <option value="wali_kelas">Wali Kelas (Cetak Rapor & Bimbingan)</option>
                  <option value="tata_usaha">Tata Usaha (Surat & Administrasi)</option>
                  <option value="siswa">Peserta Didik (Portal Nilai Mandiri)</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Alamat Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="userActive"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <label htmlFor="userActive" className="text-xs font-semibold text-slate-700 cursor-pointer">
                  Akun Aktif (Dapat masuk ke dalam sistem)
                </label>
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
                  Simpan Pengguna
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="Hapus Pengguna?"
        message="Apakah Anda yakin ingin menghapus akun pengguna ini?"
        confirmLabel="Hapus Akun"
        isDestructive={true}
        onConfirm={() => {
          if (deleteTargetId) {
            deleteUser(deleteTargetId);
            setDeleteTargetId(null);
          }
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
