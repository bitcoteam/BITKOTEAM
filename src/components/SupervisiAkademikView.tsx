import React, { useState } from 'react';
import { SupervisionLog, TeacherPerformance } from '../types';
import { ShieldCheck, Plus, Search, Calendar, FileText, ChevronDown, CheckSquare, Trash2 } from 'lucide-react';

interface SupervisiAkademikViewProps {
  logs: SupervisionLog[];
  teachers: TeacherPerformance[];
  onAddLog: (log: Omit<SupervisionLog, 'id'>) => void;
  onDeleteLog: (id: string) => void;
}

export default function SupervisiAkademikView({
  logs,
  teachers,
  onAddLog,
  onDeleteLog,
}: SupervisiAkademikViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  // Form states
  const [teacherId, setTeacherId] = useState('');
  const [subject, setSubject] = useState('');
  const [classGrade, setClassGrade] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [scorePerencanaan, setScorePerencanaan] = useState<'A' | 'B+' | 'B' | 'C' | 'D'>('A');
  const [scorePelaksanaan, setScorePelaksanaan] = useState<'A' | 'B+' | 'B' | 'C' | 'D'>('A');
  const [scorePenilaian, setScorePenilaian] = useState<'A' | 'B+' | 'B' | 'C' | 'D'>('B+');
  const [notes, setNotes] = useState('');
  const [recommendation, setRecommendation] = useState('');

  const handleTeacherChange = (id: string) => {
    setTeacherId(id);
    const chosen = teachers.find((t) => t.id === id);
    if (chosen) {
      setSubject(chosen.subject);
    }
  };

  const getOverallGrade = (p: string, l: string, n: string): SupervisionLog['overallGrade'] => {
    // Basic weight logic for grades
    const scoreMap: Record<string, number> = { A: 4, 'B+': 3.5, B: 3, C: 2, D: 1 };
    const avg = (scoreMap[p] + scoreMap[l] + scoreMap[n]) / 3;

    if (avg >= 3.8) return 'A - Sangat Baik';
    if (avg >= 3.2) return 'B+ - Baik';
    if (avg >= 2.5) return 'B - Cukup';
    return 'C - Perlu Pembinaan';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teacherId || !classGrade || !date) return;

    const teacherObj = teachers.find((t) => t.id === teacherId);
    if (!teacherObj) return;

    const overall = getOverallGrade(scorePerencanaan, scorePelaksanaan, scorePenilaian);

    onAddLog({
      teacherId,
      teacherName: teacherObj.name,
      subject,
      classGrade,
      date,
      scores: {
        perencanaan: scorePerencanaan,
        pelaksanaan: scorePelaksanaan,
        penilaian: scorePenilaian,
      },
      overallGrade: overall,
      notes,
      recommendation,
    });

    // Reset
    setTeacherId('');
    setSubject('');
    setClassGrade('');
    setDate(new Date().toISOString().split('T')[0]);
    setScorePerencanaan('A');
    setScorePelaksanaan('A');
    setScorePenilaian('B+');
    setNotes('');
    setRecommendation('');
    setIsAdding(false);
  };

  const filteredLogs = logs.filter((log) =>
    log.teacherName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.classGrade.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6" id="supervisi-akademik-container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4" id="supervisi-header">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            Supervisi Akademik (Kunjungan Kelas)
          </h2>
          <p className="text-xs text-slate-500 mt-1">Lakukan monitoring langsung ke ruang kelas dewan guru dewan pendidikan</p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-md shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Log Kunjungan Baru
        </button>
      </div>

      {/* Add Log Form */}
      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4" id="add-supervisi-form">
          <h3 className="text-sm font-bold text-slate-800">Log Hasil Kunjungan Kelas</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Teacher Select */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Pilih Guru Pendidik</label>
              <select
                value={teacherId}
                onChange={(e) => handleTeacherChange(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              >
                <option value="">-- Pilih Guru --</option>
                {teachers.map((t) => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>

            {/* Subject */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Mata Pelajaran</label>
              <input
                type="text"
                placeholder="cth: Matematika"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            {/* Class */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Ruang Kelas</label>
              <input
                type="text"
                placeholder="cth: XII IPA 1"
                value={classGrade}
                onChange={(e) => setClassGrade(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            {/* Date */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Tanggal Supervisi</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>
          </div>

          {/* Scores checklist */}
          <div className="border-t border-slate-200 pt-3 space-y-2">
            <h4 className="text-xs font-bold text-slate-700">Skor Instrumen Supervisi</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500">1. Perencanaan Pembelajaran (RPP)</label>
                <select
                  value={scorePerencanaan}
                  onChange={(e) => setScorePerencanaan(e.target.value as any)}
                  className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                >
                  <option value="A">A (Sangat Memuaskan)</option>
                  <option value="B+">B+ (Sangat Baik)</option>
                  <option value="B">B (Baik)</option>
                  <option value="C">C (Cukup)</option>
                  <option value="D">D (Kurang)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500">2. Pelaksanaan Kegiatan (KBM)</label>
                <select
                  value={scorePelaksanaan}
                  onChange={(e) => setScorePelaksanaan(e.target.value as any)}
                  className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                >
                  <option value="A">A (Sangat Memuaskan)</option>
                  <option value="B+">B+ (Sangat Baik)</option>
                  <option value="B">B (Baik)</option>
                  <option value="C">C (Cukup)</option>
                  <option value="D">D (Kurang)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500">3. Penilaian Hasil Belajar</label>
                <select
                  value={scorePenilaian}
                  onChange={(e) => setScorePenilaian(e.target.value as any)}
                  className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                >
                  <option value="A">A (Sangat Memuaskan)</option>
                  <option value="B+">B+ (Sangat Baik)</option>
                  <option value="B">B (Baik)</option>
                  <option value="C">C (Cukup)</option>
                  <option value="D">D (Kurang)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Catatan Temuan / Keunggulan</label>
              <textarea
                placeholder="cth: Penyampaian materi interaktif dengan video..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Saran Tindak Lanjut / Rekomendasi</label>
              <textarea
                placeholder="cth: Pertahankan KBM aktif, optimalkan penulisan instrumen formatif..."
                value={recommendation}
                onChange={(e) => setRecommendation(e.target.value)}
                rows={2}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 border border-slate-200 text-slate-500 font-semibold text-xs rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-md transition-colors cursor-pointer"
            >
              Simpan Hasil Supervisi
            </button>
          </div>
        </form>
      )}

      {/* Logs View List */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm" id="supervisi-logs-list">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          <div className="relative w-full sm:max-w-xs">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Cari hasil supervisi guru, mapel atau kelas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-md pl-9 pr-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>
          <span className="text-xs text-slate-500 font-medium">Terdapat {filteredLogs.length} hasil kunjungan terarsip</span>
        </div>

        {/* Supervision Logs Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-bold bg-slate-50 uppercase tracking-wider text-[11px]">
                <th className="py-3 px-3">Guru / Tanggal</th>
                <th className="py-3 px-3">Mapel & Kelas</th>
                <th className="py-3 px-3 text-center">Perencanaan (RPP)</th>
                <th className="py-3 px-3 text-center">Pelaksanaan (KBM)</th>
                <th className="py-3 px-3 text-center">Penilaian Belajar</th>
                <th className="py-3 px-3 text-center">Kesimpulan Nilai</th>
                <th className="py-3 px-3">Rekomendasi Kepala Sekolah</th>
                <th className="py-3 px-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => {
                let badgeColor = 'bg-slate-100 text-slate-600';
                if (log.overallGrade.includes('Sangat Baik')) badgeColor = 'bg-emerald-50 text-emerald-600 border border-emerald-100';
                else if (log.overallGrade.includes('Baik')) badgeColor = 'bg-blue-50 text-blue-600 border border-blue-100';
                else if (log.overallGrade.includes('Cukup')) badgeColor = 'bg-orange-50 text-orange-600 border border-orange-100';

                return (
                  <tr key={log.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-3">
                      <p className="font-bold text-slate-800 text-sm">{log.teacherName}</p>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {log.date}
                      </p>
                    </td>
                    <td className="py-4 px-3">
                      <p className="font-semibold text-slate-600">{log.subject}</p>
                      <p className="text-[10px] text-slate-500 font-bold">Ruang {log.classGrade}</p>
                    </td>

                    <td className="py-4 px-3 text-center">
                      <span className="w-6 h-6 inline-flex rounded-full bg-slate-100 font-bold items-center justify-center text-[11px] text-slate-700">
                        {log.scores.perencanaan}
                      </span>
                    </td>

                    <td className="py-4 px-3 text-center">
                      <span className="w-6 h-6 inline-flex rounded-full bg-slate-100 font-bold items-center justify-center text-[11px] text-slate-700">
                        {log.scores.pelaksanaan}
                      </span>
                    </td>

                    <td className="py-4 px-3 text-center">
                      <span className="w-6 h-6 inline-flex rounded-full bg-slate-100 font-bold items-center justify-center text-[11px] text-slate-700">
                        {log.scores.penilaian}
                      </span>
                    </td>

                    <td className="py-4 px-3 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase tracking-wider inline-block ${badgeColor}`}>
                        {log.overallGrade}
                      </span>
                    </td>

                    <td className="py-4 px-3 max-w-[200px]">
                      {log.recommendation ? (
                        <p className="text-[11px] text-slate-600 line-clamp-2 italic" title={log.recommendation}>
                          &ldquo;{log.recommendation}&rdquo;
                        </p>
                      ) : (
                        <span className="text-slate-400 text-[10px] italic">Tidak ada rekomendasi</span>
                      )}
                    </td>

                    <td className="py-4 px-3 text-center">
                      <button
                        onClick={() => onDeleteLog(log.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                        title="Hapus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
              {filteredLogs.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400 font-medium">
                    Tidak ada hasil supervisi kelas yang ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
