import React, { useState } from 'react';
import { BookOpen, User, School, ArrowRight, Loader2 } from 'lucide-react';
import { UserProfile } from '../types';

interface SetupProfileProps {
  onSave: (profile: Omit<UserProfile, 'joinedAt'>) => Promise<void>;
}

export const SetupProfile: React.FC<SetupProfileProps> = ({ onSave }) => {
  const [name, setName] = useState('');
  const [school, setSchool] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await onSave({ name, school });
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-600 to-teal-900 p-4">
      <div className="bg-white p-8 md:p-10 rounded-2xl shadow-2xl w-full max-w-md animate-[fadeIn_0.6s_ease-out]">
        <div className="text-center mb-10">
          <div className="bg-teal-50 p-4 rounded-full inline-block mb-4 shadow-inner">
            <BookOpen size={40} className="text-teal-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Selamat Datang, Guru!</h1>
          <p className="text-gray-500 mt-2 text-sm leading-relaxed">
            Silakan lengkapi profil Anda untuk memulai aplikasi <br/> <span className="font-semibold text-teal-600">Wali Kelas Digital</span>.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Nama Lengkap & Gelar</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="text-gray-400 group-focus-within:text-teal-600 transition-colors" size={20} />
              </div>
              <input 
                required 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-gray-50 focus:bg-white" 
                placeholder="Contoh: Budi Santoso, S.Pd."
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Nama Sekolah</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <School className="text-gray-400 group-focus-within:text-teal-600 transition-colors" size={20} />
              </div>
              <input 
                required 
                type="text"
                value={school}
                onChange={(e) => setSchool(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-gray-50 focus:bg-white" 
                placeholder="Contoh: SMA Negeri 1 Jakarta"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-teal-600/30 flex justify-center items-center gap-2 mt-4 hover:scale-[1.02] active:scale-95"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin" size={20} /> Memproses...
              </>
            ) : (
              <>
                Mulai Aplikasi <ArrowRight size={20} />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
