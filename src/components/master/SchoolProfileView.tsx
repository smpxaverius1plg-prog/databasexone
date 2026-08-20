import React, { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { SchoolProfile } from '../../types';
import {
  School,
  Save,
  Building2,
  Phone,
  Mail,
  Globe,
  Award,
  ShieldCheck,
  Printer,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  RefreshCw,
  Sparkles,
  ExternalLink,
  MapPin,
  FileCheck
} from 'lucide-react';

const LOGO_PRESETS = [
  {
    name: 'Tut Wuri Handayani (Resmi Kemendikbud)',
    url: 'https://upload.wikimedia.org/wikipedia/commons/9/9c/Logo_of_Ministry_of_Education_and_Culture_of_Republic_of_Indonesia.svg'
  },
  {
    name: 'SMP Nasional (Emblem Biru)',
    url: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=160&auto=format&fit=crop&q=80'
  },
  {
    name: 'Pena & Buku Emas (Yayasan Pendidikan)',
    url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=160&auto=format&fit=crop&q=80'
  },
  {
    name: 'Perisai Garuda & Bintang',
    url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=160&auto=format&fit=crop&q=80'
  }
];

export const SchoolProfileView: React.FC = () => {
  const { schoolProfile, updateSchoolProfile, currentUser, addNotification, logActivity } = useApp();
  const [formData, setFormData] = useState<SchoolProfile>(schoolProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [showLogoModal, setShowLogoModal] = useState(false);
  const [customLogoUrl, setCustomLogoUrl] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const canEdit = currentUser.role === 'admin' || currentUser.role === 'kepala_sekolah';

  const handleChange = (field: keyof SchoolProfile, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      addNotification('Ukuran berkas logo maksimal 2MB', 'warning');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setFormData(prev => ({ ...prev, logoUrl: base64 }));
      addNotification('Logo sekolah berhasil dimuat dari komputer', 'success');
      setShowLogoModal(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSelectPreset = (url: string) => {
    setFormData(prev => ({ ...prev, logoUrl: url }));
    addNotification('Logo preset berhasil dipilih', 'success');
    setShowLogoModal(false);
  };

  const handleApplyUrl = () => {
    if (!customLogoUrl.trim()) return;
    setFormData(prev => ({ ...prev, logoUrl: customLogoUrl.trim() }));
    addNotification('Tautan logo berhasil diterapkan', 'success');
    setShowLogoModal(false);
    setCustomLogoUrl('');
  };

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!formData.name.trim()) {
      addNotification('Nama sekolah tidak boleh kosong', 'warning');
      return;
    }

    updateSchoolProfile(formData);
    logActivity('Perbarui Profil', 'Identitas Sekolah', `Mengubah profil ${formData.name}`);
    addNotification('Profil & Identitas Sekolah berhasil disimpan!', 'success');
    setIsEditing(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
            {formData.logoUrl ? (
              <img
                src={formData.logoUrl}
                alt="Logo Sekolah"
                className="w-10 h-10 object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
            ) : (
              <School className="w-6 h-6" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900 tracking-tight">
                {formData.name || 'Profil & Identitas Sekolah'}
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-800">
                NPSN: {formData.npsn}
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Kelola nama sekolah, logo resmi, legalitas NPSN/NSS, alamat, dan pejabat pimpinan.
            </p>
          </div>
        </div>

        {canEdit && (
          <div className="flex items-center gap-2 self-start sm:self-auto">
            {isEditing ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setFormData(schoolProfile);
                    setIsEditing(false);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => handleSave()}
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <Save className="w-4 h-4" />
                  Simpan Perubahan
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-1.5 shadow-xs transition-colors"
              >
                <School className="w-4 h-4" />
                Edit Profil & Logo Sekolah
              </button>
            )}
          </div>
        )}
      </div>

      {/* Official Header Preview (Kop Surat Resmi) */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Printer className="w-4 h-4 text-blue-600" />
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Pratinjau Kop Surat Resmi & Dokumen Rapor
            </h3>
          </div>
          <span className="text-[11px] text-slate-400 font-medium">
            Otomatis terpasang pada Rapor, Surat Keluar & Leger Nilai
          </span>
        </div>

        <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 text-center relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            {/* Logo Left */}
            <div className="w-16 h-16 rounded-xl bg-white border border-slate-200 p-1 flex items-center justify-center shrink-0 shadow-xs">
              {formData.logoUrl ? (
                <img
                  src={formData.logoUrl}
                  alt="Logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full bg-blue-900 text-white rounded-lg flex items-center justify-center font-bold text-xs">
                  SMP
                </div>
              )}
            </div>

            {/* Kop Text */}
            <div className="text-center">
              <h4 className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">
                PEMERINTAH {formData.regency.toUpperCase()} • DINAS PENDIDIKAN
              </h4>
              <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-wide uppercase mt-0.5">
                {formData.name}
              </h2>
              <p className="text-[11px] text-slate-600 mt-1 max-w-2xl leading-relaxed">
                {formData.address}, Kel. {formData.village}, Kec. {formData.district}, {formData.regency}, {formData.province} Kode Pos {formData.postalCode}
              </p>
              <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                Telepon: {formData.phone} • Email: {formData.email} • Web: {formData.website}
              </p>
            </div>

            {/* Accreditation Badge Right */}
            <div className="w-16 h-16 rounded-xl bg-white border border-slate-200 p-2 flex flex-col items-center justify-center shrink-0 shadow-xs">
              <span className="text-[9px] font-bold text-slate-400 uppercase">Akreditasi</span>
              <span className="text-xs font-black text-emerald-600">{formData.accreditation.split(' ')[0] || 'A'}</span>
              <span className="text-[8px] text-slate-400">FASE D</span>
            </div>
          </div>

          <div className="h-1 bg-slate-900 mt-5" />
          <div className="h-0.5 bg-slate-600 mt-0.5" />
        </div>
      </div>

      {/* Main Edit Form */}
      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Kolom 1: Logo & Identitas Pokok */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-600" />
              <h3 className="text-sm font-bold text-slate-800">Logo & Nama Sekolah</h3>
            </div>
            {isEditing && (
              <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                Mode Edit
              </span>
            )}
          </div>

          {/* Logo Card & Upload */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col items-center text-center gap-3">
            <div className="w-24 h-24 rounded-2xl bg-white border-2 border-slate-200 p-2 flex items-center justify-center shadow-xs overflow-hidden">
              {formData.logoUrl ? (
                <img
                  src={formData.logoUrl}
                  alt="Logo Sekolah"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <ImageIcon className="w-10 h-10 text-slate-300" />
              )}
            </div>

            <div>
              <span className="text-xs font-bold text-slate-800 block">Logo Resmi Sekolah</span>
              <span className="text-[11px] text-slate-500 block mt-0.5">Format PNG, JPG, SVG atau WebP</span>
            </div>

            {isEditing && (
              <div className="flex flex-wrap items-center justify-center gap-2 w-full pt-1">
                <button
                  type="button"
                  onClick={() => setShowLogoModal(true)}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Ganti Logo
                </button>
                {formData.logoUrl && (
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, logoUrl: '' }))}
                    className="px-2.5 py-1.5 border border-slate-200 text-slate-600 hover:bg-slate-100 rounded-lg text-xs font-medium transition-colors"
                  >
                    Hapus
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">
                Nama Resmi Sekolah <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                disabled={!isEditing}
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Contoh: SMP Negeri 1 Merdeka Belajar"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">NPSN</label>
                <input
                  type="text"
                  required
                  disabled={!isEditing}
                  value={formData.npsn}
                  onChange={(e) => handleChange('npsn', e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 font-mono font-bold text-slate-800"
                  placeholder="10604218"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">NSS</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={formData.nss}
                  onChange={(e) => handleChange('nss', e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 font-mono text-slate-700"
                  placeholder="201116001001"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Status Sekolah</label>
                <select
                  disabled={!isEditing}
                  value={formData.status}
                  onChange={(e) => handleChange('status', e.target.value as any)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 text-slate-800 font-medium"
                >
                  <option value="Negeri">Negeri</option>
                  <option value="Swasta">Swasta</option>
                </select>
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Peringkat Akreditasi</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={formData.accreditation}
                  onChange={(e) => handleChange('accreditation', e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 font-bold text-emerald-700"
                  placeholder="A (Unggul)"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Kolom 2: Alamat & Wilayah */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <h3 className="text-sm font-bold text-slate-800">Alamat & Lokasi Sekolah</h3>
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <label className="font-semibold text-slate-700 block mb-1">Alamat Jalan & Nomor</label>
              <textarea
                rows={2}
                disabled={!isEditing}
                value={formData.address}
                onChange={(e) => handleChange('address', e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 font-medium text-slate-800 leading-relaxed"
                placeholder="Jl. Merdeka Pendidikan No. 45"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Desa / Kelurahan</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={formData.village}
                  onChange={(e) => handleChange('village', e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 text-slate-800"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Kecamatan</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={formData.district}
                  onChange={(e) => handleChange('district', e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Kabupaten / Kota</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={formData.regency}
                  onChange={(e) => handleChange('regency', e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 text-slate-800"
                />
              </div>
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Provinsi</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={formData.province}
                  onChange={(e) => handleChange('province', e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 text-slate-800"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">Kode Pos</label>
              <input
                type="text"
                disabled={!isEditing}
                value={formData.postalCode}
                onChange={(e) => handleChange('postalCode', e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 font-mono text-slate-800"
                placeholder="30128"
              />
            </div>
          </div>
        </div>

        {/* Kolom 3: Pimpinan & Kontak Resmi */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <Award className="w-4 h-4 text-purple-600" />
            <h3 className="text-sm font-bold text-slate-800">Kepala Sekolah & Kontak</h3>
          </div>

          <div className="space-y-3.5 text-xs">
            <div>
              <label className="font-bold text-slate-700 block mb-1">Nama Kepala Sekolah</label>
              <input
                type="text"
                disabled={!isEditing}
                value={formData.principalName}
                onChange={(e) => handleChange('principalName', e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 font-bold text-slate-900"
                placeholder="Drs. H. Ahmad Fauzi, M.Pd."
              />
            </div>

            <div>
              <label className="font-semibold text-slate-700 block mb-1">NIP Kepala Sekolah</label>
              <input
                type="text"
                disabled={!isEditing}
                value={formData.principalNip}
                onChange={(e) => handleChange('principalNip', e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 font-mono text-slate-800"
                placeholder="196805121994031005"
              />
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-3">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Nomor Telepon / Fax</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 text-slate-800"
                  placeholder="(0711) 351289"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Email Resmi Sekolah</label>
                <input
                  type="email"
                  disabled={!isEditing}
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 text-slate-800 font-medium"
                  placeholder="info@smpmerdeka1.sch.id"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Website Resmi</label>
                <input
                  type="text"
                  disabled={!isEditing}
                  value={formData.website}
                  onChange={(e) => handleChange('website', e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-slate-200 disabled:bg-slate-50 text-slate-800 font-mono text-[11px]"
                  placeholder="https://smpmerdeka1.sch.id"
                />
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Modal Logo Selector */}
      {showLogoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-blue-600" />
                Pilih atau Unggah Logo Sekolah
              </h3>
              <button
                type="button"
                onClick={() => setShowLogoModal(false)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            {/* Option 1: File Upload */}
            <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center hover:bg-slate-100/70 transition-colors">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
              <Upload className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-800">Unggah dari Komputer / Ponsel</p>
              <p className="text-[11px] text-slate-500 mt-0.5 mb-3">PNG, JPG, SVG, WebP (Maksimal 2 MB)</p>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-xs"
              >
                Pilih Berkas Gambar
              </button>
            </div>

            {/* Option 2: Presets */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-2">
                Pilih dari Logo Preset Pendidikan:
              </label>
              <div className="grid grid-cols-2 gap-2">
                {LOGO_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectPreset(preset.url)}
                    className="p-2.5 rounded-lg border border-slate-200 hover:border-blue-500 hover:bg-blue-50/50 flex items-center gap-2.5 text-left transition-all group"
                  >
                    <img
                      src={preset.url}
                      alt={preset.name}
                      className="w-8 h-8 object-contain rounded shrink-0 bg-white p-0.5 border border-slate-100"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-[11px] font-semibold text-slate-700 group-hover:text-blue-600 leading-tight">
                      {preset.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Option 3: Custom URL */}
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">
                Atau Masukkan Tautan / URL Gambar:
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  placeholder="https://contoh.sch.id/logo.png"
                  value={customLogoUrl}
                  onChange={(e) => setCustomLogoUrl(e.target.value)}
                  className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-xs"
                />
                <button
                  type="button"
                  onClick={handleApplyUrl}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-900 text-white rounded-lg text-xs font-semibold"
                >
                  Terapkan
                </button>
              </div>
            </div>

            <div className="flex justify-end pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowLogoModal(false)}
                className="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-50"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
