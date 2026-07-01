import React, { useState } from 'react';
import { SchoolWorkplan } from '../types';
import { Target, Plus, Search, Calendar, Landmark, User, Trash2 } from 'lucide-react';

interface RencanaKerjaViewProps {
  workplans: SchoolWorkplan[];
  onAddWorkplan: (wp: Omit<SchoolWorkplan, 'id'>) => void;
  onDeleteWorkplan: (id: string) => void;
}

export default function RencanaKerjaView({
  workplans,
  onAddWorkplan,
  onDeleteWorkplan,
}: RencanaKerjaViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  // Form states
  const [programName, setProgramName] = useState('');
  const [category, setCategory] = useState('Akademik');
  const [budget, setBudget] = useState('');
  const [pic, setPic] = useState('');
  const [targetPercent, setTargetPercent] = useState('100');
  const [actualPercent, setActualPercent] = useState('0');
  const [semester, setSemester] = useState<'Ganjil' | 'Genap'>('Genap');

  const filteredWorkplans = workplans.filter((wp) =>
    wp.programName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    wp.pic.toLowerCase().includes(searchTerm.toLowerCase()) ||
    wp.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalBudget = workplans.reduce((sum, wp) => sum + wp.budget, 0);
  const avgCapaian = workplans.length
    ? (workplans.reduce((sum, wp) => sum + wp.actualPercent, 0) / workplans.length).toFixed(1)
    : '0';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!programName || !pic || !budget) return;

    onAddWorkplan({
      programName,
      category,
      budget: Number(budget),
      pic,
      targetPercent: Number(targetPercent),
      actualPercent: Number(actualPercent),
      semester,
      academicYear: '2026/2027',
    });

    // Reset Form
    setProgramName('');
    setCategory('Akademik');
    setBudget('');
    setPic('');
    setTargetPercent('100');
    setActualPercent('0');
    setIsAdding(false);
  };

  return (
    <div className="space-y-6" id="rencana-kerja-container">
      {/* Title & Stats */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4" id="rks-header">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-600" />
            Rencana Kerja Sekolah (RKS)
          </h2>
          <p className="text-xs text-slate-500 mt-1">Kelola dan rencanakan target kinerja tahun ajaran berjalan</p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-md shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Tambah Rencana Kerja
        </button>
      </div>

      {/* RKS Stats Header */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6" id="rks-stats">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Program Kerja</span>
          <p className="text-2xl font-bold text-slate-900 mt-1">{workplans.length}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Total Anggaran Dialokasikan</span>
          <p className="text-2xl font-bold text-slate-900 mt-1">Rp {totalBudget.toLocaleString('id-ID')}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Rata-rata Capaian Program</span>
          <p className="text-2xl font-bold text-blue-600 mt-1">{avgCapaian}%</p>
        </div>
      </div>

      {/* Adding Panel */}
      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4" id="add-rks-form">
          <h3 className="text-sm font-bold text-slate-800">Tambah Program Kerja Baru</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Nama Program Kerja</label>
              <input
                type="text"
                placeholder="cth: Pembangunan Pojok Baca Literasi"
                value={programName}
                onChange={(e) => setProgramName(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Kategori</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
              >
                <option value="Akademik">Akademik</option>
                <option value="Kesiswaan">Kesiswaan</option>
                <option value="SDM">Pengembangan SDM</option>
                <option value="Sarpras">Sarana & Prasarana</option>
                <option value="Mutu">Penjaminan Mutu</option>
                <option value="Manajemen">Manajemen & Humas</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Anggaran (Rp)</label>
              <input
                type="number"
                placeholder="cth: 15000000"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Penanggung Jawab (PIC)</label>
              <input
                type="text"
                placeholder="cth: Wakasek Humas"
                value={pic}
                onChange={(e) => setPic(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Target Capaian (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={targetPercent}
                onChange={(e) => setTargetPercent(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Realisasi Awal (%)</label>
              <input
                type="number"
                min="0"
                max="100"
                value={actualPercent}
                onChange={(e) => setActualPercent(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Semester</label>
              <div className="flex gap-4 pt-2">
                <label className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                  <input
                    type="radio"
                    name="semester"
                    checked={semester === 'Ganjil'}
                    onChange={() => setSemester('Ganjil')}
                  />
                  Ganjil
                </label>
                <label className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                  <input
                    type="radio"
                    name="semester"
                    checked={semester === 'Genap'}
                    onChange={() => setSemester('Genap')}
                  />
                  Genap
                </label>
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
              Simpan Rencana
            </button>
          </div>
        </form>
      )}

      {/* List / Search Row */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm" id="rks-list-card">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          <div className="relative w-full sm:max-w-xs">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Cari program kerja atau PIC..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-md pl-9 pr-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>
          <span className="text-xs text-slate-500 font-medium">Menampilkan {filteredWorkplans.length} program</span>
        </div>

        {/* Workplans Cards/Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 font-bold bg-slate-50 uppercase tracking-wider text-[11px]">
                <th className="py-3 px-3">Nama Program</th>
                <th className="py-3 px-3">Kategori</th>
                <th className="py-3 px-3">Anggaran</th>
                <th className="py-3 px-3">PIC / Pelaksana</th>
                <th className="py-3 px-3">Target / Capaian</th>
                <th className="py-3 px-3 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredWorkplans.map((wp) => (
                <tr key={wp.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 px-3">
                    <p className="font-bold text-slate-800 text-sm">{wp.programName}</p>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> TA {wp.academicYear} — Sem {wp.semester}
                    </p>
                  </td>
                  <td className="py-4 px-3">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold uppercase">
                      {wp.category}
                    </span>
                  </td>
                  <td className="py-4 px-3">
                    <span className="font-semibold text-slate-800 flex items-center gap-0.5">
                      <Landmark className="w-3 h-3 text-slate-400" />
                      Rp {wp.budget.toLocaleString('id-ID')}
                    </span>
                  </td>
                  <td className="py-4 px-3">
                    <span className="font-medium text-slate-600 flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      {wp.pic}
                    </span>
                  </td>
                  <td className="py-4 px-3">
                    <div className="space-y-1 max-w-[120px]">
                      <div className="flex justify-between font-bold text-[10px] text-slate-500">
                        <span>Target {wp.targetPercent}%</span>
                        <span className="text-blue-600">{wp.actualPercent}%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600 rounded-full"
                          style={{ width: `${Math.min(100, (wp.actualPercent / wp.targetPercent) * 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-3 text-center">
                    <button
                      onClick={() => onDeleteWorkplan(wp.id)}
                      className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                      title="Hapus"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredWorkplans.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 font-medium">
                    Tidak ada rencana kerja yang ditemukan.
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
