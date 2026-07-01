import React, { useState, useRef } from 'react';
import { SchoolDocument } from '../types';
import { Image as ImageIcon, Upload, Calendar, Search, Tag, Plus, Trash2, FileText } from 'lucide-react';

interface DokumentasiViewProps {
  documents: SchoolDocument[];
  onAddDocument: (doc: Omit<SchoolDocument, 'id'>) => void;
  onDeleteDocument: (id: string) => void;
}

export default function DokumentasiView({
  documents,
  onAddDocument,
  onDeleteDocument,
}: DokumentasiViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [isUploading, setIsUploading] = useState(false);
  
  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<SchoolDocument['category']>('Akademik');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [description, setDescription] = useState('');
  const [imagePreview, setImagePreview] = useState<string>('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = ['Semua', 'Akademik', 'Kegiatan Siswa', 'Sarana Prasarana', 'Rapat & Workshop', 'Lainnya'];

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || doc.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !date) return;

    // Default fall-back image if none uploaded
    const finalImage = imagePreview || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600';

    onAddDocument({
      title,
      category,
      date,
      description,
      imageUrl: finalImage,
    });

    // Reset Form
    setTitle('');
    setCategory('Akademik');
    setDate(new Date().toISOString().split('T')[0]);
    setDescription('');
    setImagePreview('');
    setIsUploading(false);
  };

  return (
    <div className="space-y-6" id="dokumentasi-container">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4" id="docs-header">
        <div>
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <ImageIcon className="w-5 h-5 text-blue-600" />
            Galeri Dokumentasi Supervisi & Kegiatan
          </h2>
          <p className="text-xs text-slate-500 mt-1">Arsip foto kegiatan sekolah, rapat komite, bantuan sarpras, dan visitasi kelas</p>
        </div>

        <button
          onClick={() => setIsUploading(!isUploading)}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-md shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Unggah Dokumentasi Baru
        </button>
      </div>

      {/* Upload Modal Form */}
      {isUploading && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm space-y-4" id="upload-doc-form">
          <h3 className="text-sm font-bold text-slate-800">Unggah Dokumentasi & Foto</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Drag Drop Area */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-500">Foto Bukti / Dokumentasi</label>
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-200 hover:border-blue-400 bg-white rounded-xl h-56 flex flex-col items-center justify-center text-center cursor-pointer p-4 transition-all relative overflow-hidden"
              >
                {imagePreview ? (
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="absolute inset-0 w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="space-y-2 text-slate-400">
                    <Upload className="w-8 h-8 mx-auto text-slate-300" />
                    <p className="text-xs font-semibold text-slate-500">Tarik foto ke sini, atau klik untuk memilih</p>
                    <p className="text-[10px]">Mendukung file JPG, PNG, GIF</p>
                  </div>
                )}
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
              {imagePreview && (
                <button
                  type="button"
                  onClick={() => setImagePreview('')}
                  className="text-[11px] text-red-500 font-bold hover:underline"
                >
                  Hapus / Ganti Foto
                </button>
              )}
            </div>

            {/* Right: Inputs */}
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500">Judul Kegiatan / Kejadian</label>
                <input
                  type="text"
                  placeholder="cth: Kunjungan Kelas XII IPA Fisika"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Kategori</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as any)}
                    className="w-full bg-white border border-slate-200 rounded-md px-2 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                  >
                    <option value="Akademik">Akademik</option>
                    <option value="Kegiatan Siswa">Kegiatan Siswa</option>
                    <option value="Sarana Prasarana">Sarana Prasarana</option>
                    <option value="Rapat & Workshop">Rapat & Workshop</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-500">Tanggal</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-md px-2 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-500">Deskripsi / Detail Keterangan</label>
                <textarea
                  placeholder="Tulis ringkasan jalannya kegiatan, pihak yang terlibat, dan hasil yang diperoleh..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full bg-white border border-slate-200 rounded-md px-3 py-2 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
                  required
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsUploading(false)}
              className="px-4 py-2 border border-slate-200 text-slate-500 font-semibold text-xs rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-md transition-colors cursor-pointer"
            >
              Simpan Dokumentasi
            </button>
          </div>
        </form>
      )}

      {/* Filter Category Row */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 border border-slate-200 rounded-xl shadow-sm" id="docs-filters">
        <div className="flex flex-wrap gap-1.5" id="docs-categories-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:max-w-xs">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Cari dokumentasi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-md pl-9 pr-3 py-1.5 text-xs focus:ring-2 focus:ring-blue-500 outline-hidden"
          />
        </div>
      </div>

      {/* Documents Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="docs-grid">
        {filteredDocuments.map((doc) => (
          <div
            key={doc.id}
            className="group bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div className="relative h-48 overflow-hidden bg-slate-100">
              <img
                src={doc.imageUrl}
                alt={doc.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-xs text-white text-[10px] font-bold flex items-center gap-1">
                <Tag className="w-3 h-3" />
                {doc.category}
              </span>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1 mb-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {doc.date}
                </span>
                <h4 className="text-sm font-black text-slate-800 line-clamp-1">{doc.title}</h4>
                <p className="text-xs text-slate-500 mt-2 line-clamp-3 font-medium">
                  {doc.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => onDeleteDocument(doc.id)}
                  className="p-1.5 text-slate-400 hover:text-red-500 rounded-md hover:bg-red-50 transition-colors cursor-pointer"
                  title="Hapus"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredDocuments.length === 0 && (
          <div className="col-span-full text-center py-16 text-slate-400 font-medium">
            <ImageIcon className="w-12 h-12 mx-auto text-slate-200 mb-2" />
            Tidak ada foto dokumentasi yang sesuai kriteria.
          </div>
        )}
      </div>
    </div>
  );
}
