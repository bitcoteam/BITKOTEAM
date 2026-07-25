import React, { useState } from 'react';
import { RapbsRevenue, RapbsExpense, SchoolProfile, SchoolWorkplan } from '../types';
import {
  Wallet,
  Coins,
  Plus,
  Trash2,
  Printer,
  TrendingUp,
  TrendingDown,
  ArrowRightLeft,
  Search,
  CheckCircle2,
  AlertCircle,
  FileText,
  PieChart as PieIcon,
  HelpCircle,
  Award,
  Target,
  ArrowUpRight,
  RefreshCw
} from 'lucide-react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';

interface RapbsViewProps {
  revenues: RapbsRevenue[];
  expenses: RapbsExpense[];
  workplans?: SchoolWorkplan[];
  profile: SchoolProfile;
  onAddRevenue: (rev: Omit<RapbsRevenue, 'id'>) => void;
  onDeleteRevenue: (id: string) => void;
  onAddExpense: (exp: Omit<RapbsExpense, 'id'>) => void;
  onDeleteExpense: (id: string) => void;
  onNavigateToRks?: () => void;
}

export default function RapbsView({
  revenues,
  expenses,
  workplans = [],
  profile,
  onAddRevenue,
  onDeleteRevenue,
  onAddExpense,
  onDeleteExpense,
  onNavigateToRks
}: RapbsViewProps) {
  const [activeTab, setActiveTab] = useState<'revenue' | 'expense' | 'rks' | 'charts' | 'print'>('revenue');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  // Form states for Revenue
  const [revName, setRevName] = useState('');
  const [revCategory, setRevCategory] = useState<RapbsRevenue['category']>('Pemerintah');
  const [revAmount, setRevAmount] = useState('');
  const [revNotes, setRevNotes] = useState('');

  // Form states for Expense
  const [expName, setExpName] = useState('');
  const [expCategory, setExpCategory] = useState<RapbsExpense['category']>('Operasional');
  const [expAmount, setExpAmount] = useState('');
  const [expNotes, setExpNotes] = useState('');

  // Calculate stats
  const totalRevenue = revenues.reduce((sum, item) => sum + item.amount, 0);
  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);
  const totalRksBudget = workplans.reduce((sum, wp) => sum + wp.budget, 0);
  const balance = totalRevenue - totalExpense;

  const rksPercentageOfExpense = totalExpense > 0
    ? ((totalRksBudget / totalExpense) * 100).toFixed(1)
    : '0';

  // Sync missing RKS workplans directly to RAPBS Expense items if user clicks button
  const handleSyncRksToExpenses = () => {
    let syncedCount = 0;
    workplans.forEach((wp) => {
      const exists = expenses.some((e) => e.expenseName.toLowerCase().includes(wp.programName.toLowerCase()));
      if (!exists) {
        let mappedCat: RapbsExpense['category'] = 'Operasional';
        if (wp.category === 'Sarpras') mappedCat = 'Sarpras & Buku';
        else if (wp.category === 'Kesiswaan') mappedCat = 'Kesiswaan & Ekskul';
        else if (wp.category === 'SDM' || wp.category === 'Mutu' || wp.category === 'Akademik') mappedCat = 'Operasional';

        onAddExpense({
          expenseName: `[RKS] ${wp.programName}`,
          category: mappedCat,
          amount: wp.budget,
          notes: `Dialokasikan dari Program Rencana Kerja Sekolah (PIC: ${wp.pic})`
        });
        syncedCount++;
      }
    });
    if (syncedCount > 0) {
      alert(`Berhasil menyinkronkan ${syncedCount} program kerja RKS ke dalam Rencana Belanja RAPBS!`);
    } else {
      alert('Seluruh program RKS sudah tercatat dalam Rencana Belanja RAPBS.');
    }
  };

  // Handle forms submit
  const handleAddRevSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName || !revAmount) return;
    onAddRevenue({
      sourceName: revName,
      category: revCategory,
      amount: Number(revAmount),
      notes: revNotes
    });
    // Reset Form
    setRevName('');
    setRevCategory('Pemerintah');
    setRevAmount('');
    setRevNotes('');
    setIsAdding(false);
  };

  const handleAddExpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expName || !expAmount) return;
    onAddExpense({
      expenseName: expName,
      category: expCategory,
      amount: Number(expAmount),
      notes: expNotes
    });
    // Reset Form
    setExpName('');
    setExpCategory('Operasional');
    setExpAmount('');
    setExpNotes('');
    setIsAdding(false);
  };

  // Filter lists based on search query
  const filteredRevenues = revenues.filter((item) =>
    item.sourceName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (item.notes && item.notes.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredExpenses = expenses.filter((item) =>
    item.expenseName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (item.notes && item.notes.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  // Prepare chart data: Revenue by Category
  const revCategories: Record<string, number> = {};
  revenues.forEach((item) => {
    revCategories[item.category] = (revCategories[item.category] || 0) + item.amount;
  });
  const revChartData = Object.keys(revCategories).map((key) => ({
    name: key,
    value: revCategories[key]
  }));

  // Prepare chart data: Expense by Category
  const expCategories: Record<string, number> = {};
  expenses.forEach((item) => {
    expCategories[item.category] = (expCategories[item.category] || 0) + item.amount;
  });
  const expChartData = Object.keys(expCategories).map((key) => ({
    name: key,
    value: expCategories[key]
  }));

  // Colors mapping
  const revColors: Record<string, string> = {
    Pemerintah: '#2563EB',   // blue-600
    Komite: '#10B981',       // emerald-500
    Masyarakat: '#F59E0B',   // amber-500
    Alumni: '#8B5CF6',       // purple-500
    'Usaha Mandiri': '#EC4899', // pink-500
    Lainnya: '#6B7280'       // gray-500
  };

  const expColors: Record<string, string> = {
    Operasional: '#EF4444',     // red-500
    Pemeliharaan: '#F97316',    // orange-500
    'Sarpras & Buku': '#3B82F6', // blue-500
    'Kesiswaan & Ekskul': '#06B6D4', // cyan-500
    Lainnya: '#8B5CF6'          // purple-500
  };

  // Compare categories
  const compareData = [
    { name: 'Total Pendapatan', Jumlah: totalRevenue, fill: '#10B981' },
    { name: 'Total Rencana Belanja', Jumlah: totalExpense, fill: '#EF4444' }
  ];

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6" id="rapbs-container">
      {/* Header Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4" id="rapbs-header">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Coins className="w-5 h-5 text-blue-600" />
            RAPBS Tahunan (Rencana Anggaran Pendapatan & Belanja Sekolah)
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Penyusunan anggaran tahunan, rekapitulasi dana pemerintah/komite, dan pengeluaran operasional sekolah.
          </p>
        </div>

        {activeTab !== 'charts' && activeTab !== 'print' && (
          <button
            onClick={() => setIsAdding(!isAdding)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-md shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            {activeTab === 'revenue' ? 'Tambah Sumber Pendapatan' : 'Tambah Rencana Belanja'}
          </button>
        )}
      </div>

      {/* Financial Health Summary Cards (4 Cards Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 animate-fadeIn" id="rapbs-summary-cards">
        {/* Revenue Card */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Total Pendapatan (RAPBS)</span>
            <p className="text-2xl font-black text-emerald-600 mt-1">Rp {totalRevenue.toLocaleString('id-ID')}</p>
            <span className="text-[10px] text-slate-500 mt-1.5 flex items-center gap-1 font-medium">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-500" /> {revenues.length} sumber dana
            </span>
          </div>
          <div className="p-3.5 bg-emerald-50 rounded-xl text-emerald-600">
            <Wallet className="w-6 h-6" />
          </div>
        </div>

        {/* Expenses Card */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Rencana Belanja RAPBS</span>
            <p className="text-2xl font-black text-rose-600 mt-1">Rp {totalExpense.toLocaleString('id-ID')}</p>
            <span className="text-[10px] text-slate-500 mt-1.5 flex items-center gap-1 font-medium">
              <TrendingDown className="w-3.5 h-3.5 text-rose-500" /> {expenses.length} pos belanja
            </span>
          </div>
          <div className="p-3.5 bg-rose-50 rounded-xl text-rose-600">
            <ArrowRightLeft className="w-6 h-6" />
          </div>
        </div>

        {/* RKS Budget Card */}
        <div className="bg-white p-5 rounded-xl border border-blue-200 bg-linear-to-br from-blue-50/40 to-white shadow-sm flex items-center justify-between relative overflow-hidden">
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] uppercase font-bold text-blue-700 tracking-wider block">Alokasi Rencana Kerja (RKS)</span>
            </div>
            <p className="text-2xl font-black text-blue-800 mt-1">Rp {totalRksBudget.toLocaleString('id-ID')}</p>
            <div className="mt-1 flex items-center gap-2 text-[10px]">
              <span className="text-blue-700 font-bold">{rksPercentageOfExpense}% dari Belanja</span>
              {onNavigateToRks && (
                <button
                  onClick={onNavigateToRks}
                  className="text-blue-600 hover:underline font-bold flex items-center gap-0.5 cursor-pointer"
                >
                  Detail RKS <ArrowUpRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
          <div className="p-3.5 bg-blue-100 rounded-xl text-blue-700">
            <Target className="w-6 h-6" />
          </div>
        </div>

        {/* Balance Card */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">Selisih Surplus / Defisit</span>
            <p className={`text-2xl font-black mt-1 ${balance >= 0 ? 'text-blue-600' : 'text-amber-600'}`}>
              Rp {balance.toLocaleString('id-ID')}
            </p>
            <span className="text-[10px] text-slate-500 mt-1.5 flex items-center gap-1 font-medium">
              {balance >= 0 ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                  <span className="text-blue-600 font-bold">Kondisi Anggaran Surplus</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
                  <span className="text-amber-600 font-bold">Kondisi Defisit Terdeteksi</span>
                </>
              )}
            </span>
          </div>
          <div className={`p-3.5 rounded-xl ${balance >= 0 ? 'bg-blue-50 text-blue-600' : 'bg-amber-50 text-amber-600'}`}>
            {balance >= 0 ? <CheckCircle2 className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
          </div>
        </div>
      </div>

      {/* Tabs Row & Search bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 border border-slate-200 rounded-xl shadow-sm" id="rapbs-tabs-bar">
        <div className="flex flex-wrap gap-1.5" id="rapbs-tabs-selectors">
          <button
            onClick={() => { setActiveTab('revenue'); setIsAdding(false); setSearchQuery(''); }}
            className={`px-4 py-2 rounded-md text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'revenue'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-100'
            }`}
          >
            <Wallet className="w-3.5 h-3.5" /> Sumber Pendapatan
          </button>
          <button
            onClick={() => { setActiveTab('expense'); setIsAdding(false); setSearchQuery(''); }}
            className={`px-4 py-2 rounded-md text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'expense'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-100'
            }`}
          >
            <ArrowRightLeft className="w-3.5 h-3.5" /> Rencana Belanja
          </button>
          <button
            onClick={() => { setActiveTab('rks'); setIsAdding(false); setSearchQuery(''); }}
            className={`px-4 py-2 rounded-md text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'rks'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-100'
            }`}
          >
            <Target className="w-3.5 h-3.5" /> Alokasi RKS ({workplans.length})
          </button>
          <button
            onClick={() => { setActiveTab('charts'); setIsAdding(false); setSearchQuery(''); }}
            className={`px-4 py-2 rounded-md text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'charts'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-100'
            }`}
          >
            <PieIcon className="w-3.5 h-3.5" /> Grafik & Analisis
          </button>
          <button
            onClick={() => { setActiveTab('print'); setIsAdding(false); setSearchQuery(''); }}
            className={`px-4 py-2 rounded-md text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'print'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-100'
            }`}
          >
            <Printer className="w-3.5 h-3.5" /> Cetak Laporan RAPBS
          </button>
        </div>

        {activeTab !== 'charts' && activeTab !== 'print' && (
          <div className="relative w-full sm:max-w-xs">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Cari transaksi anggaran..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-md pl-9 pr-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
            />
          </div>
        )}
      </div>

      {/* RKS Dedicated Integration View inside RAPBS */}
      {activeTab === 'rks' && (
        <div className="space-y-5 animate-fadeIn" id="rapbs-rks-integration-view">
          <div className="bg-slate-900 text-white p-5 rounded-xl border border-slate-800 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-400" />
                <h3 className="text-sm font-bold text-white">Alokasi Anggaran Rencana Kerja Sekolah (RKS) dalam RAPBS</h3>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Total Anggaran RKS sebesar <span className="text-blue-300 font-bold">Rp {totalRksBudget.toLocaleString('id-ID')}</span> diserap oleh {workplans.length} program kerja strategis dan merupakan {rksPercentageOfExpense}% dari seluruh alokasi belanja RAPBS.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleSyncRksToExpenses}
                className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Sinkronkan RKS ke Belanja RAPBS
              </button>
              {onNavigateToRks && (
                <button
                  onClick={onNavigateToRks}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer border border-slate-700"
                >
                  Buka RKS <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Rincian Program Kerja RKS & Anggaran Dialokasikan</h4>
            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                    <th className="py-3 px-3">Nama Program RKS</th>
                    <th className="py-3 px-3">Kategori RKS</th>
                    <th className="py-3 px-3">PIC / Pelaksana</th>
                    <th className="py-3 px-3 text-right">Anggaran (Rp)</th>
                    <th className="py-3 px-3 text-center">Porsi dlm RKS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {workplans.map((wp) => {
                    const pctOfRks = ((wp.budget / (totalRksBudget || 1)) * 100).toFixed(1);
                    return (
                      <tr key={wp.id} className="hover:bg-slate-50/50">
                        <td className="py-3.5 px-3 font-bold text-slate-800 text-sm">{wp.programName}</td>
                        <td className="py-3.5 px-3">
                          <span className="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-blue-50 text-blue-700 border border-blue-200">
                            {wp.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 text-slate-600 font-medium">{wp.pic}</td>
                        <td className="py-3.5 px-3 text-right font-black text-slate-900 font-mono text-sm">
                          Rp {wp.budget.toLocaleString('id-ID')}
                        </td>
                        <td className="py-3.5 px-3 text-center font-semibold text-slate-500">
                          {pctOfRks}%
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="bg-slate-50 font-bold text-slate-900">
                    <td colSpan={3} className="py-3 px-3">TOTAL ALOKASI ANGGARAN Rencana Kerja Sekolah (RKS)</td>
                    <td className="py-3 px-3 text-right font-black text-blue-700 font-mono text-base">
                      Rp {totalRksBudget.toLocaleString('id-ID')}
                    </td>
                    <td className="py-3 px-3 text-center text-blue-700 font-black">100%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Adding Form for Revenue */}
      {activeTab === 'revenue' && isAdding && (
        <form onSubmit={handleAddRevSubmit} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4 animate-slideDown" id="add-revenue-form">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-blue-600" /> Tambah Sumber Pendapatan RAPBS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-600 block">Nama Sumber Pendapatan</label>
              <input
                type="text"
                placeholder="cth: Dana BOS Afirmasi Pemerintah Pusat"
                value={revName}
                onChange={(e) => setRevName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-600 block">Kategori Sumber Dana</label>
              <select
                value={revCategory}
                onChange={(e) => setRevCategory(e.target.value as any)}
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
              >
                <option value="Pemerintah">Pemerintah (Dana BOS/KJP, dll)</option>
                <option value="Komite">Sumbangan Komite & Wali Siswa</option>
                <option value="Masyarakat">Donasi CSR & Masyarakat</option>
                <option value="Alumni">Sumbangan Ikatan Alumni</option>
                <option value="Usaha Mandiri">Unit Usaha Mandiri Sekolah</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-600 block">Jumlah Anggaran (Rupiah)</label>
              <input
                type="number"
                placeholder="cth: 50000000"
                value={revAmount}
                onChange={(e) => setRevAmount(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>
            <div className="space-y-1 md:col-span-3">
              <label className="font-bold text-slate-600 block">Catatan / Deskripsi Tambahan</label>
              <input
                type="text"
                placeholder="cth: Digunakan untuk bantuan fasilitas komputer kelas utama"
                value={revNotes}
                onChange={(e) => setRevNotes(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 text-xs">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 border border-slate-200 text-slate-500 font-semibold rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition-colors cursor-pointer"
            >
              Simpan Sumber Pendapatan
            </button>
          </div>
        </form>
      )}

      {/* Adding Form for Expense */}
      {activeTab === 'expense' && isAdding && (
        <form onSubmit={handleAddExpSubmit} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4 animate-slideDown" id="add-expense-form">
          <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-blue-600" /> Tambah Rencana Belanja RAPBS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-600 block">Nama Pos Belanja</label>
              <input
                type="text"
                placeholder="cth: Pembayaran Tagihan Internet & Pemeliharaan Web"
                value={expName}
                onChange={(e) => setExpName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-600 block">Kategori Belanja</label>
              <select
                value={expCategory}
                onChange={(e) => setExpCategory(e.target.value as any)}
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
              >
                <option value="Operasional">Biaya Operasional (Gaji, Listrik, Internet)</option>
                <option value="Pemeliharaan">Pemeliharaan Gedung & Sarana</option>
                <option value="Sarpras & Buku">Pengadaan Buku & Alat Peraga</option>
                <option value="Kesiswaan & Ekskul">Kegiatan Ekstrakurikuler Siswa</option>
                <option value="Lainnya">Lainnya</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="font-bold text-slate-600 block">Estimasi Biaya (Rupiah)</label>
              <input
                type="number"
                placeholder="cth: 15000000"
                value={expAmount}
                onChange={(e) => setExpAmount(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                required
              />
            </div>
            <div className="space-y-1 md:col-span-3">
              <label className="font-bold text-slate-600 block">Catatan / Penanggung Jawab</label>
              <input
                type="text"
                placeholder="cth: Penanggung jawab Wakasek Sarpras"
                value={expNotes}
                onChange={(e) => setExpNotes(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 text-xs">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 border border-slate-200 text-slate-500 font-semibold rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition-colors cursor-pointer"
            >
              Simpan Rencana Belanja
            </button>
          </div>
        </form>
      )}

      {/* Main Tab Views */}
      {activeTab === 'revenue' && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4" id="revenue-list-card">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-800">Daftar Estimasi Pendapatan Sekolah</h3>
            <span className="text-xs text-slate-500 font-medium">Menampilkan {filteredRevenues.length} baris data</span>
          </div>

          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-3">Nama Sumber Pendapatan</th>
                  <th className="py-3 px-3">Kategori</th>
                  <th className="py-3 px-3 text-right">Jumlah (Rp)</th>
                  <th className="py-3 px-3">Keterangan / Rincian</th>
                  <th className="py-3 px-3 text-center w-20">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRevenues.length > 0 ? (
                  filteredRevenues.map((rev) => (
                    <tr key={rev.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3.5 px-3 font-bold text-slate-800 text-sm">
                        {rev.sourceName}
                      </td>
                      <td className="py-3.5 px-3">
                        <span
                          className="px-2 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider border"
                          style={{
                            backgroundColor: `${revColors[rev.category] || '#6B7280'}15`,
                            color: revColors[rev.category] || '#6B7280',
                            borderColor: `${revColors[rev.category] || '#6B7280'}35`
                          }}
                        >
                          {rev.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-right font-bold text-slate-800 font-mono text-sm">
                        Rp {rev.amount.toLocaleString('id-ID')}
                      </td>
                      <td className="py-3.5 px-3 text-slate-500 font-medium">
                        {rev.notes || '-'}
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <button
                          onClick={() => onDeleteRevenue(rev.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400 font-medium italic">
                      Tidak ada data sumber pendapatan yang sesuai dengan pencarian.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'expense' && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4" id="expense-list-card">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-800">Daftar Rencana Belanja & Alokasi Pembiayaan</h3>
            <span className="text-xs text-slate-500 font-medium">Menampilkan {filteredExpenses.length} baris data</span>
          </div>

          <div className="overflow-x-auto text-xs">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-3">Nama Rencana Belanja</th>
                  <th className="py-3 px-3">Kategori Belanja</th>
                  <th className="py-3 px-3 text-right">Rencana Anggaran (Rp)</th>
                  <th className="py-3 px-3">Keterangan / PJ</th>
                  <th className="py-3 px-3 text-center w-20">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredExpenses.length > 0 ? (
                  filteredExpenses.map((exp) => (
                    <tr key={exp.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3.5 px-3 font-bold text-slate-800 text-sm">
                        {exp.expenseName}
                      </td>
                      <td className="py-3.5 px-3">
                        <span
                          className="px-2 py-0.5 rounded-full font-bold text-[9px] uppercase tracking-wider border"
                          style={{
                            backgroundColor: `${expColors[exp.category] || '#6B7280'}15`,
                            color: expColors[exp.category] || '#6B7280',
                            borderColor: `${expColors[exp.category] || '#6B7280'}35`
                          }}
                        >
                          {exp.category}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-right font-bold text-slate-800 font-mono text-sm">
                        Rp {exp.amount.toLocaleString('id-ID')}
                      </td>
                      <td className="py-3.5 px-3 text-slate-500 font-medium">
                        {exp.notes || '-'}
                      </td>
                      <td className="py-3.5 px-3 text-center">
                        <button
                          onClick={() => onDeleteExpense(exp.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                          title="Hapus"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400 font-medium italic">
                      Tidak ada data rencana belanja yang sesuai dengan pencarian.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'charts' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" id="rapbs-charts-row">
          {/* Revenue Breakdown */}
          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-1.5">
              <Wallet className="w-4 h-4 text-emerald-500" /> Komposisi Pendapatan berdasarkan Kategori
            </h3>
            <p className="text-[11px] text-slate-400 mb-4">Grafik lingkaran menunjukkan persentase sumbangsih dana sekolah</p>
            <div className="h-64 flex flex-col justify-between">
              {revChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={revChartData}
                      cx="50%"
                      cy="45%"
                      innerRadius={60}
                      outerRadius={85}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {revChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={revColors[entry.name] || '#6B7280'} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => `Rp ${Number(value).toLocaleString('id-ID')}`}
                    />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      iconType="circle"
                      formatter={(value) => <span className="text-[10px] font-bold text-slate-600">{value}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400 text-xs italic">
                  Data Pendapatan Kosong
                </div>
              )}
            </div>
          </div>

          {/* Expense Breakdown */}
          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-1.5">
              <ArrowRightLeft className="w-4 h-4 text-rose-500" /> Komposisi Pengeluaran/Belanja Sekolah
            </h3>
            <p className="text-[11px] text-slate-400 mb-4">Pembagian pos-pos alokasi dana operasional & pengembangan</p>
            <div className="h-64 flex flex-col justify-between">
              {expChartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={expChartData}
                      cx="50%"
                      cy="45%"
                      innerRadius={60}
                      outerRadius={85}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {expChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={expColors[entry.name] || '#6B7280'} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => `Rp ${Number(value).toLocaleString('id-ID')}`}
                    />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      iconType="circle"
                      formatter={(value) => <span className="text-[10px] font-bold text-slate-600">{value}</span>}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400 text-xs italic">
                  Data Belanja Kosong
                </div>
              )}
            </div>
          </div>

          {/* Balance Comparison Bar chart */}
          <div className="bg-white border border-slate-200 p-5 rounded-xl shadow-sm lg:col-span-2">
            <h3 className="text-sm font-bold text-slate-800 mb-2 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-blue-500" /> Perbandingan Total Rencana Pendapatan VS Total Belanja
            </h3>
            <p className="text-[11px] text-slate-400 mb-4">Grafik perbandingan untuk memantau keseimbangan fiskal sekolah</p>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={compareData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                  <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 11, fontWeight: '600' }} />
                  <YAxis
                    tickFormatter={(tick) => `Rp ${(tick / 1000000).toFixed(0)}Jt`}
                    tick={{ fill: '#64748B', fontSize: 10, fontWeight: '500' }}
                  />
                  <Tooltip
                    formatter={(value) => `Rp ${Number(value).toLocaleString('id-ID')}`}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #CBD5E1' }}
                  />
                  <Bar dataKey="Jumlah" radius={[6, 6, 0, 0]} maxBarSize={150}>
                    {compareData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Printable Annual Report View */}
      {activeTab === 'print' && (
        <div className="space-y-6" id="rapbs-printable-area">
          <div className="flex justify-between items-center bg-white p-4 border border-slate-200 rounded-xl shadow-sm no-print">
            <div className="flex items-center gap-2">
              <Printer className="w-5 h-5 text-blue-600" />
              <div>
                <h4 className="text-sm font-bold text-slate-800">Dokumen Laporan Anggaran Siap Cetak</h4>
                <p className="text-[11px] text-slate-400">Klik cetak untuk mencetak format RAPBS ke kertas/PDF resmi sekolah.</p>
              </div>
            </div>
            <button
              onClick={triggerPrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-md shadow-sm cursor-pointer transition-colors"
            >
              <Printer className="w-4 h-4" /> Cetak Anggaran RAPBS
            </button>
          </div>

          {/* Paper Sheet Area */}
          <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-8 max-w-4xl mx-auto space-y-6 text-slate-800 print:p-0 print:border-none print:shadow-none" id="rapbs-printed-sheet">
            {/* Kop Surat */}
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

            {/* Document title */}
            <div className="text-center space-y-1">
              <h4 className="text-sm font-black uppercase underline decoration-solid">RENCANA ANGGARAN PENDAPATAN DAN BELANJA SEKOLAH (RAPBS)</h4>
              <p className="text-xs text-slate-600 font-bold">TAHUN AJARAN 2026/2027 — SEMESTER GENAP</p>
            </div>

            {/* 1. Summary details */}
            <div className="space-y-2">
              <h5 className="text-xs font-bold uppercase border-l-4 border-blue-600 pl-2">I. Rangkuman Fiskal Tahunan</h5>
              <table className="w-full text-left border border-slate-200 text-xs">
                <tbody>
                  <tr className="border-b border-slate-200 bg-slate-50/50">
                    <td className="p-2 w-52 font-semibold text-slate-500 uppercase text-[10px]">Total Estimasi Pendapatan</td>
                    <td className="p-2 font-black text-emerald-600">Rp {totalRevenue.toLocaleString('id-ID')}</td>
                  </tr>
                  <tr className="border-b border-slate-200">
                    <td className="p-2 font-semibold text-slate-500 uppercase text-[10px]">Total Rencana Belanja</td>
                    <td className="p-2 font-black text-rose-600">Rp {totalExpense.toLocaleString('id-ID')}</td>
                  </tr>
                  <tr className="border-b border-slate-200 bg-slate-50/50">
                    <td className="p-2 font-semibold text-slate-500 uppercase text-[10px]">Saldo Selisih (Neraca)</td>
                    <td className={`p-2 font-black ${balance >= 0 ? 'text-blue-600' : 'text-amber-600'}`}>
                      Rp {balance.toLocaleString('id-ID')} ({balance >= 0 ? 'SURPLUS' : 'DEFISIT'})
                    </td>
                  </tr>
                  <tr>
                    <td className="p-2 font-semibold text-slate-500 uppercase text-[10px]">Kepala Sekolah Penanggungjawab</td>
                    <td className="p-2 font-bold text-slate-800">{profile.headmaster} (NIP. {profile.nipHeadmaster})</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 2. Revenues details */}
            <div className="space-y-2">
              <h5 className="text-xs font-bold uppercase border-l-4 border-blue-600 pl-2">II. Rincian Sumber Pendapatan (Revenues)</h5>
              <table className="w-full text-left border border-slate-200 text-xs">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 font-bold text-slate-600 text-[10px] uppercase">
                    <th className="p-2">Nama Sumber Pendapatan</th>
                    <th className="p-2">Kategori</th>
                    <th className="p-2 text-right">Jumlah Dana (Rp)</th>
                    <th className="p-2">Rincian / Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {revenues.map((rev) => (
                    <tr key={rev.id} className="text-slate-700">
                      <td className="p-2 font-bold text-slate-800">{rev.sourceName}</td>
                      <td className="p-2">{rev.category}</td>
                      <td className="p-2 text-right font-bold font-mono">Rp {rev.amount.toLocaleString('id-ID')}</td>
                      <td className="p-2 text-slate-500 italic font-medium">{rev.notes || '-'}</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 font-bold">
                    <td colSpan={2} className="p-2 text-right uppercase text-[10px]">Total Pendapatan</td>
                    <td className="p-2 text-right font-black font-mono">Rp {totalRevenue.toLocaleString('id-ID')}</td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* 3. Expenses details */}
            <div className="space-y-2">
              <h5 className="text-xs font-bold uppercase border-l-4 border-blue-600 pl-2">III. Rincian Rencana Belanja (Expenditures)</h5>
              <table className="w-full text-left border border-slate-200 text-xs">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 font-bold text-slate-600 text-[10px] uppercase">
                    <th className="p-2">Nama Pos Belanja</th>
                    <th className="p-2">Kategori</th>
                    <th className="p-2 text-right">Estimasi Biaya (Rp)</th>
                    <th className="p-2">Rincian / Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {expenses.map((exp) => (
                    <tr key={exp.id} className="text-slate-700">
                      <td className="p-2 font-bold text-slate-800">{exp.expenseName}</td>
                      <td className="p-2">{exp.category}</td>
                      <td className="p-2 text-right font-bold font-mono">Rp {exp.amount.toLocaleString('id-ID')}</td>
                      <td className="p-2 text-slate-500 italic font-medium">{exp.notes || '-'}</td>
                    </tr>
                  ))}
                  <tr className="bg-slate-50 font-bold">
                    <td colSpan={2} className="p-2 text-right uppercase text-[10px]">Total Belanja</td>
                    <td className="p-2 text-right font-black font-mono">Rp {totalExpense.toLocaleString('id-ID')}</td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Signatures */}
            <div className="pt-10 flex justify-between text-xs" id="printed-signatures">
              <div className="text-center space-y-12 w-56">
                <div>
                  <p className="font-bold">Menyetujui,</p>
                  <p className="font-semibold text-slate-600">Ketua Komite Sekolah</p>
                </div>
                <div>
                  <p className="font-bold underline text-slate-800">{profile.committeeChair || 'Ir. H. Syarifudin, M.T.'}</p>
                  <p className="text-slate-400">Komite {profile.name}</p>
                </div>
              </div>

              <div className="text-center space-y-12 w-56">
                <div>
                  <p className="font-medium text-slate-500">Sampit, {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  <p className="font-bold">Kepala Sekolah {profile.name},</p>
                </div>
                <div>
                  <p className="font-bold underline text-slate-800">{profile.headmaster}</p>
                  <p className="text-slate-500 font-medium">NIP. {profile.nipHeadmaster}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
