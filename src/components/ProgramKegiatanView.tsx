import React, { useState } from 'react';
import { ProgramActivity } from '../types';
import { ClipboardList, Plus, Search, Edit2, CheckCircle, Play, AlertTriangle, Clock, Trash2, Sliders } from 'lucide-react';

interface ProgramKegiatanViewProps {
  activities: ProgramActivity[];
  onAddActivity: (act: Omit<ProgramActivity, 'id'>) => void;
  onUpdateActivity: (id: string, updates: Partial<ProgramActivity>) => void;
  onDeleteActivity: (id: string) => void;
}

export default function ProgramKegiatanView({
  activities,
  onAddActivity,
  onUpdateActivity,
  onDeleteActivity,
}: ProgramKegiatanViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [category, setCategory] = useState('Akademik');
  const [status, setStatus] = useState<ProgramActivity['status']>('Belum Mulai');
  const [progress, setProgress] = useState(0);
  const [month, setMonth] = useState('Januari');
  const [pic, setPic] = useState('');
  const [notes, setNotes] = useState('');

  // Editing temp state
  const [tempProgress, setTempProgress] = useState(0);
  const [tempStatus, setTempStatus] = useState<ProgramActivity['status']>('Belum Mulai');

  const filteredActivities = activities.filter((act) =>
    act.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    act.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    act.pic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !pic || !code) return;

    onAddActivity({
      code,
      name,
      category,
      status,
      progress,
      month,
      pic,
      notes,
    });

    // Reset Form
    setName('');
    setCode('');
    setCategory('Akademik');
    setStatus('Belum Mulai');
    setProgress(0);
    setMonth('Januari');
    setPic('');
    setNotes('');
    setIsAdding(false);
  };

  const handleStartEditing = (act: ProgramActivity) => {
    setEditingId(act.id);
    setTempProgress(act.progress);
    setTempStatus(act.status);
  };

  const handleSaveEdit = (id: string) => {
    onUpdateActivity(id, {
      progress: tempProgress,
      status: tempStatus,
    });
    setEditingId(null);
  };

  return (
    <div className="space-y-6" id="program-kegiatan-container">
      {/* Title & Stats */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4" id="activities-header">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-blue-600" />
            Program & Kegiatan Sekolah
          </h2>
          <p className="text-xs text-slate-500 mt-1">Lacak instrumen kerja pelaksanaan, status, dan penanggung jawab program</p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-md shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Tambah Kegiatan Baru
        </button>
      </div>

      {/* Adding Form */}
      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4" id="add-activity-form">
          <h3 className="text-sm font-bold text-slate-800">Tambah Kegiatan Baru</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Kode Kegiatan</label>
              <input
                type="text"
                placeholder="cth: ACT-007"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Nama Kegiatan</label>
              <input
                type="text"
                placeholder="cth: Pembagian Lapor Semester Ganjil"
                value={name}
                onChange={(e) => setName(e.target.value)}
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
                <option value="Supervisi">Supervisi Akademik</option>
                <option value="SDM">Pengembangan SDM</option>
                <option value="Sarpras">Sarana Prasarana</option>
                <option value="Manajemen">Manajemen & Humas</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Bulan Pelaksanaan</label>
              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
              >
                {['Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember', 'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni'].map((m) => (
                  <option key={m} value={m}>{m}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Penanggung Jawab (PIC)</label>
              <input
                type="text"
                placeholder="cth: Wakasek Kurikulum"
                value={pic}
                onChange={(e) => setPic(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500">Status</label>
              <select
                value={status}
                onChange={(e) => {
                  const s = e.target.value as ProgramActivity['status'];
                  setStatus(s);
                  if (s === 'Selesai') setProgress(100);
                  if (s === 'Belum Mulai') setProgress(0);
                }}
                className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
              >
                <option value="Belum Mulai">Belum Mulai</option>
                <option value="Berjalan">Berjalan</option>
                <option value="Terlambat">Terlambat</option>
                <option value="Selesai">Selesai</option>
              </select>
            </div>

            <div className="space-y-1 col-span-1 sm:col-span-2">
              <label className="text-xs font-semibold text-slate-500">Progress: {progress}%</label>
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => {
                  const p = Number(e.target.value);
                  setProgress(p);
                  if (p === 100) setStatus('Selesai');
                  else if (p > 0 && status === 'Belum Mulai') setStatus('Berjalan');
                  else if (p === 0) setStatus('Belum Mulai');
                }}
                className="w-full accent-blue-600 cursor-pointer"
              />
            </div>

            <div className="space-y-1 col-span-1 md:col-span-3">
              <label className="text-xs font-semibold text-slate-500">Catatan / Keterangan</label>
              <textarea
                placeholder="Tambahkan catatan pencapaian atau kendala..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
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
              Simpan Kegiatan
            </button>
          </div>
        </form>
      )}

      {/* Activities Grid / Search */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm" id="activity-list-card">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
          <div className="relative w-full sm:max-w-xs">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Cari kegiatan, kode atau PIC..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-md pl-9 pr-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>
          <span className="text-xs text-slate-500 font-medium">Total {filteredActivities.length} aktivitas terdaftar</span>
        </div>

        {/* Detailed cards list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="activity-grid">
          {filteredActivities.map((act) => {
            const isEditing = editingId === act.id;

            let statusIcon = <Clock className="w-4 h-4 text-purple-600" />;
            let statusBg = 'bg-purple-50 text-purple-600 border border-purple-100';
            if (act.status === 'Selesai') {
              statusIcon = <CheckCircle className="w-4 h-4 text-emerald-600" />;
              statusBg = 'bg-emerald-50 text-emerald-600 border border-emerald-100';
            } else if (act.status === 'Berjalan') {
              statusIcon = <Play className="w-4 h-4 text-blue-600 animate-pulse" />;
              statusBg = 'bg-blue-50 text-blue-600 border border-blue-100';
            } else if (act.status === 'Terlambat') {
              statusIcon = <AlertTriangle className="w-4 h-4 text-orange-600" />;
              statusBg = 'bg-orange-50 text-orange-600 border border-orange-100';
            }

            return (
              <div
                key={act.id}
                className="border border-slate-200 hover:border-blue-200 hover:shadow-sm rounded-xl p-5 transition-all bg-white flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded-sm">
                      {act.code}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] flex items-center gap-1 ${statusBg}`}>
                      {statusIcon}
                      {act.status}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-800 line-clamp-1">{act.name}</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">Bulan: {act.month} | Kategori: {act.category}</p>
                  <p className="text-xs text-slate-700 mt-2 font-medium">PIC: <span className="text-slate-900 font-bold">{act.pic}</span></p>
                  {act.notes && (
                    <p className="text-[11px] text-slate-600 bg-slate-50 p-2.5 rounded-md mt-3 italic line-clamp-2 border border-slate-100">
                      &ldquo;{act.notes}&rdquo;
                    </p>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100">
                  {isEditing ? (
                    <div className="space-y-3 bg-slate-50 p-3 rounded-md border border-slate-200" id="activity-inline-edit">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-semibold text-slate-600">Edit Progres & Status</span>
                        <span className="font-bold text-blue-600">{tempProgress}%</span>
                      </div>
                      
                      <div className="flex gap-2">
                        <select
                           value={tempStatus}
                           onChange={(e) => {
                             const val = e.target.value as ProgramActivity['status'];
                             setTempStatus(val);
                             if (val === 'Selesai') setTempProgress(100);
                             if (val === 'Belum Mulai') setTempProgress(0);
                           }}
                           className="flex-1 bg-white border border-slate-200 rounded-md px-2 py-1 text-xs outline-hidden"
                        >
                          <option value="Belum Mulai">Belum Mulai</option>
                          <option value="Berjalan">Berjalan</option>
                          <option value="Terlambat">Terlambat</option>
                          <option value="Selesai">Selesai</option>
                        </select>

                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={tempProgress}
                          onChange={(e) => {
                            const val = Number(e.target.value);
                            setTempProgress(val);
                            if (val === 100) setTempStatus('Selesai');
                            else if (val > 0 && tempStatus === 'Belum Mulai') setTempStatus('Berjalan');
                            else if (val === 0) setTempStatus('Belum Mulai');
                          }}
                          className="w-24 accent-blue-600 cursor-pointer"
                        />
                      </div>

                      <div className="flex justify-end gap-1 text-[11px]">
                        <button
                          onClick={() => setEditingId(null)}
                          className="px-2.5 py-1 text-slate-500 hover:text-slate-700 bg-white border border-slate-200 rounded-md font-semibold cursor-pointer"
                        >
                          Batal
                        </button>
                        <button
                          onClick={() => handleSaveEdit(act.id)}
                          className="px-2.5 py-1 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 cursor-pointer"
                        >
                          Simpan
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between" id="activity-item-footer">
                      <div className="flex-1 max-w-[60%]">
                        <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold mb-1">
                          <span>Progres</span>
                          <span>{act.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${act.progress === 100 ? 'bg-emerald-500' : 'bg-blue-500'}`}
                            style={{ width: `${act.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleStartEditing(act)}
                          className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
                          title="Ubah Progress"
                        >
                          <Sliders className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDeleteActivity(act.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
          {filteredActivities.length === 0 && (
            <div className="col-span-2 text-center py-10 text-slate-400 font-medium">
              Tidak ada program/kegiatan yang ditemukan.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
