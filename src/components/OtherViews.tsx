import React, { useState } from 'react';
import {
  SchoolProfile,
  StakeholderFeedback,
  FollowUpAction,
  AppNotification,
  SchoolWorkplan,
  ProgramActivity,
  SupervisionLog,
  TeacherPerformance
} from '../types';
import {
  BookOpen,
  Smile,
  Info,
  FileText,
  AlertOctagon,
  Bell,
  CheckSquare,
  TrendingUp,
  Award,
  Calendar,
  User,
  Heart,
  HelpCircle,
  Activity,
  Star,
  Printer,
  ChevronRight,
  ClipboardList,
  Save,
  CheckCircle,
  Circle,
  Plus,
  Trash2
} from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

// ==========================================
// 1. EVALUASI PEMBELAJARAN
// ==========================================
export function EvaluasiPembelajaranView() {
  const KKMData = [
    { mapel: 'Matematika', rataRata: 82, kkm: 75 },
    { mapel: 'Fisika', rataRata: 80, kkm: 75 },
    { mapel: 'B. Ind', rataRata: 88, kkm: 75 },
    { mapel: 'Informatika', rataRata: 86, kkm: 75 },
    { mapel: 'Sejarah', rataRata: 85, kkm: 75 },
    { mapel: 'Kimia', rataRata: 79, kkm: 75 },
  ];

  return (
    <div className="space-y-6" id="evaluasi-pembelajaran-container">
      <div>
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-600" />
          Evaluasi & Mutu Pembelajaran
        </h2>
        <p className="text-xs text-slate-500 mt-1">Pantau rata-rata ketuntasan belajar siswa (KKM) dan kepatuhan modul pembelajaran</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm lg:col-span-2">
          <h3 className="text-sm font-bold text-slate-800 mb-4">Grafik Pencapaian Rata-Rata Nilai VS KKM (Kriteria Ketuntasan)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={KKMData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="mapel" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} domain={[50, 100]} />
                <Tooltip />
                <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="rataRata" name="Rata-rata Nilai Siswa" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="kkm" name="KKM Batas Minimum" fill="#F43F5E" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Kurikulum Merdeka Checklist */}
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-amber-500" />
            Kepatuhan Kurikulum Merdeka
          </h3>
          <div className="space-y-4 text-xs">
            {[
              { aspect: 'Ketersediaan TP/ATP Mapel', value: '100%', status: 'Tuntas' },
              { aspect: 'Modul Ajar Terdiferensiasi', value: '87.5%', status: 'Evaluasi' },
              { aspect: 'Pelaksanaan Proyek P5', value: '92.0%', status: 'Tuntas' },
              { aspect: 'Sistem Raport Digital (e-Rapor)', value: '100%', status: 'Tuntas' },
              { aspect: 'Asesmen Diagnostik Awal', value: '83.3%', status: 'Evaluasi' },
            ].map((as, i) => (
              <div key={i} className="flex justify-between items-center p-2.5 rounded-md bg-slate-50 border border-slate-200">
                <div>
                  <p className="font-semibold text-slate-700">{as.aspect}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Persentase Kesiapan: {as.value}</p>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${as.status === 'Tuntas' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                  {as.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. KEPUASAN STAKEHOLDER
// ==========================================
interface KepuasanStakeholderProps {
  feedbacks: StakeholderFeedback[];
  onAddFeedback: (cat: StakeholderFeedback['category'], aspect: string, score: number) => void;
}

export function KepuasanStakeholderView({ feedbacks, onAddFeedback }: KepuasanStakeholderProps) {
  const [aspectInput, setAspectInput] = useState('');
  const [categoryInput, setCategoryInput] = useState<StakeholderFeedback['category']>('Siswa');
  const [scoreInput, setScoreInput] = useState(90);

  const handleSurveySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aspectInput) return;
    onAddFeedback(categoryInput, aspectInput, scoreInput);
    setAspectInput('');
  };

  return (
    <div className="space-y-6" id="stakeholder-container">
      <div>
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Smile className="w-5 h-5 text-blue-600" />
          Kepuasan Stakeholder (Siswa, Guru, Orang Tua)
        </h2>
        <p className="text-xs text-slate-500 mt-1">Indeks kepuasan pelayanan sekolah berdasarkan hasil kuesioner semester berjalan</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Interactive Survey Form */}
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-rose-500" />
              Input Respons Kuesioner Baru
            </h3>
            <p className="text-[11px] text-slate-400 mb-4">Tambahkan tanggapan survei dari komite atau wali murid untuk memperbarui indeks kepuasan</p>

            <form onSubmit={handleSurveySubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500">Golongan Responden</label>
                <select
                  value={categoryInput}
                  onChange={(e) => setCategoryInput(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-2.5 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                >
                  <option value="Siswa">Siswa</option>
                  <option value="Guru">Guru / Tendik</option>
                  <option value="Orang Tua">Orang Tua Murid</option>
                  <option value="Komite">Komite Sekolah</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500">Aspek yang Dinilai</label>
                <input
                  type="text"
                  placeholder="cth: Keamanan Lingkungan Sekolah"
                  value={aspectInput}
                  onChange={(e) => setAspectInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-2.5 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                  required
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500 flex justify-between">
                  <span>Skor Kepuasan (0-100)</span>
                  <span className="font-bold text-blue-600">{scoreInput}%</span>
                </label>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={scoreInput}
                  onChange={(e) => setScoreInput(Number(e.target.value))}
                  className="w-full accent-blue-600 cursor-pointer"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-md shadow-sm transition-colors cursor-pointer"
              >
                Kirim Survei
              </button>
            </form>
          </div>
        </div>

        {/* Right: Results Table & Charts */}
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm lg:col-span-2">
          <h3 className="text-sm font-bold text-slate-800 mb-4">Daftar Indeks Kepuasan Terdaftar</h3>
          <div className="h-64 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={feedbacks} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" vertical={false} />
                <XAxis dataKey="aspect" stroke="#94A3B8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} domain={[50, 100]} />
                <Tooltip />
                <Bar dataKey="score" name="Skor Indeks (%)" fill="#8B5CF6">
                  {feedbacks.map((entry, index) => {
                    const colors = ['#8B5CF6', '#EC4899', '#3B82F6', '#F59E0B', '#10B981'];
                    return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="overflow-x-auto text-xs border border-slate-200 rounded-md">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                  <th className="p-3">RESPONDEN</th>
                  <th className="p-3">ASPEK</th>
                  <th className="p-3 text-center">INDeks SKOR</th>
                  <th className="p-3 text-center">JUMLAH RESPONDEN</th>
                  <th className="p-3 text-right">TREN</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {feedbacks.map((f) => (
                  <tr key={f.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded-full font-bold text-[9px] bg-purple-50 text-purple-600 border border-purple-100 uppercase tracking-wider">
                        {f.category}
                      </span>
                    </td>
                    <td className="p-3 font-bold text-slate-700">{f.aspect}</td>
                    <td className="p-3 text-center font-black text-slate-800">{f.score}%</td>
                    <td className="p-3 text-center text-slate-500 font-medium">{f.responseCount} Orang</td>
                    <td className="p-3 text-right text-emerald-600 font-bold">{f.trend}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. DATA SEKOLAH
// ==========================================
interface DataSekolahProps {
  profile: SchoolProfile;
  onUpdateProfile: (updates: Partial<SchoolProfile>) => void;
}

export function DataSekolahView({ profile, onUpdateProfile }: DataSekolahProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(profile.name);
  const [npsn, setNpsn] = useState(profile.npsn);
  const [headmaster, setHeadmaster] = useState(profile.headmaster);
  const [nipHeadmaster, setNipHeadmaster] = useState(profile.nipHeadmaster);
  const [committeeChair, setCommitteeChair] = useState(profile.committeeChair || 'Ir. H. Syarifudin, M.T.');
  const [address, setAddress] = useState(profile.address);
  const [totalTeachers, setTotalTeachers] = useState(String(profile.totalTeachers));
  const [totalStudents, setTotalStudents] = useState(String(profile.totalStudents));
  const [totalClasses, setTotalClasses] = useState(String(profile.totalClasses));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name,
      npsn,
      headmaster,
      nipHeadmaster,
      committeeChair,
      address,
      totalTeachers: Number(totalTeachers),
      totalStudents: Number(totalStudents),
      totalClasses: Number(totalClasses),
    });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6" id="data-sekolah-container">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-600" />
            Profil & Data Sekolah {profile.name}
          </h2>
          <p className="text-xs text-slate-500 mt-1">Kelola data umum kelembagaan, pejabat komite, personil tendik, dan data statistik peserta didik</p>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-md shadow-sm transition-colors cursor-pointer"
        >
          {isEditing ? 'Batal Edit' : 'Edit Informasi Sekolah'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: General Info Sheet */}
        <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm lg:col-span-2">
          {isEditing ? (
            <form onSubmit={handleSave} className="space-y-4 text-xs">
              <h3 className="text-sm font-bold text-slate-800 mb-2">Edit Identitas Sekolah & Komite</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1 md:col-span-2">
                  <label className="text-[11px] font-semibold text-slate-500">Nama Satuan Sekolah / Pendidikan</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-2.5 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden font-bold"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500">NPSN (Nomor Pokok Sekolah Nasional)</label>
                  <input
                    type="text"
                    value={npsn}
                    onChange={(e) => setNpsn(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-2.5 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden font-mono"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500">Nama Pejabat Komite Sekolah</label>
                  <input
                    type="text"
                    value={committeeChair}
                    onChange={(e) => setCommitteeChair(e.target.value)}
                    placeholder="cth: Ir. H. Syarifudin, M.T."
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-2.5 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500">Nama Kepala Sekolah</label>
                  <input
                    type="text"
                    value={headmaster}
                    onChange={(e) => setHeadmaster(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-2.5 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500">NIP Kepala Sekolah</label>
                  <input
                    type="text"
                    value={nipHeadmaster}
                    onChange={(e) => setNipHeadmaster(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-2.5 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
                <div className="space-y-1 col-span-1 md:col-span-2">
                  <label className="text-[11px] font-semibold text-slate-500">Alamat Sekolah</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-2.5 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500">Jumlah Guru & Tendik</label>
                  <input
                    type="number"
                    value={totalTeachers}
                    onChange={(e) => setTotalTeachers(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-2.5 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500">Jumlah Siswa</label>
                  <input
                    type="number"
                    value={totalStudents}
                    onChange={(e) => setTotalStudents(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-2.5 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
                <div className="space-y-1 md:col-span-2">
                  <label className="text-[11px] font-semibold text-slate-500">Jumlah Rombel (Kelas)</label>
                  <input
                    type="number"
                    value={totalClasses}
                    onChange={(e) => setTotalClasses(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-2.5 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md shadow-sm transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" /> Simpan Profil
              </button>
            </form>
          ) : (
            <div className="space-y-4" id="data-sekolah-view">
              <h3 className="text-sm font-bold text-slate-800">Lembar Identitas Satuan Pendidikan</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <p className="text-slate-400 font-semibold uppercase text-[10px]">Nama Satuan Pendidikan</p>
                  <p className="text-slate-800 font-bold mt-1 text-sm">{profile.name}</p>
                </div>
                <div>
                  <p className="text-slate-400 font-semibold uppercase text-[10px]">Nomor Pokok Sekolah Nasional (NPSN)</p>
                  <p className="text-slate-800 font-mono mt-1 text-sm font-bold">{profile.npsn}</p>
                </div>
                <div>
                  <p className="text-slate-400 font-semibold uppercase text-[10px]">Kepala Sekolah</p>
                  <p className="text-slate-800 font-bold mt-1 text-sm">{profile.headmaster}</p>
                  <p className="text-slate-400 text-[11px] mt-0.5 font-medium">NIP: {profile.nipHeadmaster}</p>
                </div>
                <div>
                  <p className="text-slate-400 font-semibold uppercase text-[10px]">Pejabat / Ketua Komite Sekolah</p>
                  <p className="text-slate-800 font-bold mt-1 text-sm">{profile.committeeChair || 'Ir. H. Syarifudin, M.T.'}</p>
                  <p className="text-slate-400 text-[11px] mt-0.5 font-medium">Komite Sekolah {profile.name}</p>
                </div>
                <div>
                  <p className="text-slate-400 font-semibold uppercase text-[10px]">Akreditasi BAN-SM</p>
                  <p className="text-emerald-600 font-bold mt-1 text-sm">{profile.accreditation}</p>
                </div>
                <div>
                  <p className="text-slate-400 font-semibold uppercase text-[10px]">Jenjang / Bentuk Pendidikan</p>
                  <p className="text-slate-800 font-bold mt-1 text-sm">{profile.grade}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-slate-400 font-semibold uppercase text-[10px]">Alamat Lengkap</p>
                  <p className="text-slate-800 font-medium mt-1">{profile.address}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: School Quick Stats */}
        <div className="space-y-4">
          <div className="bg-slate-900 text-white p-5 rounded-xl shadow-sm space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Statistik Umum</h4>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <p className="text-2xl font-black">{profile.totalTeachers}</p>
                <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Guru/Tendik</p>
              </div>
              <div>
                <p className="text-2xl font-black">{profile.totalStudents}</p>
                <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Siswa</p>
              </div>
              <div>
                <p className="text-2xl font-black">{profile.totalClasses}</p>
                <p className="text-[10px] text-slate-400 mt-0.5 font-medium">Rombel</p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm text-xs space-y-2">
            <h4 className="text-xs font-bold text-slate-800 mb-3">Visi Sekolah</h4>
            <p className="text-slate-600 italic leading-relaxed font-medium">
              &ldquo;Terwujudnya sekolah yang unggul dalam ilmu pengetahuan dan teknologi, berkarakter mulia, serta peduli terhadap pelestarian lingkungan.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. LAPORAN MONEV
// ==========================================
interface LaporanMonevProps {
  workplans: SchoolWorkplan[];
  activities: ProgramActivity[];
  logs: SupervisionLog[];
  teachers: TeacherPerformance[];
  profile: SchoolProfile;
}

export function LaporanMonevView({ workplans, activities, logs, teachers, profile }: LaporanMonevProps) {
  const handlePrint = () => {
    window.print();
  };

  const completedActivities = activities.filter((a) => a.status === 'Selesai').length;
  const avgCapaian = workplans.length
    ? (workplans.reduce((sum, wp) => sum + wp.actualPercent, 0) / workplans.length).toFixed(1)
    : '0';

  return (
    <div className="space-y-6" id="laporan-monev-container">
      {/* Action Header */}
      <div className="flex justify-between items-center bg-white p-4 border border-slate-200 rounded-xl shadow-sm" id="laporan-actions-bar">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Laporan Bulanan Monitoring & Evaluasi
          </h2>
          <p className="text-xs text-slate-500 mt-1">Unduh, cetak, atau bagikan rangkuman akuntabilitas kepala sekolah</p>
        </div>

        <button
          onClick={handlePrint}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-md shadow-sm transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          Cetak Dokumen Laporan
        </button>
      </div>

      {/* Printable Sheet Area */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-8 max-w-4xl mx-auto space-y-6 text-slate-800 print:p-0 print:border-none print:shadow-none" id="laporan-cetak-sheet">
        {/* Document Header */}
        <div className="border-b-4 border-double border-slate-900 pb-3 flex items-center gap-4">
          <img src="/logo_smkm.svg" alt="Logo SMKS Muhammadiyah Sampit" className="w-20 h-20 object-contain shrink-0" />
          <div className="flex-1 text-center pr-10">
            <h1 className="text-xs font-bold uppercase tracking-wider text-slate-700">MAJELIS PENDIDIKAN DASAR MENENGAH DAN PNF</h1>
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">PIMPINAN DAERAH MUHAMMADIYAH KOTAWARINGIN TIMUR</h2>
            <h3 className="text-base font-black uppercase text-blue-950 mt-0.5">{profile.name}</h3>
            <p className="text-[10px] text-slate-700 font-semibold mt-0.5">
              TERAKREDITASI "A" | NPSN: {profile.npsn}
            </p>
            <p className="text-[9px] text-slate-500 italic font-medium">
              {profile.address}
            </p>
          </div>
        </div>

        {/* Document Title */}
        <div className="text-center py-2">
          <h4 className="text-sm font-black uppercase underline">Laporan Eksekutif Supervisi, Monitoring & Evaluasi (MONEV)</h4>
          <p className="text-[11px] text-slate-500 font-bold mt-1">Tahun Ajaran 2026/2027 — Semester Genap</p>
        </div>

        {/* 1. General Info */}
        <div className="space-y-2">
          <h5 className="text-xs font-bold uppercase border-l-4 border-blue-600 pl-2">I. Pendahuluan & Profil Kelembagaan</h5>
          <p className="text-xs leading-relaxed text-slate-600 font-medium">
            Laporan bulanan ini disusun sebagai bentuk transparansi dan akuntabilitas kinerja manajerial kepala sekolah dalam mengawasi rencana kerja sekolah (RKS), progres kegiatan rutin, evaluasi kinerja pendidik dewan guru, dan pengarsipan bukti fisik berupa dokumentasi sekolah.
          </p>
          <table className="w-full text-left border border-slate-200 text-xs mt-2">
            <tbody>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="p-2.5 font-bold w-48 text-slate-500 uppercase tracking-wider text-[10px]">Kepala Sekolah</td>
                <td className="p-2.5 font-bold text-slate-800">{profile.headmaster}</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="p-2.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">NIP</td>
                <td className="p-2.5 font-medium text-slate-800">{profile.nipHeadmaster}</td>
              </tr>
              <tr className="border-b border-slate-200 bg-slate-50/50">
                <td className="p-2.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Nilai Rata-rata Capaian Program</td>
                <td className="p-2.5 font-black text-blue-700">{avgCapaian}% (Sangat Baik)</td>
              </tr>
              <tr className="border-b border-slate-200">
                <td className="p-2.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Aktivitas Terlaksana</td>
                <td className="p-2.5 font-bold text-slate-800">{completedActivities} dari {activities.length} Kegiatan Selesai</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 2. Program Performance */}
        <div className="space-y-2">
          <h5 className="text-xs font-bold uppercase border-l-4 border-blue-600 pl-2">II. Kinerja Rencana Kerja Sekolah (RKS)</h5>
          <table className="w-full text-left border border-slate-200 text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500 uppercase tracking-wider text-[10px]">
                <th className="p-2.5">Nama Program Kerja</th>
                <th className="p-2.5">PIC / Pelaksana</th>
                <th className="p-2.5 text-center">Anggaran Dialokasikan</th>
                <th className="p-2.5 text-center">Capaian Realisasi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {workplans.map((wp) => (
                <tr key={wp.id} className="text-slate-600 hover:bg-slate-50/50 transition-colors">
                  <td className="p-2.5 font-bold text-slate-800">{wp.programName}</td>
                  <td className="p-2.5 font-medium">{wp.pic}</td>
                  <td className="p-2.5 text-center font-mono">Rp {wp.budget.toLocaleString('id-ID')}</td>
                  <td className="p-2.5 text-center font-black text-slate-800">{wp.actualPercent}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 3. Supervision Logs */}
        <div className="space-y-2">
          <h5 className="text-xs font-bold uppercase border-l-4 border-blue-600 pl-2">III. Rekapitulasi Supervisi Kelas</h5>
          <table className="w-full text-left border border-slate-200 text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-bold text-slate-500 uppercase tracking-wider text-[10px]">
                <th className="p-2.5">Nama Guru</th>
                <th className="p-2.5">Mapel & Kelas</th>
                <th className="p-2.5 text-center">Skor Akhir</th>
                <th className="p-2.5">Saran / Rekomendasi Utama</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((log) => (
                <tr key={log.id} className="text-slate-600 hover:bg-slate-50/50 transition-colors">
                  <td className="p-2.5 font-bold text-slate-800">{log.teacherName}</td>
                  <td className="p-2.5 font-medium">{log.subject} (Ruang {log.classGrade})</td>
                  <td className="p-2.5 text-center font-bold text-emerald-600">{log.overallGrade}</td>
                  <td className="p-2.5 italic text-slate-500 font-medium">&ldquo;{log.recommendation}&rdquo;</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Signature Box */}
        <div className="pt-10 flex justify-end text-xs" id="laporan-signatures">
          <div className="text-center space-y-12 w-64">
            <div>
              <p className="font-medium text-slate-500">Sampit, {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              <p className="font-bold">Kepala Sekolah {profile.name},</p>
            </div>
            <div>
              <p className="font-bold underline text-slate-800">{profile.headmaster}</p>
              <p className="text-slate-500 font-medium">NIP: {profile.nipHeadmaster}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 5. TINDAK LANJUT
// ==========================================
interface TindakLanjutProps {
  followUps: FollowUpAction[];
  onAddFollowUp: (task: string, source: string, assignee: string, dueDate: string) => void;
  onToggleStatus: (id: string) => void;
  onDeleteFollowUp: (id: string) => void;
}

export function TindakLanjutView({ followUps, onAddFollowUp, onToggleStatus, onDeleteFollowUp }: TindakLanjutProps) {
  const [task, setTask] = useState('');
  const [source, setSource] = useState('');
  const [assignee, setAssignee] = useState('');
  const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0]);
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!task || !source || !assignee) return;
    onAddFollowUp(task, source, assignee, dueDate);
    setTask('');
    setSource('');
    setAssignee('');
    setIsAdding(false);
  };

  return (
    <div className="space-y-6" id="tindak-lanjut-container">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-blue-600" />
            Tindak Lanjut & Rencana Aksi
          </h2>
          <p className="text-xs text-slate-500 mt-1">Lacak dewan tugas hasil rekomendasi supervisi kelas atau temuan evaluasi program</p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-md shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Tambah Rencana Aksi
        </button>
      </div>

      {/* Adding Form */}
      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4" id="add-action-form">
          <h3 className="text-sm font-bold text-slate-800">Tambah Tugas Tindak Lanjut</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Nama Tugas / Rencana Tindakan</label>
              <input
                type="text"
                placeholder="cth: Penyusunan Rencana Evaluasi Pembelajaran"
                value={task}
                onChange={(e) => setTask(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Sumber Rekomendasi (Temuan)</label>
              <input
                type="text"
                placeholder="cth: Temuan Supervisi Rina Wijayanti"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Penanggung Jawab (Penerima)</label>
              <input
                type="text"
                placeholder="cth: Dra. Endang Sulastri"
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Tenggat Waktu (Deadline)</label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 border border-slate-200 text-slate-500 font-semibold text-xs rounded-md hover:bg-slate-50 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white font-semibold text-xs rounded-md hover:bg-blue-700 cursor-pointer"
            >
              Simpan Tugas
            </button>
          </div>
        </form>
      )}

      {/* Action Table List */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm" id="tindak-lanjut-list">
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                <th className="p-3 text-center w-12">STATUS</th>
                <th className="p-3">DESKRIPSI TUGAS</th>
                <th className="p-3">TEMUAN SUMBER</th>
                <th className="p-3">PENANGGUNG JAWAB</th>
                <th className="p-3 text-center">TENGGAT WAKTU</th>
                <th className="p-3 text-center w-20">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {followUps.map((fu) => {
                const isDone = fu.status === 'Selesai';
                return (
                  <tr key={fu.id} className={`hover:bg-slate-50/50 transition-colors ${isDone ? 'bg-slate-50/30 font-medium' : ''}`}>
                    {/* Tick box Status */}
                    <td className="p-3 text-center">
                      <button
                        onClick={() => onToggleStatus(fu.id)}
                        className="text-slate-400 hover:text-blue-600 transition-colors cursor-pointer inline-block"
                        title={isDone ? 'Buka Status' : 'Selesaikan Tugas'}
                      >
                        {isDone ? (
                          <CheckCircle className="w-5 h-5 text-emerald-500" />
                        ) : fu.status === 'Proses' ? (
                          <Activity className="w-5 h-5 text-blue-500" />
                        ) : (
                          <Circle className="w-5 h-5" />
                        )}
                      </button>
                    </td>

                    <td className="p-3 font-bold text-slate-800">
                      <span className={isDone ? 'line-through text-slate-400' : ''}>{fu.task}</span>
                    </td>

                    <td className="p-3">
                      <span className="text-slate-500 font-bold">{fu.source}</span>
                    </td>

                    <td className="p-3 font-semibold text-slate-600">
                      {fu.assignee}
                    </td>

                    <td className="p-3 text-center text-slate-500 font-bold font-mono">
                      {fu.dueDate}
                    </td>

                    <td className="p-3 text-center">
                      <button
                        onClick={() => onDeleteFollowUp(fu.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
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
}

// ==========================================
// 6. NOTIFIKASI
// ==========================================
interface NotifikasiProps {
  notifications: AppNotification[];
  onMarkRead: (id: string) => void;
  onClearAll: () => void;
}

export function NotifikasiView({ notifications, onMarkRead, onClearAll }: NotifikasiProps) {
  return (
    <div className="space-y-6" id="notifikasi-container">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-600" />
            Kotak Masuk Notifikasi & Peringatan
          </h2>
          <p className="text-xs text-slate-500 mt-1">Pantau rilis info, verifikasi anggaran, atau peringatan keterlambatan program</p>
        </div>

        <button
          onClick={onClearAll}
          className="text-xs font-bold text-red-500 hover:text-red-700 cursor-pointer transition-colors"
        >
          Bersihkan Semua Notifikasi
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4" id="notifications-list">
        {notifications.map((not) => {
          let catColor = 'bg-blue-50 text-blue-600 border border-blue-100';
          if (not.category === 'warning') catColor = 'bg-orange-50 text-orange-600 border border-orange-100';
          if (not.category === 'success') catColor = 'bg-emerald-50 text-emerald-600 border border-emerald-100';

          return (
            <div
              key={not.id}
              className={`p-4 rounded-md border flex gap-4 items-start justify-between transition-all ${
                not.read ? 'bg-slate-50/50 border-slate-200 opacity-60' : 'bg-white border-blue-100 shadow-sm'
              }`}
            >
              <div className="flex gap-3 items-start">
                <span className={`p-2 rounded-md text-xs font-bold shrink-0 ${catColor}`}>
                  {not.category.toUpperCase()}
                </span>

                <div className="text-xs">
                  <p className="font-bold text-slate-800 flex items-center gap-2">
                    {not.title}
                    {!not.read && (
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full inline-block"></span>
                    )}
                  </p>
                  <p className="text-slate-600 mt-1 font-medium leading-relaxed">{not.message}</p>
                  <span className="text-[10px] text-slate-400 font-bold block mt-1.5">{not.timestamp}</span>
                </div>
              </div>

              {!not.read && (
                <button
                  onClick={() => onMarkRead(not.id)}
                  className="text-[10px] bg-slate-100 text-slate-500 px-2.5 py-1.5 rounded-md font-bold hover:bg-slate-200 cursor-pointer shrink-0 transition-colors"
                >
                  Tandai Dibaca
                </button>
              )}
            </div>
          );
        })}

        {notifications.length === 0 && (
          <div className="text-center py-12 text-slate-400 font-medium">
            <Bell className="w-12 h-12 mx-auto text-slate-200 mb-2" />
            Kotak masuk notifikasi kosong.
          </div>
        )}
      </div>
    </div>
  );
}
