import React from 'react';
import { Student } from '../../types';
import { useApp } from '../../context/AppContext';
import { X, Printer, QrCode, Award } from 'lucide-react';

interface CardStudentIdModalProps {
  student: Student | null;
  onClose: () => void;
}

export const CardStudentIdModal: React.FC<CardStudentIdModalProps> = ({ student, onClose }) => {
  const { schoolProfile, classes } = useApp();

  if (!student) return null;

  const studentClass = classes.find(c => c.id === student.classId);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Kartu Tanda Peserta Didik (KTPD)</h3>
            <p className="text-xs text-slate-500">Standar Kurikulum Merdeka Fase D</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              Cetak Kartu
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Card Area */}
        <div className="mt-6 flex flex-col items-center justify-center print:m-0 print:p-0">
          <div className="w-[420px] h-[250px] bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white rounded-2xl p-4 shadow-xl relative overflow-hidden border border-blue-400/30 flex flex-col justify-between">
            {/* Background geometric accents */}
            <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-blue-500/20 blur-2xl pointer-events-none" />
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-xl pointer-events-none" />

            {/* Header */}
            <div className="flex items-center gap-3 border-b border-white/20 pb-2 relative z-10">
              <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 shadow-md">
                <span className="font-bold text-blue-900 text-xs">SMP</span>
              </div>
              <div className="flex-1">
                <h4 className="font-extrabold text-sm tracking-wide text-white uppercase">{schoolProfile.name}</h4>
                <p className="text-[9px] text-blue-200 line-clamp-1">{schoolProfile.address}</p>
                <p className="text-[9px] text-amber-300 font-medium">NPSN: {schoolProfile.npsn} | Akreditasi: {schoolProfile.accreditation}</p>
              </div>
              <Award className="w-6 h-6 text-amber-400 shrink-0" />
            </div>

            {/* Content Body */}
            <div className="flex items-center gap-4 my-auto relative z-10">
              <div className="w-20 h-24 rounded-lg bg-slate-200 border-2 border-white/80 overflow-hidden shrink-0 shadow-inner flex items-center justify-center">
                {student.photoUrl ? (
                  <img src={student.photoUrl} alt={student.fullName} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-2xl font-bold text-slate-400">{student.fullName.charAt(0)}</span>
                )}
              </div>

              <div className="flex-1 space-y-1 text-xs">
                <div>
                  <p className="text-[9px] text-blue-200 uppercase font-semibold">Nama Lengkap</p>
                  <p className="font-bold text-white tracking-wide text-xs">{student.fullName}</p>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div>
                    <span className="text-blue-200 text-[9px] block">NIS / NISN</span>
                    <span className="font-mono font-medium text-white">{student.nis} / {student.nisn}</span>
                  </div>
                  <div>
                    <span className="text-blue-200 text-[9px] block">Kelas / Fase</span>
                    <span className="font-medium text-white">{studentClass?.name || '-'} / Fase D</span>
                  </div>
                </div>
                <div className="text-[9px]">
                  <span className="text-blue-200 block">Tempat, Tanggal Lahir</span>
                  <span className="text-slate-100">{student.birthPlace}, {student.birthDate}</span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-2 border-t border-white/20 text-[9px] text-blue-200 relative z-10">
              <span className="font-mono">KARTU PELAJAR ELEKTRONIK</span>
              <div className="flex items-center gap-1.5 text-white">
                <QrCode className="w-3.5 h-3.5 text-amber-300" />
                <span className="font-mono text-[9px]">{student.nisn}</span>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-400 mt-4 text-center">
            * Kartu ini adalah tanda pengenal resmi peserta didik SMP Merdeka Kurikulum Merdeka.
          </p>
        </div>
      </div>
    </div>
  );
};
