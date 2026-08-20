import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Grade } from '../../types';
import {
  CheckSquare,
  Filter,
  Save,
  Download,
  Sparkles,
  Award,
  TrendingUp,
  AlertCircle,
  BookOpen
} from 'lucide-react';
import { exportToExcel } from '../../utils/excelExport';

export const GradesView: React.FC = () => {
  const {
    students,
    classes,
    subjects,
    grades,
    saveGrade,
    selectedAcademicYearId,
    activeSemester,
    currentUser,
    showToast
  } = useApp();

  const [selectedClassId, setSelectedClassId] = useState<string>(classes[0]?.id || '');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id || '');
  const [assessmentType, setAssessmentType] = useState<'Formatif' | 'Sumatif_Materi' | 'Sumatif_Akhir'>('Sumatif_Materi');

  // Filter students in selected class
  const classStudents = students.filter(s => s.classId === selectedClassId && s.status === 'Aktif');

  // Local table state for fast mass score entry
  const [scores, setScores] = useState<Record<string, {
    score: number;
    description: string;
  }>>({});

  // Initialize or load grades when class/subject changes
  React.useEffect(() => {
    const newScores: Record<string, { score: number; description: string }> = {};
    classStudents.forEach(st => {
      const existingGrade = grades.find(
        g => g.studentId === st.id &&
             g.subjectId === selectedSubjectId &&
             g.assessmentType === assessmentType &&
             g.semester === activeSemester
      );
      if (existingGrade) {
        newScores[st.id] = {
          score: existingGrade.score,
          description: existingGrade.competencyDescription
        };
      } else {
        newScores[st.id] = {
          score: 80,
          description: 'Menunjukkan penguasaan yang sangat baik dalam mencapai tujuan pembelajaran.'
        };
      }
    });
    setScores(newScores);
  }, [selectedClassId, selectedSubjectId, assessmentType, activeSemester, grades.length]);

  const handleScoreChange = (studentId: string, val: number) => {
    const num = Math.min(100, Math.max(0, val));
    let autoDesc = '';
    if (num >= 88) {
      autoDesc = 'Menunjukkan pemahaman sangat mendalam dan mampu menganalisis konsep materi secara mandiri dan tepat.';
    } else if (num >= 75) {
      autoDesc = 'Mencapai kriteria ketercapaian tujuan pembelajaran dengan baik, mampu menyelesaikan tugas secara tepat waktu.';
    } else {
      autoDesc = 'Perlu bimbingan dan penguatan tambahan pada konsep dasar materi pembelajaran.';
    }

    setScores(prev => ({
      ...prev,
      [studentId]: {
        score: num,
        description: autoDesc
      }
    }));
  };

  const handleDescChange = (studentId: string, desc: string) => {
    setScores(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        description: desc
      }
    }));
  };

  const handleSaveAllGrades = () => {
    classStudents.forEach(st => {
      const item = scores[st.id];
      if (item) {
        saveGrade({
          studentId: st.id,
          classId: selectedClassId,
          subjectId: selectedSubjectId,
          academicYearId: selectedAcademicYearId,
          semester: activeSemester,
          assessmentType,
          score: item.score,
          maximumScore: 100,
          competencyDescription: item.description
        });
      }
    });
    showToast('Seluruh nilai asesmen berhasil disimpan ke basis data!', 'success');
  };

  const handleExportGrades = () => {
    const subj = subjects.find(s => s.id === selectedSubjectId);
    const cls = classes.find(c => c.id === selectedClassId);
    const data = classStudents.map(st => ({
      'NISN': st.nisn,
      'Nama Siswa': st.fullName,
      'Kelas': cls?.name,
      'Mata Pelajaran': subj?.name,
      'Jenis Asesmen': assessmentType,
      'Nilai (0-100)': scores[st.id]?.score || 0,
      'Capaian Kompetensi': scores[st.id]?.description || ''
    }));
    exportToExcel(data, `Nilai_${subj?.code}_Kelas_${cls?.name}_Sem_${activeSemester}`);
    showToast('Data nilai berhasil diekspor!', 'success');
  };

  const selectedSubject = subjects.find(s => s.id === selectedSubjectId);
  const selectedClass = classes.find(c => c.id === selectedClassId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-emerald-100 text-emerald-700 rounded-xl">
            <CheckSquare className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Penilaian Kurikulum Merdeka (Fase D)</h2>
            <p className="text-xs text-slate-500">Input nilai formatif TP, sumatif lingkup materi, sumatif akhir semester beserta deskripsi capaian</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportGrades}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-xl transition-all"
          >
            <Download className="w-4 h-4" />
            Export Excel
          </button>
          <button
            onClick={handleSaveAllGrades}
            className="flex items-center gap-1.5 px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
          >
            <Save className="w-4 h-4" />
            Simpan Seluruh Nilai
          </button>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div>
          <label className="font-semibold text-slate-600 block mb-1">Rombel Kelas</label>
          <select
            value={selectedClassId}
            onChange={(e) => setSelectedClassId(e.target.value)}
            className="w-full p-2 border border-slate-200 rounded-xl font-bold text-blue-700"
          >
            {classes.map(c => (
              <option key={c.id} value={c.id}>{c.name} (Tingkat {c.gradeLevel})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-semibold text-slate-600 block mb-1">Mata Pelajaran</label>
          <select
            value={selectedSubjectId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            className="w-full p-2 border border-slate-200 rounded-xl font-bold text-slate-800"
          >
            {subjects.map(s => (
              <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-semibold text-slate-600 block mb-1">Jenis Asesmen</label>
          <select
            value={assessmentType}
            onChange={(e) => setAssessmentType(e.target.value as any)}
            className="w-full p-2 border border-slate-200 rounded-xl font-semibold text-emerald-700"
          >
            <option value="Formatif">Formatif (Tujuan Pembelajaran / TP)</option>
            <option value="Sumatif_Materi">Sumatif Lingkup Materi (STS)</option>
            <option value="Sumatif_Akhir">Sumatif Akhir Semester (SAS / Rapor)</option>
          </select>
        </div>
      </div>

      {/* Batch Grade Entry Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-800">
              Daftar Peserta Didik ({classStudents.length} Siswa) • {selectedSubject?.name} • {selectedClass?.name}
            </span>
          </div>
          <span className="text-[11px] text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full font-semibold">
            KKTP Standar: 75
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200/80">
              <tr>
                <th className="p-3.5 pl-5 w-12 text-center">No</th>
                <th className="p-3.5">Nama Peserta Didik</th>
                <th className="p-3.5">NISN / NIS</th>
                <th className="p-3.5 w-32 text-center">Nilai (0 - 100)</th>
                <th className="p-3.5 w-32 text-center">Status Capaian</th>
                <th className="p-3.5 pr-5">Deskripsi Capaian Kompetensi (Rapor Merdeka)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {classStudents.map((st, idx) => {
                const currentScore = scores[st.id]?.score ?? 80;
                const currentDesc = scores[st.id]?.description ?? '';
                const isTuntas = currentScore >= 75;

                return (
                  <tr key={st.id} className="hover:bg-blue-50/20 transition-colors">
                    <td className="p-3.5 pl-5 text-center font-bold text-slate-400">{idx + 1}</td>
                    <td className="p-3.5">
                      <span className="font-bold text-slate-900 block">{st.fullName}</span>
                      <span className="text-[10px] text-slate-400">{st.gender === 'L' ? 'Laki-Laki' : 'Perempuan'}</span>
                    </td>
                    <td className="p-3.5 font-mono text-slate-500">{st.nisn}</td>
                    <td className="p-3.5 text-center">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={currentScore}
                        onChange={(e) => handleScoreChange(st.id, Number(e.target.value))}
                        className={`w-20 p-2 text-center font-bold rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                          isTuntas
                            ? 'border-emerald-300 bg-emerald-50/60 text-emerald-900 focus:ring-emerald-500'
                            : 'border-rose-300 bg-rose-50/60 text-rose-900 focus:ring-rose-500'
                        }`}
                      />
                    </td>
                    <td className="p-3.5 text-center">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        isTuntas ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {isTuntas ? 'Tercapai' : 'Perlu Bimbingan'}
                      </span>
                    </td>
                    <td className="p-3.5 pr-5">
                      <input
                        type="text"
                        value={currentDesc}
                        onChange={(e) => handleDescChange(st.id, e.target.value)}
                        className="w-full p-2 rounded-xl border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
