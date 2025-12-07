import React, { useState } from 'react';
import { User, Users, Award, Save, Loader2, Edit, X } from 'lucide-react';
import { Student, LearningStyle } from '../types';

interface StudentFormProps {
  onSubmit: (student: Omit<Student, 'id' | 'createdAt'>) => Promise<void>;
  onCancel: () => void;
}

export const StudentForm: React.FC<StudentFormProps> = ({ onSubmit, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nama: '',
    kelas: '',
    alamat: '',
    ayah: '',
    ibu: '',
    pekerjaanAyah: '',
    pekerjaanIbu: '',
    gayaBelajar: 'Visual' as LearningStyle,
    bimbingan: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error("Error submitting form", error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 animate-[fadeIn_0.5s_ease-out]">
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-600 to-teal-800 px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
              <Edit className="text-white" size={20} />
            </div>
            <div>
               <h2 className="text-xl font-bold text-white">Input Data Siswa</h2>
               <p className="text-teal-100 text-xs">Lengkapi data siswa untuk keperluan arsip.</p>
            </div>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Biodata Section */}
          <div className="space-y-5">
            <div className="flex items-center gap-2 border-b border-gray-200 pb-2 mb-4">
              <div className="bg-teal-50 p-1.5 rounded text-teal-600">
                <User size={18} />
              </div>
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Biodata Siswa</h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                <input required name="nama" value={formData.nama} onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition-all" 
                  placeholder="Contoh: Ahmad Dahlan" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kelas</label>
                <input required name="kelas" value={formData.kelas} onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition-all" 
                  placeholder="Contoh: XII IPA 2" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Alamat Domisili</label>
                <textarea required name="alamat" value={formData.alamat} onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition-all resize-none" 
                  rows={3} placeholder="Alamat lengkap..." />
              </div>
            </div>
          </div>

          {/* Parents Section */}
          <div className="space-y-5">
             <div className="flex items-center gap-2 border-b border-gray-200 pb-2 mb-4">
              <div className="bg-teal-50 p-1.5 rounded text-teal-600">
                <Users size={18} />
              </div>
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Data Orang Tua</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Ayah</label>
                <input required name="ayah" value={formData.ayah} onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pekerjaan Ayah</label>
                <input required name="pekerjaanAyah" value={formData.pekerjaanAyah} onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Ibu</label>
                <input required name="ibu" value={formData.ibu} onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition-all" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Pekerjaan Ibu</label>
                <input required name="pekerjaanIbu" value={formData.pekerjaanIbu} onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition-all" />
              </div>
            </div>
          </div>

          {/* Guidance Section */}
          <div className="md:col-span-2 space-y-5 pt-4 border-t border-gray-100">
             <div className="flex items-center gap-2 border-b border-gray-200 pb-2 mb-4">
              <div className="bg-teal-50 p-1.5 rounded text-teal-600">
                <Award size={18} />
              </div>
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider">Analisis & Bimbingan</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Gaya Belajar</label>
                <div className="relative">
                  <select name="gayaBelajar" value={formData.gayaBelajar} onChange={handleChange}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none appearance-none cursor-pointer">
                    <option value="Visual">Visual (Gambar/Video)</option>
                    <option value="Auditori">Auditori (Suara/Diskusi)</option>
                    <option value="Kinestetik">Kinestetik (Gerak/Praktik)</option>
                    <option value="Reading/Writing">Reading/Writing (Baca/Tulis)</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                  Pilih gaya belajar dominan siswa berdasarkan observasi atau hasil tes.
                </p>
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Catatan Wali Kelas</label>
                <textarea required name="bimbingan" value={formData.bimbingan} onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:bg-white outline-none transition-all" 
                  rows={4} placeholder="Tuliskan perkembangan akademik, perilaku, masalah yang dihadapi, serta rekomendasi tindak lanjut..." />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="md:col-span-2 flex justify-end gap-3 pt-6">
            <button 
              type="button" 
              onClick={onCancel} 
              disabled={loading}
              className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition-colors flex items-center gap-2"
            >
              <X size={18} /> Batal
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="px-8 py-2.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 font-medium flex items-center gap-2 shadow-lg shadow-teal-600/20 transition-all hover:-translate-y-0.5"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
              Simpan Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
