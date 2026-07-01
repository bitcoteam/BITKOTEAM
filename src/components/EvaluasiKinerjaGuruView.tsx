import React, { useState } from 'react';
import { TeacherPerformance } from '../types';
import { Users, Search, Plus, Trash2, Award, Edit3, Save, Star } from 'lucide-react';

interface EvaluasiKinerjaGuruViewProps {
  teachers: TeacherPerformance[];
  onAddTeacher: (t: Omit<TeacherPerformance, 'id'>) => void;
  onUpdateTeacher: (id: string, updates: Partial<TeacherPerformance>) => void;
  onDeleteTeacher: (id: string) => void;
}

export default function EvaluasiKinerjaGuruView({
  teachers,
  onAddTeacher,
  onUpdateTeacher,
  onDeleteTeacher,
}: EvaluasiKinerjaGuruViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [nip, setNip] = useState('');
  const [subject, setSubject] = useState('');
  const [p1, setP1] = useState(90); // Perencanaan
  const [p2, setP2] = useState(90); // Pelaksanaan
  const [p3, setP3] = useState(90); // Penilaian
  const [p4, setP4] = useState(90); // Pengembangan
  const [p5, setP5] = useState(90); // Kedisiplinan

  // Editing states
  const [editP1, setEditP1] = useState(90);
  const [editP2, setEditP2] = useState(90);
  const [editP3, setEditP3] = useState(90);
  const [editP4, setEditP4] = useState(90);
  const [editP5, setEditP5] = useState(90);

  const getOverallScore = (t: TeacherPerformance) => {
    const s = t.scores;
    return (s.perencanaan + s.pelaksanaan + s.penilaian + s.pengembangan + s.kedisiplinan) / 5;
  };

  const getRating = (score: number) => {
    if (score >= 90) return { label: 'Sangat Baik', color: 'bg-emerald-50 text-emerald-600 border border-emerald-100' };
    if (score >= 80) return { label: 'Baik', color: 'bg-blue-50 text-blue-600 border border-blue-100' };
    if (score >= 70) return { label: 'Cukup', color: 'bg-orange-50 text-orange-600 border border-orange-100' };
    return { label: 'Kurang', color: 'bg-red-50 text-red-600 border border-red-100' };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !nip || !subject) return;

    onAddTeacher({
      name,
      nip,
      subject,
      scores: {
        perencanaan: Number(p1),
        pelaksanaan: Number(p2),
        penilaian: Number(p3),
        pengembangan: Number(p4),
        kedisiplinan: Number(p5),
      },
      lastEvaluated: new Date().toISOString().split('T')[0],
    });

    // Reset Form
    setName('');
    setNip('');
    setSubject('');
    setP1(90);
    setP2(90);
    setP3(90);
    setP4(90);
    setP5(90);
    setIsAdding(false);
  };

  const handleStartEdit = (t: TeacherPerformance) => {
    setEditingId(t.id);
    setEditP1(t.scores.perencanaan);
    setEditP2(t.scores.pelaksanaan);
    setEditP3(t.scores.penilaian);
    setEditP4(t.scores.pengembangan);
    setEditP5(t.scores.kedisiplinan);
  };

  const handleSaveEdit = (id: string) => {
    onUpdateTeacher(id, {
      scores: {
        perencanaan: editP1,
        pelaksanaan: editP2,
        penilaian: editP3,
        pengembangan: editP4,
        kedisiplinan: editP5,
      },
      lastEvaluated: new Date().toISOString().split('T')[0],
    });
    setEditingId(null);
  };

  const filteredTeachers = teachers.filter((t) =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.nip.includes(searchTerm) ||
    t.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6" id="evaluasi-kinerja-guru-container">
      {/* Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4" id="ekg-header">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Evaluasi Kinerja Guru (EKG)
          </h2>
          <p className="text-xs text-slate-500 mt-1">Supervisi kompetensi pendidik berdasarkan 5 pilar utama standar nasional pendidikan</p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-md shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Registrasi & Evaluasi Guru
        </button>
      </div>

      {/* Adding Form */}
      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4" id="add-teacher-form">
          <h3 className="text-sm font-bold text-slate-800">Registrasi & Input Nilai Guru</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Nama Lengkap Guru (Gelar)</label>
              <input
                type="text"
                placeholder="cth: Rina Wijayanti, S.Pd."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">NIP / NUPTK</label>
              <input
                type="text"
                placeholder="cth: 19820412 200902 2 004"
                value={nip}
                onChange={(e) => setNip(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Mata Pelajaran Diampu</label>
              <input
                type="text"
                placeholder="cth: Matematika Peminatan"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            {/* Assessment Sliders */}
            <div className="space-y-2 col-span-1 md:col-span-3 border-t border-slate-200 pt-3">
              <h4 className="text-xs font-bold text-slate-700">Nilai Kompetensi (0 - 100)</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500 flex justify-between">
                    <span>Perencanaan</span>
                    <span className="text-blue-600 font-bold">{p1}</span>
                  </label>
                  <input type="range" min="50" max="100" value={p1} onChange={(e) => setP1(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500 flex justify-between">
                    <span>Pelaksanaan</span>
                    <span className="text-blue-600 font-bold">{p2}</span>
                  </label>
                  <input type="range" min="50" max="100" value={p2} onChange={(e) => setP2(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500 flex justify-between">
                    <span>Penilaian</span>
                    <span className="text-blue-600 font-bold">{p3}</span>
                  </label>
                  <input type="range" min="50" max="100" value={p3} onChange={(e) => setP3(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500 flex justify-between">
                    <span>Pengembangan</span>
                    <span className="text-blue-600 font-bold">{p4}</span>
                  </label>
                  <input type="range" min="50" max="100" value={p4} onChange={(e) => setP4(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500 flex justify-between">
                    <span>Kedisiplinan</span>
                    <span className="text-blue-600 font-bold">{p5}</span>
                  </label>
                  <input type="range" min="50" max="100" value={p5} onChange={(e) => setP5(Number(e.target.value))} className="w-full accent-blue-600 cursor-pointer" />
                </div>
              </div>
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
              Simpan Data Guru
            </button>
          </div>
        </form>
      )}

      {/* Teachers List Card */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm" id="teachers-list-card">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          <div className="relative w-full sm:max-w-xs">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Cari nama guru, NIP, atau mata pelajaran..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-md pl-9 pr-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>
          <span className="text-xs text-slate-500 font-medium">Terdaftar {filteredTeachers.length} Guru di SMA Negeri 1 Contoh</span>
        </div>

        {/* Teachers Table / Edit */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-bold bg-slate-50 uppercase tracking-wider text-[11px]">
                <th className="py-3 px-3">Guru & Mata Pelajaran</th>
                <th className="py-3 px-3 text-center">Perencanaan</th>
                <th className="py-3 px-3 text-center">Pelaksanaan</th>
                <th className="py-3 px-3 text-center">Penilaian</th>
                <th className="py-3 px-3 text-center">Pengembangan</th>
                <th className="py-3 px-3 text-center">Kedisiplinan</th>
                <th className="py-3 px-3 text-center font-bold">Rata-Rata</th>
                <th className="py-3 px-3 text-center">Predikat</th>
                <th className="py-3 px-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTeachers.map((t) => {
                const overall = getOverallScore(t);
                const rating = getRating(overall);
                const isEditing = editingId === t.id;

                return (
                  <tr key={t.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 px-3">
                      <p className="font-bold text-slate-800 text-sm">{t.name}</p>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5">
                        NIP: {t.nip} | Mapel: <span className="text-blue-600 font-semibold">{t.subject}</span>
                      </p>
                    </td>

                    {/* Planning Score */}
                    <td className="py-4 px-3 text-center">
                      {isEditing ? (
                        <input type="number" min="0" max="100" value={editP1} onChange={(e) => setEditP1(Number(e.target.value))} className="w-12 bg-slate-50 border border-slate-200 rounded px-1.5 py-1 text-center font-bold text-slate-700" />
                      ) : (
                        <span className="font-semibold text-slate-600">{t.scores.perencanaan}</span>
                      )}
                    </td>

                    {/* Execution Score */}
                    <td className="py-4 px-3 text-center">
                      {isEditing ? (
                        <input type="number" min="0" max="100" value={editP2} onChange={(e) => setEditP2(Number(e.target.value))} className="w-12 bg-slate-50 border border-slate-200 rounded px-1.5 py-1 text-center font-bold text-slate-700" />
                      ) : (
                        <span className="font-semibold text-slate-600">{t.scores.pelaksanaan}</span>
                      )}
                    </td>

                    {/* Grading Score */}
                    <td className="py-4 px-3 text-center">
                      {isEditing ? (
                        <input type="number" min="0" max="100" value={editP3} onChange={(e) => setEditP3(Number(e.target.value))} className="w-12 bg-slate-50 border border-slate-200 rounded px-1.5 py-1 text-center font-bold text-slate-700" />
                      ) : (
                        <span className="font-semibold text-slate-600">{t.scores.penilaian}</span>
                      )}
                    </td>

                    {/* Development Score */}
                    <td className="py-4 px-3 text-center">
                      {isEditing ? (
                        <input type="number" min="0" max="100" value={editP4} onChange={(e) => setEditP4(Number(e.target.value))} className="w-12 bg-slate-50 border border-slate-200 rounded px-1.5 py-1 text-center font-bold text-slate-700" />
                      ) : (
                        <span className="font-semibold text-slate-600">{t.scores.pengembangan}</span>
                      )}
                    </td>

                    {/* Discipline Score */}
                    <td className="py-4 px-3 text-center">
                      {isEditing ? (
                        <input type="number" min="0" max="100" value={editP5} onChange={(e) => setEditP5(Number(e.target.value))} className="w-12 bg-slate-50 border border-slate-200 rounded px-1.5 py-1 text-center font-bold text-slate-700" />
                      ) : (
                        <span className="font-semibold text-slate-600">{t.scores.kedisiplinan}</span>
                      )}
                    </td>

                    {/* Average */}
                    <td className="py-4 px-3 text-center">
                      <span className="font-bold text-slate-800 text-sm">{overall.toFixed(1)}</span>
                    </td>

                    {/* Overall Rating Badge */}
                    <td className="py-4 px-3 text-center">
                      <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase tracking-wider ${rating.color}`}>
                        {rating.label}
                      </span>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        {isEditing ? (
                          <button
                            onClick={() => handleSaveEdit(t.id)}
                            className="p-1 bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border border-emerald-200 rounded-md transition-colors cursor-pointer"
                            title="Simpan"
                          >
                            <Save className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            onClick={() => handleStartEdit(t)}
                            className="p-1 bg-slate-50 text-slate-500 hover:text-blue-600 hover:bg-blue-50 border border-slate-200 rounded-md transition-colors cursor-pointer"
                            title="Edit Nilai"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          onClick={() => onDeleteTeacher(t.id)}
                          className="p-1 bg-slate-50 text-slate-400 hover:text-red-500 hover:bg-red-50 border border-slate-200 rounded-md transition-colors cursor-pointer"
                          title="Hapus"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredTeachers.length === 0 && (
                <tr>
                  <td colSpan={9} className="py-8 text-center text-slate-400 font-medium">
                    Tidak ada guru pendidik yang ditemukan.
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
