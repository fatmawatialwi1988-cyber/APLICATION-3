import React, { useState } from 'react';
import { BookOpen, ArrowRight, Lock, Mail, Loader2, AlertCircle } from 'lucide-react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';

export const AuthScreen = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      // Loading state tidak perlu diset false di sini karena App.tsx akan mendeteksi user login 
      // dan meng-unmount komponen ini.
    } catch (err: any) {
      console.error("Auth Error:", err);
      let msg = "Terjadi kesalahan. Silakan coba lagi.";
      
      // Mapping Kode Error Firebase ke Pesan Bahasa Indonesia yang Jelas
      switch (err.code) {
        case 'auth/invalid-email':
          msg = "Format email tidak valid. Harap periksa penulisan email.";
          break;
        case 'auth/user-not-found':
          msg = "Akun tidak ditemukan. Silakan daftar jika belum punya akun.";
          break;
        case 'auth/wrong-password':
          msg = "Kata sandi salah. Harap coba lagi.";
          break;
        case 'auth/invalid-credential':
          msg = "Email atau kata sandi salah.";
          break;
        case 'auth/email-already-in-use':
          msg = "Email ini sudah terdaftar. Silakan login.";
          break;
        case 'auth/weak-password':
          msg = "Kata sandi terlalu lemah (minimal 6 karakter).";
          break;
        case 'auth/network-request-failed':
          msg = "Gagal terhubung ke server. Periksa koneksi internet Anda.";
          break;
        case 'auth/too-many-requests':
          msg = "Terlalu banyak percobaan gagal. Silakan tunggu beberapa saat.";
          break;
        case 'auth/operation-not-allowed':
          msg = "Metode login ini belum diaktifkan oleh sistem.";
          break;
        default:
          // Jika ada pesan spesifik lain dari Firebase yang tidak tertangkap case di atas
          if (err.message && err.message.includes('network')) {
             msg = "Masalah koneksi jaringan.";
          }
          break;
      }
      
      setError(msg);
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
          <p className="text-teal-600 text-sm mt-1">Aplikasi Manajemen Wali Kelas</p>
        </div>

        {/* Auth Form */}
        <div className="p-8">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            {isLogin ? 'Masuk Aplikasi' : 'Daftar Akun Baru'}
          </h2>

          {error && (
            <div className="mb-6 p-3 bg-red-50 text-red-600 text-sm rounded-lg flex items-start gap-2 border border-red-100">
              <AlertCircle size={16} className="mt-0.5 flex-shrink-0" /> 
              <span>{error}</span>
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
                  minLength={6}
                  disabled={loading}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full font-bold py-3.5 rounded-xl transition-all shadow-lg flex justify-center items-center gap-2 mt-4 ${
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
                  {isLogin ? 'Masuk Sekarang' : 'Buat Akun'} <ArrowRight size={20} />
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
              {isLogin ? 'Daftar di sini' : 'Masuk di sini'}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
};