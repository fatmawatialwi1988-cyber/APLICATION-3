
import React, { useState } from 'react';
import { BookOpen, ArrowRight, Lock, Mail, Loader2, AlertCircle, CheckSquare, Square } from 'lucide-react';
import { authService } from '../services/firebase'; // Menggunakan mock service

export const AuthScreen = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); // Password hanya formalitas di mode offline
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (!email.includes('@')) {
        throw new Error("Format email tidak valid.");
      }
      if (password.length < 4) {
        throw new Error("Kata sandi minimal 4 karakter.");
      }

      // Login & Register menggunakan logika yang sama di Local Storage mode
      // User dibedakan berdasarkan email
      await authService.login(email);
      
      // State App.tsx akan mendeteksi perubahan authService secara otomatis
    } catch (err: any) {
      console.error("Auth Error:", err);
      setError(err.message || "Terjadi kesalahan.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-600 to-teal-900 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-[fadeIn_0.5s_ease-out] flex flex-col">
        
        {/* Header Branding */}
        <div className="bg-teal-50 p-8 text-center border-b border-teal-100">
          <div className="bg-white p-3 rounded-xl inline-block mb-4 shadow-sm border border-teal-100">
            <BookOpen size={32} className="text-teal-600" />
          </div>
          <h1 className="text-2xl font-bold text-teal-900">Guardian Teacher</h1>
          <p className="text-teal-600 text-sm mt-1">Aplikasi Manajemen Wali Kelas (Offline Mode)</p>
        </div>

        {/* Auth Form */}
        <div className="p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            {isLogin ? 'Masuk Aplikasi' : 'Buat Akun Lokal'}
          </h2>
          
          <div className="mb-4 p-3 bg-blue-50 text-blue-700 text-xs rounded-lg border border-blue-100">
             Info: Aplikasi berjalan dalam <strong>Mode Penyimpanan Lokal</strong>. Data Anda tersimpan aman di browser perangkat ini dan tidak memerlukan koneksi internet.
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 shadow-sm animate-pulse">
              <div className="bg-red-100 p-1 rounded-full text-red-600 flex-shrink-0 mt-0.5">
                <AlertCircle size={16} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-red-800">Gagal</p>
                <p className="text-sm text-red-600 mt-0.5 leading-snug">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Email</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="text-gray-400 group-focus-within:text-teal-600 transition-colors" size={18} />
                </div>
                <input 
                  required 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-gray-50 focus:bg-white" 
                  placeholder="nama@sekolah.sch.id"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide ml-1">Kata Sandi</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="text-gray-400 group-focus-within:text-teal-600 transition-colors" size={18} />
                </div>
                <input 
                  required 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-gray-50 focus:bg-white" 
                  placeholder="••••••••"
                  minLength={4}
                  disabled={loading}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full font-bold py-3.5 rounded-xl transition-all shadow-lg flex justify-center items-center gap-2 mt-6 ${
                loading 
                ? 'bg-teal-400 text-teal-100 cursor-not-allowed' 
                : 'bg-teal-600 hover:bg-teal-700 text-white shadow-teal-600/20 hover:scale-[1.02] active:scale-95'
              }`}
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} /> Memproses...
                </>
              ) : (
                <>
                  {isLogin ? 'Masuk' : 'Daftar'} <ArrowRight size={20} />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer Toggle */}
        <div className="bg-gray-50 p-4 text-center border-t border-gray-100">
          <p className="text-sm text-gray-600">
            {isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'}
            <button 
              onClick={() => {
                setIsLogin(!isLogin);
                setError(null);
                setPassword('');
              }}
              className="ml-2 font-bold text-teal-600 hover:text-teal-800 hover:underline transition-all"
              disabled={loading}
            >
              {isLogin ? 'Buat Baru' : 'Masuk'}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
};
