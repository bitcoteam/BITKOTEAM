export interface SchoolWorkplan {
  id: string;
  programName: string;
  targetPercent: number;
  actualPercent: number;
  budget: number;
  category: string;
  pic: string;
  semester: 'Ganjil' | 'Genap';
  academicYear: string;
}

export interface DriveDocument {
  id: string;
  title: string;
  driveUrl: string;
  fileType: 'PDF' | 'DOCX' | 'XLSX' | 'Folder' | 'Gambar' | 'Spreadsheet' | 'Lainnya';
  category?: 'SK & Surat Tugas' | 'LPJ & Keuangan' | 'Modul & Proposal' | 'Presensi & Dokumentasi' | 'Laporan Evaluasi' | 'Lainnya';
  status: 'Tersimpan' | 'Perlu Revisi' | 'Draft' | 'Belum Ada';
  uploadedAt?: string;
  fileSize?: string;
}

export interface ProgramActivity {
  id: string;
  code: string;
  name: string;
  category: string;
  status: 'Selesai' | 'Berjalan' | 'Terlambat' | 'Belum Mulai';
  progress: number;
  month: string;
  pic: string;
  notes?: string;
  driveFolderUrl?: string;
  driveDocs?: DriveDocument[];
}

export interface TeacherPerformance {
  id: string;
  name: string;
  nip: string;
  subject: string;
  scores: {
    perencanaan: number; // e.g. 0-100
    pelaksanaan: number;
    penilaian: number;
    pengembangan: number;
    kedisiplinan: number;
  };
  lastEvaluated: string;
}

export interface SupervisionLog {
  id: string;
  teacherId: string;
  teacherName: string;
  subject: string;
  classGrade: string;
  date: string;
  scores: {
    perencanaan: 'A' | 'B+' | 'B' | 'C' | 'D';
    pelaksanaan: 'A' | 'B+' | 'B' | 'C' | 'D';
    penilaian: 'A' | 'B+' | 'B' | 'C' | 'D';
  };
  overallGrade: 'A - Sangat Baik' | 'B+ - Baik' | 'B - Cukup' | 'C - Perlu Pembinaan';
  notes: string;
  recommendation: string;
}

export interface StakeholderFeedback {
  id: string;
  category: 'Siswa' | 'Guru' | 'Orang Tua' | 'Komite';
  aspect: string;
  score: number; // 0-100
  responseCount: number;
  trend: string; // e.g. "Naik 1.4%"
}

export interface SchoolDocument {
  id: string;
  title: string;
  category: 'Akademik' | 'Kegiatan Siswa' | 'Sarana Prasarana' | 'Rapat & Workshop' | 'Lainnya';
  date: string;
  imageUrl: string;
  description: string;
}

export interface FollowUpAction {
  id: string;
  task: string;
  source: string; // e.g. "Hasil Supervisi Bu Rina", "Monev Program"
  assignee: string;
  dueDate: string;
  status: 'Belum Mulai' | 'Proses' | 'Selesai';
  notes: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  category: 'warning' | 'info' | 'success';
  read: boolean;
}

export interface SchoolProfile {
  name: string;
  npsn: string;
  headmaster: string;
  nipHeadmaster: string;
  committeeChair?: string;
  address: string;
  grade: string;
  accreditation: string;
  totalTeachers: number;
  totalStudents: number;
  totalClasses: number;
}

export interface RapbsRevenue {
  id: string;
  sourceName: string;
  category: 'Pemerintah' | 'Komite' | 'Masyarakat' | 'Alumni' | 'Usaha Mandiri' | 'Lainnya';
  amount: number;
  notes?: string;
}

export interface RapbsExpense {
  id: string;
  expenseName: string;
  category: 'Operasional' | 'Pemeliharaan' | 'Sarpras & Buku' | 'Kesiswaan & Ekskul' | 'Lainnya';
  amount: number;
  notes?: string;
}

