import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Search, Filter, Clock, User, Download, RefreshCw } from 'lucide-react';
import { exportToExcel } from '../../utils/excelExport';

export const AuditLogView: React.FC = () => {
  const { auditLogs, showToast } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterAction, setFilterAction] = useState('all');

  const filtered = auditLogs.filter(log => {
    const matchAction = filterAction === 'all' || log.action === filterAction;
    const term = searchTerm.toLowerCase();
    const details = (log.details || '').toLowerCase();
    const userName = (log.userName || '').toLowerCase();
    const moduleName = (log.entity || log.module || '').toLowerCase();

    const matchSearch =
      details.includes(term) ||
      userName.includes(term) ||
      moduleName.includes(term);
    return matchAction && matchSearch;
  });

  const handleExport = () => {
    const data = filtered.map(l => ({
      'Waktu': l.timestamp || '-',
      'Nama Pengguna': l.userName || '-',
      'Peran': l.role || l.userRole || '-',
      'Modul': l.entity || l.module || '-',
      'Tipe Aksi': l.action || '-',
      'Detail Aktivitas': l.details || '-',
      'Alamat IP': l.ipAddress || '127.0.0.1 (Local)'
    }));
    exportToExcel(data, `Audit_Trail_SIAKAD_${new Date().toISOString().split('T')[0]}`);
    showToast('success', 'Ekspor Berhasil', 'Log audit trail berhasil diekspor ke Excel!');
  };

  const getActionBadge = (action: string) => {
    const act = (action || '').toUpperCase();
    if (act.includes('CREATE') || act.includes('TAMBAH')) {
      return <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">{action}</span>;
    }
    if (act.includes('UPDATE') || act.includes('UBAH') || act.includes('EDIT')) {
      return <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold text-[10px]">{action}</span>;
    }
    if (act.includes('DELETE') || act.includes('HAPUS')) {
      return <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-bold text-[10px]">{action}</span>;
    }
    if (act.includes('LOGIN') || act.includes('AUTH')) {
      return <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-bold text-[10px]">{action}</span>;
    }
    return <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-bold text-[10px]">{action || 'LOG'}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl border border-blue-100">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Log Aktivitas & Audit Trail Sistem
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Pencatatan riwayat transaksi data, perubahan profil sekolah, penilaian siswa, dan otentikasi.
            </p>
          </div>
        </div>

        <button
          onClick={handleExport}
          className="flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg shadow-xs transition-colors self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          Ekspor Log (.xlsx)
        </button>
      </div>

      {/* Filter and Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <span className="font-semibold text-slate-600">Aksi:</span>
          <select
            value={filterAction}
            onChange={(e) => setFilterAction(e.target.value)}
            className="p-1.5 bg-slate-50 border border-slate-200 rounded-lg font-medium text-slate-700"
          >
            <option value="all">Semua Tipe Aksi</option>
            <option value="Login Sistem">Login Sistem</option>
            <option value="Tambah Siswa">Tambah Siswa</option>
            <option value="Ubah Nilai">Ubah Nilai</option>
            <option value="Presensi">Presensi</option>
            <option value="Perbarui Profil">Perbarui Profil</option>
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari detail, pengguna, modul..."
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
                <th className="px-5 py-3">Waktu Transaksi</th>
                <th className="px-4 py-3">Pengguna & Peran</th>
                <th className="px-4 py-3">Modul / Entitas</th>
                <th className="px-4 py-3 text-center">Tipe Aksi</th>
                <th className="px-5 py-3">Detail Perubahan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(log => (
                <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-5 py-3.5 font-mono text-slate-500 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{log.timestamp}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="font-bold text-slate-900 block">{log.userName || 'Pengguna'}</span>
                    <span className="text-[10px] text-blue-600 font-semibold uppercase">{log.role || log.userRole || 'admin'}</span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-slate-800">{log.entity || log.module || 'Sistem'}</td>
                  <td className="px-4 py-3.5 text-center">{getActionBadge(log.action)}</td>
                  <td className="px-5 py-3.5 text-slate-700">
                    {log.details || '-'}
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-5 py-8 text-center text-slate-400 text-xs">
                    Tidak ada catatan aktivitas audit yang sesuai filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
