import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, BookOpen, Layers, Plus, Edit2, Trash2, CheckCircle2, BookmarkCheck, FileText } from 'lucide-react';
import { ConfirmDialog } from '../common/NotificationToast';

export const CurriculumView: React.FC = () => {
  const {
    subjects,
    learningObjectives,
    addLearningObjective,
    updateLearningObjective,
    deleteLearningObjective,
    currentUser
  } = useApp();

  const [activeTab, setActiveTab] = useState<'struktur' | 'tp' | 'p5'>('struktur');
  const [selectedGrade, setSelectedGrade] = useState<'VII' | 'VIII' | 'IX'>('VII');

  // TP Form Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const [code, setCode] = useState('TP-MTK-7.3');
  const [subjectId, setSubjectId] = useState(subjects[0]?.id || '');
  const [gradeLevel, setGradeLevel] = useState<'VII' | 'VIII' | 'IX'>('VII');
  const [semester, setSemester] = useState<'Ganjil' | 'Genap'>('Genap');
  const [topicScope, setTopicScope] = useState('');
  const [description, setDescription] = useState('');
  const [minimumScore, setMinimumScore] = useState(75);

  const canManage = currentUser.role === 'admin' || currentUser.role === 'guru' || currentUser.role === 'kepala_sekolah';

  const handleOpenAddTP = () => {
    setEditingId(null);
    setCode('TP-' + (subjects.find(s => s.id === subjectId)?.code || 'MAPEL') + '-' + Date.now().toString().slice(-3));
    setSubjectId(subjects[0]?.id || '');
    setGradeLevel(selectedGrade);
    setSemester('Genap');
    setTopicScope('');
    setDescription('');
    setMinimumScore(75);
    setIsModalOpen(true);
  };

  const handleOpenEditTP = (tp: any) => {
    setEditingId(tp.id);
    setCode(tp.code);
    setSubjectId(tp.subjectId);
    setGradeLevel(tp.gradeLevel);
    setSemester(tp.semester);
    setTopicScope(tp.topicScope);
    setDescription(tp.description);
    setMinimumScore(tp.minimumScore);
    setIsModalOpen(true);
  };

  const handleSubmitTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateLearningObjective(editingId, {
        code,
        subjectId,
        gradeLevel,
        semester,
        topicScope,
        description,
        minimumScore
      });
    } else {
      addLearningObjective({
        code,
        subjectId,
        gradeLevel,
        semester,
        topicScope,
        description,
        minimumScore
      });
    }
    setIsModalOpen(false);
  };

  // P5 Themes for SMP (Fase D)
  const p5Themes = [
    {
      theme: 'Kearifan Lokal',
      title: 'Eksplorasi Kuliner & Seni Tradisi Musi Palembang',
      target: 'Fase D (Kelas VII)',
      dimensions: ['Berkebinekaan Global', 'Kreatif', 'Gotong Royong'],
      allocation: '120 JP / Tahun',
      status: 'Sedang Berjalan'
    },
    {
      theme: 'Gaya Hidup Berkelanjutan',
      title: 'Gerakan Zero Waste & Pemilahan Sampah Organik Sekolah',
      target: 'Fase D (Kelas VIII)',
      dimensions: ['Beriman, Bertakwa kepada Tuhan YME', 'Bernalar Kritis', 'Mandiri'],
      allocation: '120 JP / Tahun',
      status: 'Terencana Semester Genap'
    },
    {
      theme: 'Rekayasa dan Teknologi',
      title: 'Rancang Bangun Smart Green House IoT Sederhana',
      target: 'Fase D (Kelas IX)',
      dimensions: ['Bernalar Kritis', 'Kreatif', 'Gotong Royong'],
      allocation: '96 JP / Tahun',
      status: 'Terjadwal'
    },
    {
      theme: 'Suara Demokrasi',
      title: 'Pemilihan Ketua OSIS Berintegritas & Musyawarah Kelas',
      target: 'Fase D (Semua Tingkat)',
      dimensions: ['Berkebinekaan Global', 'Bernalar Kritis'],
      allocation: '72 JP / Tahun',
      status: 'Selesai'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Struktur Kurikulum Merdeka Fase D (SMP)</h2>
            <p className="text-xs text-slate-500">Konfigurasi Alokasi Waktu Intrakurikuler, Tujuan Pembelajaran (TP), dan Kokurikuler P5</p>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center p-1 bg-slate-100 rounded-xl text-xs font-semibold">
          <button
            onClick={() => setActiveTab('struktur')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'struktur' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Struktur Alokasi JP
          </button>
          <button
            onClick={() => setActiveTab('tp')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'tp' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tujuan Pembelajaran (TP)
          </button>
          <button
            onClick={() => setActiveTab('p5')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'p5' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kokurikuler (P5)
          </button>
        </div>
      </div>

      {/* Tab 1: Struktur Alokasi JP */}
      {activeTab === 'struktur' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Alokasi Waktu Mata Pelajaran SMP Kurikulum Merdeka (Fase D)</h3>
              <p className="text-xs text-slate-500">Sesuai Permendikbudristek No. 12 Tahun 2024 tentang Kurikulum pada PAUD, Dikdas, dan Dikmen</p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-slate-600">Pilih Jenjang:</span>
              <div className="flex bg-slate-100 p-1 rounded-xl">
                {(['VII', 'VIII', 'IX'] as const).map(g => (
                  <button
                    key={g}
                    onClick={() => setSelectedGrade(g)}
                    className={`px-3 py-1 rounded-lg font-bold text-xs ${
                      selectedGrade === g ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    Kelas {g}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3.5 pl-4">No</th>
                  <th className="p-3.5">Mata Pelajaran</th>
                  <th className="p-3.5 text-center">Intrakurikuler / Minggu</th>
                  <th className="p-3.5 text-center">Kokurikuler (P5) / Tahun</th>
                  <th className="p-3.5 text-center">Total JP / Tahun</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {subjects.map((s, idx) => {
                  const intraPerYear = s.weeklyHours * 36;
                  const p5PerYear = Math.round(s.weeklyHours * 9);
                  return (
                    <tr key={s.id} className="hover:bg-slate-50">
                      <td className="p-3.5 pl-4 font-bold text-slate-400">{idx + 1}</td>
                      <td className="p-3.5">
                        <span className="font-bold text-slate-900 block">{s.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">{s.code} • {s.group}</span>
                      </td>
                      <td className="p-3.5 text-center font-bold text-blue-700 bg-blue-50/50">
                        {s.weeklyHours} JP ({intraPerYear} JP/th)
                      </td>
                      <td className="p-3.5 text-center font-semibold text-emerald-700 bg-emerald-50/50">
                        {p5PerYear} JP/th
                      </td>
                      <td className="p-3.5 text-center font-black text-slate-800">
                        {intraPerYear + p5PerYear} JP
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Tujuan Pembelajaran (TP) */}
      {activeTab === 'tp' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Daftar Tujuan Pembelajaran (TP) & Lingkup Materi</h3>
              <p className="text-xs text-slate-500">Kriteria Capaian Kompetensi yang menjadi acuan penilaian formatif dan sumatif</p>
            </div>

            {canManage && (
              <button
                onClick={handleOpenAddTP}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-xs self-start sm:self-auto"
              >
                <Plus className="w-4 h-4" />
                Tambah TP Baru
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {learningObjectives.map(tp => {
              const subj = subjects.find(s => s.id === tp.subjectId);
              return (
                <div key={tp.id} className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
                        {tp.code}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] bg-slate-200 text-slate-700 font-semibold px-2 py-0.5 rounded">
                          Kelas {tp.gradeLevel} (Sem. {tp.semester})
                        </span>
                        {canManage && (
                          <div className="flex items-center">
                            <button onClick={() => handleOpenEditTP(tp)} className="p-1 text-slate-400 hover:text-blue-600">
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button onClick={() => setDeleteTargetId(tp.id)} className="p-1 text-slate-400 hover:text-rose-600">
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <h4 className="text-xs font-bold text-slate-800 mb-1">
                      {subj?.name || 'Mata Pelajaran'}
                    </h4>
                    <p className="text-[11px] text-blue-800 font-semibold mb-1.5">
                      Lingkup Materi: {tp.topicScope}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      "{tp.description}"
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Kriteria Ketercapaian (KKTP):</span>
                    <span className="font-bold text-slate-800">{tp.minimumScore} / 100</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: Kokurikuler P5 */}
      {activeTab === 'p5' && (
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 space-y-6">
          <div>
            <h3 className="text-sm font-bold text-slate-800">Projek Penguatan Profil Pelajar Pancasila (P5)</h3>
            <p className="text-xs text-slate-500">Kegiatan kokurikuler berbasis projek untuk menguatkan karakter dan kompetensi profil pelajar Pancasila</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {p5Themes.map((item, index) => (
              <div key={index} className="p-5 rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50/80 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                      Tema: {item.theme}
                    </span>
                    <span className="text-[10px] text-slate-500 font-semibold">{item.target}</span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-900 mt-2">{item.title}</h4>
                  
                  <div className="mt-3">
                    <span className="text-[11px] font-semibold text-slate-500 block mb-1.5">Dimensi Profil Pancasila:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {item.dimensions.map((dim, dIdx) => (
                        <span key={dIdx} className="text-[10px] bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-md font-medium">
                          ✓ {dim}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-600">Alokasi Waktu: {item.allocation}</span>
                  <span className="font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded text-[10px]">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TP Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100">
            <h3 className="text-base font-bold text-slate-800 mb-4">
              {editingId ? 'Edit Tujuan Pembelajaran' : 'Tambah Tujuan Pembelajaran (TP)'}
            </h3>

            <form onSubmit={handleSubmitTP} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Kode TP</label>
                  <input
                    type="text"
                    required
                    placeholder="TP-MTK-7.1"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Mata Pelajaran</label>
                  <select
                    value={subjectId}
                    onChange={(e) => setSubjectId(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                  >
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Tingkat</label>
                  <select
                    value={gradeLevel}
                    onChange={(e) => setGradeLevel(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  >
                    <option value="VII">Kelas VII</option>
                    <option value="VIII">Kelas VIII</option>
                    <option value="IX">Kelas IX</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Semester</label>
                  <select
                    value={semester}
                    onChange={(e) => setSemester(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-200"
                  >
                    <option value="Ganjil">Ganjil</option>
                    <option value="Genap">Genap</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">Kriteria Tuntas</label>
                  <input
                    type="number"
                    min={50}
                    max={100}
                    value={minimumScore}
                    onChange={(e) => setMinimumScore(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-200 font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Lingkup Materi</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Bilangan Rasional & Aljabar Linear"
                  value={topicScope}
                  onChange={(e) => setTopicScope(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-medium"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Deskripsi Tujuan Pembelajaran (Capaian)</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Contoh: Memahami konsep rasio dan proporsi serta menyelesaikan permasalahan sehari-hari dengan teliti"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-slate-200 font-medium leading-relaxed"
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
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold shadow-sm"
                >
                  Simpan TP
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={Boolean(deleteTargetId)}
        title="Hapus Tujuan Pembelajaran?"
        message="Apakah Anda yakin ingin menghapus Tujuan Pembelajaran (TP) ini?"
        confirmLabel="Hapus TP"
        isDestructive={true}
        onConfirm={() => {
          if (deleteTargetId) {
            deleteLearningObjective(deleteTargetId);
            setDeleteTargetId(null);
          }
        }}
        onCancel={() => setDeleteTargetId(null)}
      />
    </div>
  );
};
