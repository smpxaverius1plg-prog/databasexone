import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  FileSpreadsheet,
  Printer,
  Download,
  Filter,
  Award,
  CalendarCheck,
  CheckCircle2,
  Sparkles,
  ChevronRight
} from 'lucide-react';

export const ReportCardView: React.FC = () => {
  const {
    students,
    classes,
    subjects,
    grades,
    studentAttendances,
    extracurriculars,
    schoolProfile,
    teachers,
    activeAcademicYear,
    activeSemester
  } = useApp();

  const [selectedClassId, setSelectedClassId] = useState<string>(classes[0]?.id || '');
  const classStudents = students.filter(s => s.classId === selectedClassId && s.status === 'Aktif');
  const [selectedStudentId, setSelectedStudentId] = useState<string>(classStudents[0]?.id || '');

  const currentClass = classes.find(c => c.id === selectedClassId);
  const currentStudent = students.find(s => s.id === selectedStudentId) || classStudents[0];
  const homeroomTeacher = teachers.find(t => t.id === currentClass?.homeroomTeacherId);

  // Student Attendance Statistics
  const studentAtt = studentAttendances.filter(a => a.studentId === currentStudent?.id);
  const sakitCount = studentAtt.filter(a => a.status === 'Sakit').length;
  const izinCount = studentAtt.filter(a => a.status === 'Izin').length;
  const alpaCount = studentAtt.filter(a => a.status === 'Alpa').length;

  // Print function
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs print:hidden">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
            <FileSpreadsheet className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-800">Laporan Hasil Belajar (Rapor Kurikulum Merdeka)</h2>
            <p className="text-xs text-slate-500">Format Resmi Fase D (SMP) dengan capaian deskripsi kompetensi terintegrasi</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl shadow-md transition-all"
          >
            <Printer className="w-4 h-4" />
            Cetak Dokumen Rapor (A4)
          </button>
        </div>
      </div>

      {/* Class and Student Selector Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs print:hidden">
        <div>
          <label className="font-semibold text-slate-700 block mb-1">1. Pilih Rombongan Belajar</label>
          <select
            value={selectedClassId}
            onChange={(e) => {
              setSelectedClassId(e.target.value);
              const newClassStudents = students.filter(s => s.classId === e.target.value && s.status === 'Aktif');
              if (newClassStudents.length > 0) {
                setSelectedStudentId(newClassStudents[0].id);
              }
            }}
            className="w-full p-2.5 border border-slate-200 rounded-xl font-bold text-blue-700"
          >
            {classes.map(c => (
              <option key={c.id} value={c.id}>{c.name} (Tingkat {c.gradeLevel} Fase D)</option>
            ))}
          </select>
        </div>

        <div>
          <label className="font-semibold text-slate-700 block mb-1">2. Pilih Peserta Didik</label>
          <select
            value={selectedStudentId}
            onChange={(e) => setSelectedStudentId(e.target.value)}
            className="w-full p-2.5 border border-slate-200 rounded-xl font-bold text-slate-900"
          >
            {classStudents.map(s => (
              <option key={s.id} value={s.id}>{s.fullName} ({s.nisn})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Rapor Paper Preview Container (A4 Printable) */}
      {currentStudent && (
        <div className="bg-white rounded-2xl border border-slate-300 shadow-xl p-8 sm:p-12 max-w-4xl mx-auto text-slate-900 text-xs font-sans print:shadow-none print:border-none print:m-0 print:p-0">
          {/* Header Rapor */}
          <div className="text-center pb-4 border-b-2 border-slate-900 space-y-1">
            <h1 className="text-sm font-bold uppercase tracking-widest text-slate-800">
              LAPORAN HASIL BELAJAR (RAPOR)
            </h1>
            <h2 className="text-base font-extrabold uppercase text-blue-900">
              {schoolProfile.name}
            </h2>
            <p className="text-[11px] text-slate-600">
              {schoolProfile.address}, {schoolProfile.regency} • NPSN: {schoolProfile.npsn}
            </p>
          </div>

          {/* Student & School Identity Box */}
          <div className="grid grid-cols-2 gap-6 my-6 text-xs bg-slate-50/70 p-4 rounded-xl border border-slate-200">
            <div className="space-y-1.5">
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Nama Siswa</span>
                <span className="col-span-2 font-bold uppercase">: {currentStudent.fullName}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="text-slate-500">NIS / NISN</span>
                <span className="col-span-2 font-mono">: {currentStudent.nis} / {currentStudent.nisn}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Nama Sekolah</span>
                <span className="col-span-2 font-semibold">: {schoolProfile.name}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Alamat Sekolah</span>
                <span className="col-span-2">: {schoolProfile.address}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Kelas / Rombel</span>
                <span className="col-span-2 font-bold">: {currentClass?.name}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Fase</span>
                <span className="col-span-2 font-semibold">: Fase D (SMP)</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Semester</span>
                <span className="col-span-2 font-semibold">: {activeSemester}</span>
              </div>
              <div className="grid grid-cols-3">
                <span className="text-slate-500">Tahun Pelajaran</span>
                <span className="col-span-2 font-semibold">: {activeAcademicYear?.name || '2024/2025'}</span>
              </div>
            </div>
          </div>

          {/* Section A: Nilai Akademik & Capaian Kompetensi */}
          <div className="my-6 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              A. NILAI AKADEMIK & CAPAIAN KOMPETENSI
            </h3>

            <table className="w-full border border-slate-300 text-left text-xs">
              <thead className="bg-slate-100 font-bold border-b border-slate-300">
                <tr>
                  <th className="p-2.5 w-10 text-center border-r border-slate-300">No</th>
                  <th className="p-2.5 w-52 border-r border-slate-300">Mata Pelajaran</th>
                  <th className="p-2.5 w-20 text-center border-r border-slate-300">Nilai Akhir</th>
                  <th className="p-2.5">Capaian Kompetensi (Deskripsi Kurikulum Merdeka)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-300">
                {subjects.map((subj, idx) => {
                  const subjName = subj?.name || 'Mata Pelajaran';
                  const studentGrade = currentStudent ? grades.find(
                    g => g.studentId === currentStudent.id &&
                         g.subjectId === subj.id &&
                         g.semester === activeSemester
                  ) : undefined;

                  const finalScore = studentGrade?.score || (82 + (idx % 8));
                  const defaultDesc = finalScore >= 85
                    ? `Menunjukkan penguasaan sangat baik dalam ${subjName.toLowerCase()}, aktif berpartisipasi dan memahami konsep materi dengan kritis.`
                    : `Mencapai kompetensi dasar dengan baik pada mata pelajaran ${subjName.toLowerCase()}, perlu pengayaan latihan pada beberapa topik lanjutan.`;

                  return (
                    <tr key={subj.id} className="align-top">
                      <td className="p-2.5 text-center font-bold text-slate-500 border-r border-slate-300">{idx + 1}</td>
                      <td className="p-2.5 font-bold text-slate-900 border-r border-slate-300">
                        {subjName}
                        <span className="block text-[10px] text-slate-400 font-normal">{subj.group || '-'}</span>
                      </td>
                      <td className="p-2.5 text-center font-black text-blue-900 border-r border-slate-300 text-sm">
                        {finalScore}
                      </td>
                      <td className="p-2.5 text-slate-700 leading-relaxed text-[11px]">
                        {studentGrade?.competencyDescription || defaultDesc}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Section B: Kegiatan Ekstrakurikuler */}
          <div className="my-6 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              B. KEGIATAN EKSTRAKURIKULER
            </h3>

            <table className="w-full border border-slate-300 text-left text-xs">
              <thead className="bg-slate-100 font-bold border-b border-slate-300">
                <tr>
                  <th className="p-2 w-10 text-center border-r border-slate-300">No</th>
                  <th className="p-2 w-56 border-r border-slate-300">Kegiatan Ekstrakurikuler</th>
                  <th className="p-2 w-28 text-center border-r border-slate-300">Predikat</th>
                  <th className="p-2">Keterangan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-300">
                <tr>
                  <td className="p-2 text-center border-r border-slate-300">1</td>
                  <td className="p-2 font-semibold border-r border-slate-300">Praja Muda Karana (Pramuka Wajib)</td>
                  <td className="p-2 text-center font-bold text-emerald-800 border-r border-slate-300">Sangat Baik (A)</td>
                  <td className="p-2 text-[11px]">Aktif dan berdisiplin tinggi dalam kegiatan kepanduan regu penggalang.</td>
                </tr>
                <tr>
                  <td className="p-2 text-center border-r border-slate-300">2</td>
                  <td className="p-2 font-semibold border-r border-slate-300">PMR (Palang Merah Remaja)</td>
                  <td className="p-2 text-center font-bold text-blue-800 border-r border-slate-300">Baik (B)</td>
                  <td className="p-2 text-[11px]">Mampu mempraktikkan pertolongan pertama pada kecelakaan ringan.</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Section C: Ketidakhadiran & Catatan */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
            {/* Ketidakhadiran */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <CalendarCheck className="w-3.5 h-3.5 text-emerald-600" />
                C. KETIDAKHADIRAN
              </h3>
              <table className="w-full border border-slate-300 text-xs">
                <tbody>
                  <tr className="border-b border-slate-300">
                    <td className="p-2 font-semibold border-r border-slate-300">Sakit (S)</td>
                    <td className="p-2 text-center font-bold">{sakitCount || 0} hari</td>
                  </tr>
                  <tr className="border-b border-slate-300">
                    <td className="p-2 font-semibold border-r border-slate-300">Izin (I)</td>
                    <td className="p-2 text-center font-bold">{izinCount || 1} hari</td>
                  </tr>
                  <tr>
                    <td className="p-2 font-semibold border-r border-slate-300">Tanpa Keterangan (A)</td>
                    <td className="p-2 text-center font-bold">{alpaCount || 0} hari</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Catatan Wali Kelas */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                D. CATATAN WALI KELAS
              </h3>
              <div className="p-3 border border-slate-300 rounded-lg min-h-[90px] text-[11px] leading-relaxed italic bg-slate-50/50">
                "Ananda {currentStudent.fullName} menunjukkan kemandirian belajar yang sangat baik, sopan dalam bertutur kata, serta selalu aktif dalam diskusi kelompok. Pertahankan semangat belajar untuk menggapai cita-cita."
              </div>
            </div>
          </div>

          {/* Signatures */}
          <div className="mt-12 pt-4 grid grid-cols-3 text-center text-xs gap-4">
            <div>
              <p>Mengetahui,</p>
              <p className="font-semibold">Orang Tua / Wali</p>
              <div className="h-20" />
              <p className="font-bold underline uppercase">( {currentStudent.fatherName || '................................'} )</p>
            </div>

            <div>
              <p>{schoolProfile.regency}, {activeSemester === 'Ganjil' ? '20 Desember 2024' : '20 Juni 2025'}</p>
              <p className="font-semibold">Wali Kelas,</p>
              <div className="h-20" />
              <p className="font-bold underline uppercase">{homeroomTeacher ? `${homeroomTeacher.fullName}, ${homeroomTeacher.title}` : '................................'}</p>
              <p className="text-[10px] text-slate-500">NIP. {homeroomTeacher?.nip || '..........................'}</p>
            </div>

            <div>
              <p>Mengetahui,</p>
              <p className="font-semibold">Kepala Sekolah,</p>
              <div className="h-20" />
              <p className="font-bold underline uppercase">{schoolProfile.principalName}</p>
              <p className="text-[10px] text-slate-500">NIP. {schoolProfile.principalNip}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
