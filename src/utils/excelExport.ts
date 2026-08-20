import * as XLSX from 'xlsx';

export function exportToExcel(data: any[], fileName: string, sheetName = 'Data') {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
}

export function exportToCSV(data: any[], fileName: string) {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const csv = XLSX.utils.sheet_to_csv(worksheet);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${fileName}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export interface ImportResult<T> {
  success: boolean;
  data: T[];
  errors: { row: number; field: string; message: string }[];
  totalRows: number;
}

export async function parseExcelFile<T>(
  file: File,
  requiredFields: string[] = []
): Promise<ImportResult<T>> {
  return new Promise((resolve) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet);

        const errors: { row: number; field: string; message: string }[] = [];
        const validRows: T[] = [];

        jsonData.forEach((row, index) => {
          const rowNum = index + 2; // header is row 1
          let hasError = false;

          for (const field of requiredFields) {
            if (row[field] === undefined || row[field] === null || String(row[field]).trim() === '') {
              errors.push({
                row: rowNum,
                field,
                message: `Kolom '${field}' wajib diisi (kosong pada baris ${rowNum})`
              });
              hasError = true;
            }
          }

          if (!hasError) {
            validRows.push(row as T);
          }
        });

        resolve({
          success: errors.length === 0,
          data: validRows,
          errors,
          totalRows: jsonData.length
        });
      } catch (err: any) {
        resolve({
          success: false,
          data: [],
          errors: [{ row: 0, field: 'File', message: `Gagal membaca format berkas: ${err?.message || 'Error tidak diketahui'}` }],
          totalRows: 0
        });
      }
    };

    reader.onerror = () => {
      resolve({
        success: false,
        data: [],
        errors: [{ row: 0, field: 'File', message: 'Gagal memproses file' }],
        totalRows: 0
      });
    };

    reader.readAsArrayBuffer(file);
  });
}

export function importFromExcel<T = any>(
  file: File,
  param2?: string[] | ((rows: T[]) => void)
): Promise<ImportResult<T>> {
  if (typeof param2 === 'function') {
    return parseExcelFile<T>(file).then((result) => {
      param2(result.data);
      return result;
    });
  }
  return parseExcelFile<T>(file, param2 || []);
}


export function downloadStudentTemplate() {
  const template = [
    {
      'NIS': '240701',
      'NISN': '0098765431',
      'Nama Lengkap': 'Ahmad Faiz Al-Ghifari',
      'Nama Panggilan': 'Faiz',
      'Jenis Kelamin (L/P)': 'L',
      'NIK': '1671011504100001',
      'Tempat Lahir': 'Palembang',
      'Tanggal Lahir (YYYY-MM-DD)': '2011-04-15',
      'Agama': 'Islam',
      'Alamat': 'Jl. Kol. H. Burlian No. 24',
      'RT/RW': '004/002',
      'Kelurahan': 'Sukarami',
      'Kecamatan': 'Sukarami',
      'Kabupaten/Kota': 'Kota Palembang',
      'Provinsi': 'Sumatera Selatan',
      'No Telepon/HP': '081277665501',
      'Email': 'faiz.ghifari@siswa.smpmerdeka1.sch.id',
      'Asal Sekolah': 'SD Negeri 109 Palembang',
      'Nama Ayah': 'H. Rusli Al-Ghifari',
      'Pekerjaan Ayah': 'Wiraswasta',
      'No HP Ayah': '081271112233',
      'Nama Ibu': 'Hj. Mardiana',
      'Pekerjaan Ibu': 'PNS',
      'No HP Ibu': '081373334455'
    }
  ];
  exportToExcel(template, 'Template_Import_Siswa_SIAKAD');
}

export function downloadTeacherTemplate() {
  const template = [
    {
      'NIP': '198203152008011009',
      'NUPTK': '3441760662200013',
      'Nama Lengkap': 'Budi Santoso',
      'Gelar': 'S.Pd.',
      'Jenis Kelamin (L/P)': 'L',
      'NIK': '1671031503820003',
      'Tempat Lahir': 'Baturaja',
      'Tanggal Lahir (YYYY-MM-DD)': '1982-03-15',
      'Agama': 'Islam',
      'Pendidikan Terakhir': 'S1 Pendidikan IPA',
      'Jurusan': 'Pendidikan Fisika',
      'Status Kepegawaian': 'Guru Tetap (PNS/GTY)',
      'Pangkat/Golongan': 'Penata Tk. I (III/d)',
      'Jabatan': 'Guru Mata Pelajaran',
      'No HP': '081273994455',
      'Email': 'budi.santoso@smpmerdeka1.sch.id',
      'Alamat': 'Jl. R. Soekamto No. 15'
    }
  ];
  exportToExcel(template, 'Template_Import_Guru_SIAKAD');
}

export function downloadGradeTemplate() {
  const template = [
    {
      'NIS': '240701',
      'Nama Siswa': 'Ahmad Faiz Al-Ghifari',
      'Kode Mapel': 'MTK',
      'Kode TP': 'TP-MTK-7.1',
      'Jenis Asesmen': 'Formatif',
      'Nama Asesmen': 'Kuis Rasio & Proporsi',
      'Nilai (0-100)': '88',
      'Deskripsi/Catatan Capaian': 'Sangat memahami konsep rasio senilai dan kontekstual'
    }
  ];
  exportToExcel(template, 'Template_Import_Nilai_Kurikulum_Merdeka');
}
