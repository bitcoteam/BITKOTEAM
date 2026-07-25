import React, { useState } from 'react';
import { ProgramActivity, DriveDocument } from '../types';
import {
  Columns,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowLeftRight,
  ExternalLink,
  Folder,
  FileText,
  Plus,
  Trash2,
  Edit3,
  Search,
  Filter,
  X,
  Copy,
  Check,
  FileCode,
  FileSpreadsheet,
  Image,
  FolderOpen,
  Link2,
  Sparkles,
  AlertCircle
} from 'lucide-react';

interface MonitoringProgramViewProps {
  activities: ProgramActivity[];
  onUpdateActivity: (id: string, updates: Partial<ProgramActivity>) => void;
  onAddActivity?: (act: Omit<ProgramActivity, 'id'>) => void;
}

export default function MonitoringProgramView({
  activities,
  onUpdateActivity,
  onAddActivity
}: MonitoringProgramViewProps) {
  const [selectedActivity, setSelectedActivity] = useState<ProgramActivity | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('Semua');
  const [docFilter, setDocFilter] = useState<'Semua' | 'Lengkap' | 'Belum Ada'>('Semua');

  // Form states inside modal for new drive doc
  const [showAddDocForm, setShowAddDocForm] = useState(false);
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocUrl, setNewDocUrl] = useState('');
  const [newDocCategory, setNewDocCategory] = useState<DriveDocument['category']>('SK & Surat Tugas');
  const [newDocType, setNewDocType] = useState<DriveDocument['fileType']>('PDF');
  const [newDocStatus, setNewDocStatus] = useState<DriveDocument['status']>('Tersimpan');
  const [newDocSize, setNewDocSize] = useState('1.5 MB');

  // State for editing main drive folder
  const [isEditingFolderUrl, setIsEditingFolderUrl] = useState(false);
  const [tempFolderUrl, setTempFolderUrl] = useState('');

  // Copied feedback
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // New activity form modal
  const [showAddProgramModal, setShowAddProgramModal] = useState(false);
  const [newProgName, setNewProgName] = useState('');
  const [newProgCode, setNewProgCode] = useState('');
  const [newProgCategory, setNewProgCategory] = useState('Akademik');
  const [newProgPic, setNewProgPic] = useState('');
  const [newProgMonth, setNewProgMonth] = useState('Januari');
  const [newProgFolderUrl, setNewProgFolderUrl] = useState('');

  const columns: { label: string; status: ProgramActivity['status']; color: string; border: string; bg: string }[] = [
    { label: 'Belum Mulai', status: 'Belum Mulai', color: 'text-purple-600', border: 'border-purple-200', bg: 'bg-purple-50/40' },
    { label: 'Berjalan', status: 'Berjalan', color: 'text-blue-600', border: 'border-blue-200', bg: 'bg-blue-50/40' },
    { label: 'Terlambat', status: 'Terlambat', color: 'text-orange-600', border: 'border-orange-200', bg: 'bg-orange-50/40' },
    { label: 'Selesai', status: 'Selesai', color: 'text-emerald-600', border: 'border-emerald-200', bg: 'bg-emerald-50/30' },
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

  // Helper to get file icon
  const getFileIcon = (fileType: DriveDocument['fileType']) => {
    switch (fileType) {
      case 'PDF':
        return <FileText className="w-4 h-4 text-rose-500" />;
      case 'DOCX':
        return <FileCode className="w-4 h-4 text-blue-500" />;
      case 'XLSX':
      case 'Spreadsheet':
        return <FileSpreadsheet className="w-4 h-4 text-emerald-500" />;
      case 'Folder':
        return <Folder className="w-4 h-4 text-amber-500" />;
      case 'Gambar':
        return <Image className="w-4 h-4 text-purple-500" />;
      default:
        return <FileText className="w-4 h-4 text-slate-400" />;
    }
  };

  // Handle adding drive doc to active program
  const handleAddDriveDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedActivity || !newDocTitle) return;

    const newDoc: DriveDocument = {
      id: `doc-${Date.now()}`,
      title: newDocTitle,
      driveUrl: newDocUrl || selectedActivity.driveFolderUrl || 'https://drive.google.com',
      fileType: newDocType,
      category: newDocCategory,
      status: newDocStatus,
      uploadedAt: new Date().toISOString().split('T')[0],
      fileSize: newDocSize || '1.0 MB'
    };

    const updatedDocs = [...(selectedActivity.driveDocs || []), newDoc];
    onUpdateActivity(selectedActivity.id, { driveDocs: updatedDocs });

    // Update local state
    setSelectedActivity({
      ...selectedActivity,
      driveDocs: updatedDocs
    });

    // Reset form
    setNewDocTitle('');
    setNewDocUrl('');
    setNewDocCategory('SK & Surat Tugas');
    setNewDocType('PDF');
    setNewDocStatus('Tersimpan');
    setShowAddDocForm(false);
  };

  // Handle deleting drive doc
  const handleDeleteDoc = (docId: string) => {
    if (!selectedActivity) return;
    const updatedDocs = (selectedActivity.driveDocs || []).filter((d) => d.id !== docId);
    onUpdateActivity(selectedActivity.id, { driveDocs: updatedDocs });
    setSelectedActivity({ ...selectedActivity, driveDocs: updatedDocs });
  };

  // Handle adding standard recommended drive documents template
  const handleAddStandardTemplates = () => {
    if (!selectedActivity) return;
    const existing = selectedActivity.driveDocs || [];
    const templates: DriveDocument[] = [
      {
        id: `doc-${Date.now()}-1`,
        title: `SK Panitia & Surat Tugas ${selectedActivity.name}.pdf`,
        driveUrl: selectedActivity.driveFolderUrl || 'https://drive.google.com',
        fileType: 'PDF',
        category: 'SK & Surat Tugas',
        status: 'Tersimpan',
        uploadedAt: new Date().toISOString().split('T')[0],
        fileSize: '1.2 MB'
      },
      {
        id: `doc-${Date.now()}-2`,
        title: `Proposal & Rencana Anggaran ${selectedActivity.name}.docx`,
        driveUrl: selectedActivity.driveFolderUrl || 'https://drive.google.com',
        fileType: 'DOCX',
        category: 'Modul & Proposal',
        status: 'Tersimpan',
        uploadedAt: new Date().toISOString().split('T')[0],
        fileSize: '850 KB'
      },
      {
        id: `doc-${Date.now()}-3`,
        title: `Daftar Hadir & Dokumentasi Foto.folder`,
        driveUrl: selectedActivity.driveFolderUrl || 'https://drive.google.com',
        fileType: 'Folder',
        category: 'Presensi & Dokumentasi',
        status: 'Tersimpan',
        uploadedAt: new Date().toISOString().split('T')[0],
        fileSize: '12 Berkas'
      },
      {
        id: `doc-${Date.now()}-4`,
        title: `Laporan Pertanggungjawaban (LPJ) Final.xlsx`,
        driveUrl: selectedActivity.driveFolderUrl || 'https://drive.google.com',
        fileType: 'XLSX',
        category: 'LPJ & Keuangan',
        status: 'Draft',
        uploadedAt: new Date().toISOString().split('T')[0],
        fileSize: '2.1 MB'
      }
    ];

    const merged = [...existing, ...templates];
    onUpdateActivity(selectedActivity.id, { driveDocs: merged });
    setSelectedActivity({ ...selectedActivity, driveDocs: merged });
  };

  // Save updated main Google Drive folder URL
  const handleSaveMainFolderUrl = () => {
    if (!selectedActivity) return;
    onUpdateActivity(selectedActivity.id, { driveFolderUrl: tempFolderUrl });
    setSelectedActivity({ ...selectedActivity, driveFolderUrl: tempFolderUrl });
    setIsEditingFolderUrl(false);
  };

  // Handle Submit New Program
  const handleCreateProgram = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProgName || !newProgPic || !onAddActivity) return;

    const generatedCode = newProgCode || `ACT-00${activities.length + 1}`;
    const defaultFolder = newProgFolderUrl || `https://drive.google.com/drive/folders/1Program-${Date.now()}`;

    onAddActivity({
      code: generatedCode,
      name: newProgName,
      category: newProgCategory,
      status: 'Belum Mulai',
      progress: 0,
      month: newProgMonth,
      pic: newProgPic,
      driveFolderUrl: defaultFolder,
      driveDocs: [
        {
          id: `doc-init-${Date.now()}`,
          title: `Folder Utama Google Drive ${newProgName}`,
          driveUrl: defaultFolder,
          fileType: 'Folder',
          category: 'Modul & Proposal',
          status: 'Tersimpan',
          uploadedAt: new Date().toISOString().split('T')[0],
          fileSize: '0 File'
        }
      ]
    });

    // Reset
    setNewProgName('');
    setNewProgCode('');
    setNewProgCategory('Akademik');
    setNewProgPic('');
    setNewProgMonth('Januari');
    setNewProgFolderUrl('');
    setShowAddProgramModal(false);
  };

  // Copy URL to clipboard helper
  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filter activities
  const filteredActivities = activities.filter((act) => {
    const matchesSearch =
      act.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      act.pic.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (act.driveDocs && act.driveDocs.some((d) => d.title.toLowerCase().includes(searchQuery.toLowerCase())));

    const matchesCategory = categoryFilter === 'Semua' || act.category === categoryFilter;

    let matchesDoc = true;
    if (docFilter === 'Lengkap') {
      matchesDoc = Boolean(act.driveDocs && act.driveDocs.length > 0 && act.driveDocs.every(d => d.status === 'Tersimpan'));
    } else if (docFilter === 'Belum Ada') {
      matchesDoc = !act.driveDocs || act.driveDocs.length === 0 || act.driveDocs.some(d => d.status === 'Belum Ada' || d.status === 'Draft');
    }

    return matchesSearch && matchesCategory && matchesDoc;
  });

  return (
    <div className="space-y-6" id="monitoring-program-container">
      {/* Title & Actions Bar */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4" id="monitoring-header">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <Columns className="w-5 h-5 text-blue-600" />
            Kanban Board Monitoring Program & Dokumen Drive
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Pantau progres program dan kelola berkas/dokumen wajib yang tersimpan di Google Drive sekolah.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 w-full lg:w-auto justify-start lg:justify-end">
          {onAddActivity && (
            <button
              onClick={() => setShowAddProgramModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-md shadow-sm transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Program Baru
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm flex flex-col md:flex-row gap-3 items-center justify-between" id="monitoring-filter-bar">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Cari program, PIC, atau berkas Drive..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-md pl-9 pr-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto items-center">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <Filter className="w-3.5 h-3.5" />
            <span>Kategori:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
            >
              <option value="Semua">Semua Kategori</option>
              <option value="Manajemen">Manajemen</option>
              <option value="Akademik">Akademik</option>
              <option value="Supervisi">Supervisi</option>
              <option value="SDM">SDM</option>
              <option value="Kesiswaan">Kesiswaan</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
            <span>Berkas Drive:</span>
            <select
              value={docFilter}
              onChange={(e) => setDocFilter(e.target.value as any)}
              className="bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
            >
              <option value="Semua">Semua Berkas</option>
              <option value="Lengkap">Dokumen Complete</option>
              <option value="Belum Ada">Perlu Diunggah / Draft</option>
            </select>
          </div>
        </div>
      </div>

      {/* Kanban Board Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-start" id="kanban-grid">
        {columns.map((col) => {
          const colActivities = filteredActivities.filter((act) => act.status === col.status);

          return (
            <div
              key={col.status}
              className={`rounded-xl border ${col.border} ${col.bg} p-4 flex flex-col min-h-[520px] shadow-xs`}
            >
              {/* Column Header */}
              <div className="flex justify-between items-center mb-3 pb-2 border-b border-slate-200/60">
                <h3 className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{
                      backgroundColor:
                        col.status === 'Selesai'
                          ? '#10B981'
                          : col.status === 'Berjalan'
                          ? '#3B82F6'
                          : col.status === 'Terlambat'
                          ? '#F97316'
                          : '#A855F7'
                    }}
                  ></span>
                  {col.label}
                </h3>
                <span className="text-[10px] bg-white border border-slate-200 text-slate-600 font-bold px-2 py-0.5 rounded-full shadow-xs">
                  {colActivities.length}
                </span>
              </div>

              {/* Column Cards */}
              <div className="space-y-3 flex-1 overflow-y-auto" id={`kanban-column-${col.status}`}>
                {colActivities.map((act) => {
                  const docCount = act.driveDocs ? act.driveDocs.length : 0;
                  const missingDocsCount = act.driveDocs
                    ? act.driveDocs.filter((d) => d.status === 'Belum Ada' || d.status === 'Perlu Revisi').length
                    : 0;

                  return (
                    <div
                      key={act.id}
                      className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-3 group"
                    >
                      <div>
                        {/* Top Code & Month */}
                        <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 mb-1">
                          <span className="bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md font-mono">{act.code}</span>
                          <span className="text-slate-500">{act.month}</span>
                        </div>

                        {/* Title */}
                        <h4 className="text-xs font-bold text-slate-800 line-clamp-2 group-hover:text-blue-600 transition-colors">
                          {act.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] font-semibold text-slate-500">
                            {act.category}
                          </span>
                          <span className="text-slate-300">•</span>
                          <span className="text-[10px] text-slate-500 truncate max-w-[120px]">
                            PIC: {act.pic}
                          </span>
                        </div>
                      </div>

                      {/* Google Drive Document Badge Section */}
                      <div className="bg-slate-50/80 border border-slate-200/80 rounded-lg p-2.5 space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                            <FolderOpen className="w-3.5 h-3.5 text-amber-500" />
                            <span>Berkas Drive ({docCount})</span>
                          </div>

                          {act.driveFolderUrl && (
                            <a
                              href={act.driveFolderUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] text-blue-600 hover:text-blue-800 font-bold flex items-center gap-0.5 hover:underline"
                              title="Buka Folder Google Drive Utama"
                              onClick={(e) => e.stopPropagation()}
                            >
                              Drive <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          )}
                        </div>

                        {/* Drive Docs Quick Status */}
                        {docCount > 0 ? (
                          <div className="space-y-1">
                            {act.driveDocs?.slice(0, 2).map((doc) => (
                              <div
                                key={doc.id}
                                className="flex items-center justify-between text-[10px] text-slate-600 truncate py-0.5"
                              >
                                <span className="flex items-center gap-1 truncate max-w-[150px]">
                                  {getFileIcon(doc.fileType)}
                                  <span className="truncate">{doc.title}</span>
                                </span>
                                <span
                                  className={`text-[8px] font-bold px-1.5 py-0.2 rounded-xs shrink-0 ${
                                    doc.status === 'Tersimpan'
                                      ? 'bg-emerald-100 text-emerald-700'
                                      : doc.status === 'Perlu Revisi'
                                      ? 'bg-orange-100 text-orange-700'
                                      : 'bg-slate-200 text-slate-600'
                                  }`}
                                >
                                  {doc.status}
                                </span>
                              </div>
                            ))}
                            {docCount > 2 && (
                              <p className="text-[9px] text-slate-400 font-medium italic pt-0.5">
                                +{docCount - 2} berkas lainnya
                              </p>
                            )}
                          </div>
                        ) : (
                          <p className="text-[10px] text-slate-400 italic">Belum ada berkas tersimpan</p>
                        )}

                        <button
                          onClick={() => {
                            setSelectedActivity(act);
                            setTempFolderUrl(act.driveFolderUrl || '');
                          }}
                          className="w-full py-1 text-center bg-white border border-slate-200 hover:border-blue-300 text-blue-600 text-[10px] font-bold rounded-md hover:bg-blue-50/50 transition-colors cursor-pointer flex items-center justify-center gap-1"
                        >
                          <Folder className="w-3 h-3 text-amber-500" />
                          Kelola & Unggah Berkas Drive
                        </button>
                      </div>

                      {/* Progress & Transition Controls */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                        <div className="flex-1 max-w-[60%]">
                          <div className="flex justify-between text-[9px] font-bold text-slate-500 mb-0.5">
                            <span>Progres</span>
                            <span>{act.progress}%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                act.status === 'Selesai' ? 'bg-emerald-500' : 'bg-blue-600'
                              }`}
                              style={{ width: `${act.progress}%` }}
                            ></div>
                          </div>
                        </div>

                        <button
                          onClick={() => handleCycleStatus(act)}
                          className="p-1 px-2 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 text-[10px] font-bold text-slate-600 hover:text-blue-600 rounded-md flex items-center gap-1 transition-colors cursor-pointer"
                          title="Ubah Status Program"
                        >
                          <ArrowLeftRight className="w-3 h-3" />
                          Pindah
                        </button>
                      </div>
                    </div>
                  );
                })}

                {colActivities.length === 0 && (
                  <div className="flex-1 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center p-6 text-slate-400 text-xs font-medium text-center">
                    Tidak ada program pada kolom ini
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* MODAL: Kelola Google Drive Documents for Selected Program */}
      {selectedActivity && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fadeIn" id="drive-docs-modal">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-200 bg-slate-50 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 font-mono font-bold text-[10px] rounded-md">
                    {selectedActivity.code}
                  </span>
                  <span className="text-xs font-bold text-slate-500">{selectedActivity.category}</span>
                  <span className="text-xs text-slate-300">•</span>
                  <span className="text-xs font-semibold text-slate-500">Bulan {selectedActivity.month}</span>
                </div>
                <h3 className="text-base font-black text-slate-800 mt-1 flex items-center gap-2">
                  <Folder className="w-5 h-5 text-amber-500" />
                  Dokumen Google Drive: {selectedActivity.name}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Penanggung Jawab: <span className="font-bold text-slate-700">{selectedActivity.pic}</span>
                </p>
              </div>

              <button
                onClick={() => {
                  setSelectedActivity(null);
                  setShowAddDocForm(false);
                  setIsEditingFolderUrl(false);
                }}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
              {/* Folder Google Drive Utama Section */}
              <div className="bg-amber-50/60 border border-amber-200/80 rounded-xl p-4 space-y-3">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2">
                    <FolderOpen className="w-5 h-5 text-amber-600" />
                    <div>
                      <h4 className="font-bold text-slate-800 text-xs">Folder Utama Google Drive Program</h4>
                      <p className="text-[11px] text-slate-500">Tautan direktori penyimpanan seluruh arsip & dokumen kegiatan ini.</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    {selectedActivity.driveFolderUrl && (
                      <a
                        href={selectedActivity.driveFolderUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-md shadow-xs transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> Buka Folder Drive
                      </a>
                    )}
                    <button
                      onClick={() => setIsEditingFolderUrl(!isEditingFolderUrl)}
                      className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 font-bold text-xs rounded-md hover:bg-slate-100 transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Ubah Link
                    </button>
                  </div>
                </div>

                {isEditingFolderUrl ? (
                  <div className="flex gap-2 pt-2 border-t border-amber-200">
                    <input
                      type="url"
                      placeholder="https://drive.google.com/drive/folders/..."
                      value={tempFolderUrl}
                      onChange={(e) => setTempFolderUrl(e.target.value)}
                      className="flex-1 bg-white border border-slate-200 rounded-md px-3 py-1.5 text-xs focus:ring-2 focus:ring-amber-500 outline-hidden"
                    />
                    <button
                      onClick={handleSaveMainFolderUrl}
                      className="px-3 py-1.5 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition-colors cursor-pointer"
                    >
                      Simpan URL
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between bg-white border border-slate-200 rounded-md px-3 py-1.5 text-slate-600 font-mono text-[11px] truncate">
                    <span className="truncate">{selectedActivity.driveFolderUrl || 'Belum diatur'}</span>
                    {selectedActivity.driveFolderUrl && (
                      <button
                        onClick={() => handleCopy(selectedActivity.driveFolderUrl || '', 'main-folder')}
                        className="text-slate-400 hover:text-blue-600 ml-2 cursor-pointer shrink-0"
                        title="Salin Link Folder"
                      >
                        {copiedId === 'main-folder' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Required Documents Header & Buttons */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-blue-600" /> Daftar Berkas & Dokumen Persyaratan
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Dokumen administratif wajib (SK, Proposal, Presensi, LPJ, Foto) tersimpan di cloud.
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleAddStandardTemplates}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-md transition-colors cursor-pointer flex items-center gap-1"
                    title="Otomatis tambahkan daftar dokumen standar kegiatan sekolah"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Auto-Template Dokumen
                  </button>
                  <button
                    onClick={() => setShowAddDocForm(!showAddDocForm)}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-md transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Tautan Berkas
                  </button>
                </div>
              </div>

              {/* Form Add New Drive Document */}
              {showAddDocForm && (
                <form onSubmit={handleAddDriveDoc} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3 animate-slideDown">
                  <h5 className="font-bold text-slate-800 text-xs">Tambah Link Berkas Google Drive Baru</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="font-bold text-slate-600 block">Judul / Nama Dokumen</label>
                      <input
                        type="text"
                        placeholder="cth: SK Panitia & Surat Tugas.pdf"
                        value={newDocTitle}
                        onChange={(e) => setNewDocTitle(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-md px-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-600 block">Kategori Dokumen</label>
                      <select
                        value={newDocCategory}
                        onChange={(e) => setNewDocCategory(e.target.value as any)}
                        className="w-full bg-white border border-slate-200 rounded-md px-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                      >
                        <option value="SK & Surat Tugas">SK & Surat Tugas</option>
                        <option value="Modul & Proposal">Modul & Proposal</option>
                        <option value="Presensi & Dokumentasi">Presensi & Dokumentasi</option>
                        <option value="LPJ & Keuangan">LPJ & Keuangan</option>
                        <option value="Laporan Evaluasi">Laporan Evaluasi</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                      <label className="font-bold text-slate-600 block">URL Google Drive File / Folder</label>
                      <input
                        type="url"
                        placeholder="https://drive.google.com/file/d/... atau folder link"
                        value={newDocUrl}
                        onChange={(e) => setNewDocUrl(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-md px-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-600 block">Tipe Berkas</label>
                      <select
                        value={newDocType}
                        onChange={(e) => setNewDocType(e.target.value as any)}
                        className="w-full bg-white border border-slate-200 rounded-md px-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                      >
                        <option value="PDF">PDF Document</option>
                        <option value="DOCX">Word / DOCX</option>
                        <option value="XLSX">Excel / Spreadsheet</option>
                        <option value="Folder">Folder Drive</option>
                        <option value="Gambar">Foto / Dokumentasi</option>
                        <option value="Lainnya">Lainnya</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-bold text-slate-600 block">Status Keberadaan</label>
                      <select
                        value={newDocStatus}
                        onChange={(e) => setNewDocStatus(e.target.value as any)}
                        className="w-full bg-white border border-slate-200 rounded-md px-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                      >
                        <option value="Tersimpan">Tersimpan di Drive</option>
                        <option value="Draft">Draft / Proses</option>
                        <option value="Perlu Revisi">Perlu Revisi</option>
                        <option value="Belum Ada">Belum Ada</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddDocForm(false)}
                      className="px-3 py-1.5 border border-slate-200 text-slate-600 font-bold rounded-md hover:bg-slate-100 cursor-pointer"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md cursor-pointer"
                    >
                      Simpan Dokumen Drive
                    </button>
                  </div>
                </form>
              )}

              {/* Documents List */}
              <div className="space-y-2">
                {selectedActivity.driveDocs && selectedActivity.driveDocs.length > 0 ? (
                  selectedActivity.driveDocs.map((doc) => (
                    <div
                      key={doc.id}
                      className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 hover:border-blue-300 transition-colors shadow-2xs"
                    >
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <div className="p-2 bg-slate-50 border border-slate-200 rounded-lg shrink-0 mt-0.5">
                          {getFileIcon(doc.fileType)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <h5 className="font-bold text-slate-800 text-xs truncate">{doc.title}</h5>
                            <span className="px-2 py-0.2 bg-slate-100 text-slate-600 text-[9px] font-bold rounded-full border border-slate-200">
                              {doc.category || 'Dokumen'}
                            </span>
                          </div>

                          <div className="flex items-center gap-3 text-[10px] text-slate-400 mt-1">
                            <span>Tipe: {doc.fileType}</span>
                            <span>•</span>
                            <span>Diunggah: {doc.uploadedAt || '-'}</span>
                            <span>•</span>
                            <span>Ukuran: {doc.fileSize || '-'}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            doc.status === 'Tersimpan'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : doc.status === 'Perlu Revisi'
                              ? 'bg-orange-50 text-orange-700 border-orange-200'
                              : doc.status === 'Draft'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-slate-100 text-slate-500 border-slate-200'
                          }`}
                        >
                          {doc.status}
                        </span>

                        {doc.driveUrl ? (
                          <a
                            href={doc.driveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-md font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer"
                            title="Buka Berkas di Google Drive"
                          >
                            <ExternalLink className="w-3.5 h-3.5" /> Buka
                          </a>
                        ) : (
                          <span className="text-[10px] text-slate-400 italic">Belum ada URL</span>
                        )}

                        <button
                          onClick={() => handleDeleteDoc(doc.id)}
                          className="p-1.5 text-slate-400 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                          title="Hapus Dokumen"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-8 text-center space-y-2">
                    <FolderOpen className="w-8 h-8 text-slate-300 mx-auto" />
                    <p className="text-xs font-bold text-slate-600">Belum ada berkas Google Drive untuk program ini</p>
                    <p className="text-[11px] text-slate-400 max-w-sm mx-auto">
                      Klik tombol &quot;Auto-Template Dokumen&quot; di atas untuk memasukkan berkas standar, atau kaitkan URL Drive secara manual.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
              <button
                onClick={() => setSelectedActivity(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-md transition-colors cursor-pointer"
              >
                Selesai & Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Tambah Program Baru */}
      {showAddProgramModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-blue-600" /> Tambah Program Kegiatan & Drive Folder
              </h3>
              <button
                onClick={() => setShowAddProgramModal(false)}
                className="p-1 text-slate-400 hover:text-slate-600 rounded-md"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateProgram} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-600 block">Nama Program Kegiatan</label>
                <input
                  type="text"
                  placeholder="cth: Pelatihan Media Pembelajaran Digital"
                  value={newProgName}
                  onChange={(e) => setNewProgName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-600 block">Kode Program</label>
                  <input
                    type="text"
                    placeholder="cth: ACT-007"
                    value={newProgCode}
                    onChange={(e) => setNewProgCode(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-600 block">Kategori Program</label>
                  <select
                    value={newProgCategory}
                    onChange={(e) => setNewProgCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                  >
                    <option value="Akademik">Akademik</option>
                    <option value="Manajemen">Manajemen</option>
                    <option value="Supervisi">Supervisi</option>
                    <option value="SDM">SDM</option>
                    <option value="Kesiswaan">Kesiswaan</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-600 block">Penanggung Jawab (PIC)</label>
                  <input
                    type="text"
                    placeholder="cth: Wakasek Kurikulum"
                    value={newProgPic}
                    onChange={(e) => setNewProgPic(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                    required
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-600 block">Bulan Pelaksanaan</label>
                  <select
                    value={newProgMonth}
                    onChange={(e) => setNewProgMonth(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                  >
                    {['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'].map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-600 block">URL Folder Utama Google Drive</label>
                <input
                  type="url"
                  placeholder="https://drive.google.com/drive/folders/..."
                  value={newProgFolderUrl}
                  onChange={(e) => setNewProgFolderUrl(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddProgramModal(false)}
                  className="px-4 py-2 border border-slate-200 text-slate-600 font-bold rounded-md hover:bg-slate-50 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md cursor-pointer"
                >
                  Simpan Program & Buat Kanban
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
