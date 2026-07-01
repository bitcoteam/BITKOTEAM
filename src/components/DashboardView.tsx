import { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import {
  Target,
  ClipboardList,
  Users,
  Laptop,
  Smile,
  TrendingUp,
  Search,
  CheckCircle,
  Play,
  AlertTriangle,
  Clock,
  Award,
  ChevronRight
} from 'lucide-react';
import {
  SchoolWorkplan,
  ProgramActivity,
  TeacherPerformance,
  SupervisionLog,
  StakeholderFeedback
} from '../types';

interface DashboardViewProps {
  workplans: SchoolWorkplan[];
  activities: ProgramActivity[];
  teachers: TeacherPerformance[];
  supervisionLogs: SupervisionLog[];
  feedbacks: StakeholderFeedback[];
  onNavigate: (menuKey: string) => void;
}

export default function DashboardView({
  workplans,
  activities,
  teachers,
  supervisionLogs,
  feedbacks,
  onNavigate
}: DashboardViewProps) {
  // Chart Data 1: Capaian Program Kerja Sekolah (Sep - Jun)
  const lineChartData = [
    { name: 'Sep', Rencana: 15, Realisasi: 14 },
    { name: 'Okt', Rencana: 28, Realisasi: 25 },
    { name: 'Nov', Rencana: 42, Realisasi: 38 },
    { name: 'Des', Rencana: 55, Realisasi: 50 },
    { name: 'Jan', Rencana: 68, Realisasi: 65 },
    { name: 'Feb', Rencana: 75, Realisasi: 72 },
    { name: 'Mar', Rencana: 82, Realisasi: 79 },
    { name: 'Apr', Rencana: 88, Realisasi: 84 },
    { name: 'Mei', Rencana: 94, Realisasi: 89 },
    { name: 'Jun', Rencana: 100, Realisasi: 87.4 },
  ];

  // Chart Data 2: Status Program Donut Chart
  // Image counts: Selesai (21), Berjalan (21), Terlambat (4), Belum Mulai (2) = 48 Total
  const donutData = [
    { name: 'Selesai', value: 21, color: '#10B981' }, // emerald-500
    { name: 'Berjalan', value: 21, color: '#3B82F6' }, // blue-500
    { name: 'Terlambat', value: 4, color: '#F97316' }, // orange-500
    { name: 'Belum Mulai', value: 2, color: '#A855F7' }, // purple-500
  ];

  // Chart Data 3: Evaluasi Kinerja Guru (5 Aspects)
  // Perencanaan, Pelaksanaan, Penilaian, Pengembangan, Kedisiplinan
  const teacherPerformanceData = [
    { name: 'Perencanaan', nilai: 91 },
    { name: 'Pelaksanaan', nilai: 90 },
    { name: 'Penilaian', nilai: 88 },
    { name: 'Pengembangan', nilai: 91 },
    { name: 'Kedisiplinan', nilai: 94 },
  ];

  // Helper stats matching the screenshot exactly
  const totalPrograms = 48;
  const completedCount = 21;
  const inProgressCount = 21;
  const delayedCount = 4;
  const notStartedCount = 2;

  return (
    <div className="space-y-6" id="dashboard-view-container">
      {/* 5 KPI Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6" id="kpi-grid">
        {/* Card 1: Capaian Program */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden" id="kpi-capaian">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50/40 rounded-full translate-x-4 -translate-y-4"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500">Capaian Program</span>
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <Target className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-slate-800 tracking-tight">87,4%</h3>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Sangat Baik
              </span>
            </div>
            <p className="text-xs text-emerald-600 font-medium mt-2 flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> ↑ +3,2% dari semester lalu
            </p>
          </div>
        </div>

        {/* Card 2: Kegiatan Terlaksana */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden" id="kpi-kegiatan">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50/40 rounded-full translate-x-4 -translate-y-4"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500">Kegiatan Terlaksana</span>
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <ClipboardList className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <h3 className="text-3xl font-bold text-slate-800 tracking-tight">42<span className="text-lg text-slate-400 font-normal">/48</span></h3>
              <span className="text-xs font-semibold text-slate-500 ml-1 bg-slate-100 px-1.5 py-0.5 rounded-md">87,5%</span>
            </div>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Sangat Baik
              </span>
            </div>
            <p className="text-xs text-emerald-600 font-medium mt-2 flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> ↑ +5 kegiatan dari semester lalu
            </p>
          </div>
        </div>

        {/* Card 3: Kinerja Guru */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden" id="kpi-kinerja">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50/30 rounded-full translate-x-4 -translate-y-4"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500">Kinerja Guru</span>
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-slate-800 tracking-tight">93,2%</h3>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Sangat Baik
              </span>
            </div>
            <p className="text-xs text-emerald-600 font-medium mt-2 flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> ↑ +1,8% dari semester lalu
            </p>
          </div>
        </div>

        {/* Card 4: Mutu Pembelajaran */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden" id="kpi-mutu">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-50/30 rounded-full translate-x-4 -translate-y-4"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500">Mutu Pembelajaran</span>
            <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl">
              <Laptop className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-slate-800 tracking-tight">88,6%</h3>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Sangat Baik
              </span>
            </div>
            <p className="text-xs text-emerald-600 font-medium mt-2 flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> ↑ +2,5% dari semester lalu
            </p>
          </div>
        </div>

        {/* Card 5: Kepuasan Stakeholder */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden" id="kpi-kepuasan">
          <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50/30 rounded-full translate-x-4 -translate-y-4"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-medium text-slate-500">Kepuasan Stakeholder</span>
            <div className="p-2.5 bg-orange-50 text-orange-600 rounded-xl">
              <Smile className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-slate-800 tracking-tight">90,1%</h3>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-100">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Sangat Puas
              </span>
            </div>
            <p className="text-xs text-emerald-600 font-medium mt-2 flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" /> ↑ +1,4% dari semester lalu
            </p>
          </div>
        </div>
      </div>

      {/* Row 1 Charts Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard-charts-row1">
        {/* Left: Capaian Program Kerja Sekolah (Line Chart) */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between lg:col-span-1" id="chart-capaian-container">
          <div>
            <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Capaian Program Kerja Sekolah
            </h4>
            <p className="text-xs text-slate-400 mt-1">Realisasi bulanan akumulatif (Rencana vs Realisasi)</p>
          </div>
          <div className="h-64 mt-4" id="line-chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={11} tickLine={false} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                <Tooltip formatter={(value) => [`${value}%`]} />
                <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="Rencana" stroke="#94A3B8" strokeWidth={2} strokeDasharray="5 5" activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Realisasi" stroke="#2563EB" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Center: Status Program Donut Chart */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between" id="chart-status-container">
          <div>
            <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <ClipboardList className="w-5 h-5 text-blue-600" />
              Status Program ({totalPrograms} Total)
            </h4>
            <p className="text-xs text-slate-400 mt-1">Pembagian progres aktivitas sekolah saat ini</p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-4" id="donut-layout">
            <div className="relative w-40 h-40 flex items-center justify-center" id="donut-wrapper">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {donutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute flex flex-col items-center">
                <span className="text-2xl font-black text-slate-800">{totalPrograms}</span>
                <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Program</span>
              </div>
            </div>
            
            <div className="flex-1 space-y-2 text-xs w-full" id="donut-legend">
              {donutData.map((d, index) => {
                const percent = ((d.value / totalPrograms) * 100).toFixed(1);
                return (
                  <div key={index} className="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }}></span>
                      <span className="font-medium text-slate-600">{d.name}</span>
                    </div>
                    <span className="font-bold text-slate-800">
                      {d.value} <span className="text-slate-400 font-normal">({percent}%)</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Program Prioritas (Progress Bars) */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between" id="program-prioritas-container">
          <div>
            <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              Program Prioritas
            </h4>
            <p className="text-xs text-slate-400 mt-1">Tingkat capaian 5 pilar program utama sekolah</p>
          </div>
          <div className="space-y-4 mt-5" id="prioritas-list">
            {[
              { label: 'Peningkatan Mutu Pembelajaran', val: 92, color: 'bg-emerald-500' },
              { label: 'Penguatan Karakter Peserta Didik', val: 85, color: 'bg-emerald-500' },
              { label: 'Pengembangan Kompetensi Guru', val: 78, color: 'bg-blue-500' },
              { label: 'Penjaminan Mutu Sekolah', val: 70, color: 'bg-blue-500' },
              { label: 'Manajemen Sarana & Prasarana', val: 88, color: 'bg-emerald-500' },
            ].map((p, i) => (
              <div key={i} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 truncate max-w-[200px]">{p.label}</span>
                  <span className="font-bold text-slate-800">{p.val}%</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className={`h-full ${p.color} rounded-full`} style={{ width: `${p.val}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard-row2">
        {/* Left: Monitoring Kegiatan Bulan Ini (Table) */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between lg:col-span-1" id="monitoring-bulan-ini">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-indigo-500" />
                Monitoring Kegiatan Bulan Ini
              </h4>
              <p className="text-xs text-slate-400 mt-1">Status dan progres target kegiatan bulan berjalan</p>
            </div>
            <button
              onClick={() => onNavigate('program')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-0.5"
            >
              Semua <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="overflow-x-auto mt-4" id="table-wrapper">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-semibold bg-slate-50/50">
                  <th className="py-2.5 px-2 text-center w-8">NO</th>
                  <th className="py-2.5 px-2">KEGIATAN</th>
                  <th className="py-2.5 px-2">STATUS</th>
                  <th className="py-2.5 px-2 w-20">PROGRESS</th>
                </tr>
              </thead>
              <tbody>
                {activities.slice(0, 5).map((act, index) => {
                  let statusBg = 'bg-slate-100 text-slate-600';
                  if (act.status === 'Selesai') statusBg = 'bg-emerald-50 text-emerald-600 border border-emerald-100';
                  else if (act.status === 'Berjalan') statusBg = 'bg-blue-50 text-blue-600 border border-blue-100';
                  else if (act.status === 'Terlambat') statusBg = 'bg-orange-50 text-orange-600 border border-orange-100';

                  let progColor = 'bg-slate-400';
                  if (act.progress >= 80) progColor = 'bg-emerald-500';
                  else if (act.progress >= 40) progColor = 'bg-blue-500';
                  else if (act.progress > 0) progColor = 'bg-orange-500';

                  return (
                    <tr key={act.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                      <td className="py-3 px-2 text-center text-slate-400 font-medium">{index + 1}</td>
                      <td className="py-3 px-2 font-semibold text-slate-700">{act.name}</td>
                      <td className="py-3 px-2">
                        <span className={`px-2 py-0.5 rounded-full font-semibold text-[10px] inline-block ${statusBg}`}>
                          {act.status}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-1.5">
                          <div className="w-12 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div className={`h-full ${progColor} rounded-full`} style={{ width: `${act.progress}%` }}></div>
                          </div>
                          <span className="font-bold text-slate-600 text-[10px]">{act.progress}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Center: Evaluasi Kinerja Guru (Bar Chart) */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between" id="chart-kinerja-guru">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <Users className="w-5 h-5 text-teal-600" />
                Evaluasi Kinerja Guru
              </h4>
              <p className="text-xs text-slate-400 mt-1">Grafik nilai rata-rata berdasarkan 5 instrumen penilaian</p>
            </div>
            <button
              onClick={() => onNavigate('evaluasi-guru')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-0.5"
            >
              Detail <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="h-56 mt-4" id="bar-chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={teacherPerformanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} />
                <YAxis stroke="#94A3B8" fontSize={10} tickLine={false} domain={[70, 100]} tickFormatter={(v) => `${v}%`} />
                <Tooltip formatter={(value) => [`${value}%`]} />
                <Bar dataKey="nilai" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={28}>
                  {teacherPerformanceData.map((entry, index) => {
                    // Assign colors to bars
                    const colors = ['#3B82F6', '#2563EB', '#60A5FA', '#1D4ED8', '#1E40AF'];
                    return <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Hasil Supervisi Akademik Card */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between" id="hasil-supervisi-akademik">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
                Hasil Supervisi Akademik
              </h4>
              <p className="text-xs text-slate-400 mt-1">Rangkuman hasil kunjungan kelas terakhir</p>
            </div>
            <button
              onClick={() => onNavigate('supervisi')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-0.5"
            >
              Log Kunjungan <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="mt-4 space-y-4" id="supervisi-summary-card">
            {/* Overall Badge */}
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 flex flex-col items-center justify-center text-center">
              <span className="text-[10px] text-emerald-600 uppercase font-black tracking-wider">Nilai Keseluruhan</span>
              <span className="text-xl font-bold text-emerald-700 mt-0.5">A – Sangat Baik</span>
            </div>

            {/* Sub aspects list */}
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-600 font-medium">Perencanaan Pembelajaran</span>
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-[11px]">A</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-slate-100">
                <span className="text-slate-600 font-medium">Pelaksanaan Pembelajaran</span>
                <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 font-bold flex items-center justify-center text-[11px]">A</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-slate-600 font-medium">Penilaian Hasil Belajar</span>
                <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-[11px]">B+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
