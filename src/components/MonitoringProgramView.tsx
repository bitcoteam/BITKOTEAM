import { useState } from 'react';
import { ProgramActivity } from '../types';
import { Columns, ArrowRight, CheckCircle2, Clock, AlertTriangle, ArrowLeftRight } from 'lucide-react';

interface MonitoringProgramViewProps {
  activities: ProgramActivity[];
  onUpdateActivity: (id: string, updates: Partial<ProgramActivity>) => void;
}

export default function MonitoringProgramView({
  activities,
  onUpdateActivity,
}: MonitoringProgramViewProps) {
  const columns: { label: string; status: ProgramActivity['status']; color: string; border: string; bg: string }[] = [
    { label: 'Belum Mulai', status: 'Belum Mulai', color: 'text-purple-600', border: 'border-purple-100', bg: 'bg-purple-50/50' },
    { label: 'Berjalan', status: 'Berjalan', color: 'text-blue-600', border: 'border-blue-100', bg: 'bg-blue-50/40' },
    { label: 'Terlambat', status: 'Terlambat', color: 'text-orange-600', border: 'border-orange-100', bg: 'bg-orange-50/40' },
    { label: 'Selesai', status: 'Selesai', color: 'text-emerald-600', border: 'border-emerald-100', bg: 'bg-emerald-50/30' },
  ];

  const handleCycleStatus = (act: ProgramActivity) => {
    const statusOrder: ProgramActivity['status'][] = ['Belum Mulai', 'Berjalan', 'Terlambat', 'Selesai'];
    const currentIndex = statusOrder.indexOf(act.status);
    const nextIndex = (currentIndex + 1) % statusOrder.length;
    const nextStatus = statusOrder[nextIndex];
    
    let nextProgress = act.progress;
    if (nextStatus === 'Selesai') nextProgress = 100;
    if (nextStatus === 'Belum Mulai') nextProgress = 0;
    if (nextStatus === 'Berjalan' && act.progress === 100) nextProgress = 50;

    onUpdateActivity(act.id, {
      status: nextStatus,
      progress: nextProgress,
    });
  };

  return (
    <div className="space-y-6" id="monitoring-program-container">
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
          <Columns className="w-5 h-5 text-blue-600" />
          Kanban Board Monitoring Program
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Pantau penyebaran program secara visual. Klik tombol perpindahan status pada kartu untuk memindahkan kolom.
        </p>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start" id="kanban-grid">
        {columns.map((col) => {
          const colActivities = activities.filter((act) => act.status === col.status);

          return (
            <div
              key={col.status}
              className={`rounded-2xl border ${col.border} ${col.bg} p-4 flex flex-col min-h-[500px]`}
            >
              {/* Column Header */}
              <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-2">
                <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full`} style={{ backgroundColor: col.status === 'Selesai' ? '#10B981' : col.status === 'Berjalan' ? '#3B82F6' : col.status === 'Terlambat' ? '#F97316' : '#A855F7' }}></span>
                  {col.label}
                </h3>
                <span className="text-[10px] bg-white border border-slate-200 text-slate-500 font-bold px-1.5 py-0.5 rounded-full shadow-xs">
                  {colActivities.length}
                </span>
              </div>

              {/* Column Cards */}
              <div className="space-y-3 flex-1 overflow-y-auto" id={`kanban-column-${col.status}`}>
                {colActivities.map((act) => (
                  <div
                    key={act.id}
                    className="bg-white border border-slate-100 rounded-xl p-3.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 mb-1">
                        <span>{act.code}</span>
                        <span>{act.month}</span>
                      </div>
                      <h4 className="text-xs font-black text-slate-800 line-clamp-2">{act.name}</h4>
                      <p className="text-[10px] text-slate-400 mt-1">Kategori: {act.category}</p>
                      <p className="text-[10px] text-slate-500 mt-1">PIC: {act.pic}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
                      {/* Mini progress bar */}
                      <div className="flex-1 max-w-[60%]">
                        <div className="flex justify-between text-[8px] font-bold text-slate-400 mb-0.5">
                          <span>Progres</span>
                          <span>{act.progress}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${act.status === 'Selesai' ? 'bg-emerald-500' : 'bg-blue-500'}`}
                            style={{ width: `${act.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      {/* Transition button */}
                      <button
                        onClick={() => handleCycleStatus(act)}
                        className="p-1 px-2 bg-slate-50 hover:bg-blue-50 border border-slate-100 hover:border-blue-200 text-[10px] font-bold text-slate-500 hover:text-blue-600 rounded-lg flex items-center gap-1 transition-colors cursor-pointer"
                        title="Pindahkan ke Status Berikutnya"
                      >
                        <ArrowLeftRight className="w-3 h-3" />
                        Pindah
                      </button>
                    </div>
                  </div>
                ))}
                
                {colActivities.length === 0 && (
                  <div className="flex-1 border-2 border-dashed border-slate-200/50 rounded-xl flex items-center justify-center p-6 text-slate-400/60 text-xs font-medium text-center">
                    Kolom kosong
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
