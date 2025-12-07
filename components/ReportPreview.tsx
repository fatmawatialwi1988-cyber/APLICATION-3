import React from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { Student, UserProfile } from '../types';

interface ReportPreviewProps {
  student: Student;
  profile: UserProfile;
  onBack: () => void;
}

export const ReportPreview: React.FC<ReportPreviewProps> = ({ student, profile, onBack }) => {
  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 font-serif">
      {/* Top Toolbar (Hidden on Print) */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-3 flex justify-between items-center print:hidden shadow-sm">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 px-4 py-2 rounded-lg transition-all text-sm font-medium"
        >
          <ArrowLeft size={16} /> Kembali ke Dashboard
        </button>
        <div className="flex items-center gap-3">
            <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full">Kertas A4</span>
            <button 
              onClick={triggerPrint}
              className="flex items-center gap-2 bg-teal-700 text-white px-5 py-2 rounded-lg shadow-lg shadow-teal-700/20 hover:bg-teal-800 transition-all font-medium text-sm"
            >
              <Printer size={16} /> Cetak Laporan
            </button>
        </div>
      </div>

      {/* A4 Container */}
      <div className="max-w-[210mm] mx-auto bg-white my-8 shadow-2xl print:shadow-none print:w-[210mm] print:my-0 print:mx-0 min-h-[297mm]">
        <div className="p-[20mm] h-full flex flex-col justify-between">
          
          <div>
            {/* Letterhead */}
            <div className="border-b-4 border-double border-gray-800 pb-6 mb-10 text-center">
              <h1 className="text-2xl font-bold uppercase tracking-widest text-gray-900 mb-1">{profile.school}</h1>
              <h2 className="text-lg font-semibold text-gray-600 uppercase tracking-wide">Laporan Perkembangan Individu Siswa</h2>
              <p className="text-sm text-gray-500 mt-2 italic font-sans">Dokumen Arsip Wali Kelas • Tahun Ajaran {new Date().getFullYear()}/{new Date().getFullYear()+1}</p>
            </div>

            {/* Content */}
            <div className="space-y-10 font-sans">
              
              {/* Section A */}
              <div>
                <h3 className="text-sm font-bold bg-gray-50 p-2 border-l-4 border-teal-700 mb-4 uppercase tracking-wider text-gray-800">A. Identitas Siswa</h3>
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-gray-50">
                    <tr><td className="py-2.5 w-1/3 text-gray-500 font-medium">Nama Lengkap</td><td className="py-2.5 w-2/3 text-gray-900 font-bold">: {student.nama}</td></tr>
                    <tr><td className="py-2.5 text-gray-500 font-medium">Kelas</td><td className="py-2.5 text-gray-900">: {student.kelas}</td></tr>
                    <tr><td className="py-2.5 text-gray-500 font-medium">Alamat Domisili</td><td className="py-2.5 text-gray-900">: {student.alamat}</td></tr>
                  </tbody>
                </table>
              </div>

              {/* Section B */}
              <div>
                <h3 className="text-sm font-bold bg-gray-50 p-2 border-l-4 border-teal-700 mb-4 uppercase tracking-wider text-gray-800">B. Identitas Orang Tua / Wali</h3>
                <table className="w-full text-sm">
                  <tbody className="divide-y divide-gray-50">
                    <tr><td className="py-2.5 w-1/3 text-gray-500 font-medium">Nama Ayah</td><td className="py-2.5 w-2/3 text-gray-900">: {student.ayah}</td></tr>
                    <tr><td className="py-2.5 text-gray-500 font-medium">Pekerjaan Ayah</td><td className="py-2.5 text-gray-900">: {student.pekerjaanAyah}</td></tr>
                    <tr><td className="py-2.5 text-gray-500 font-medium">Nama Ibu</td><td className="py-2.5 text-gray-900">: {student.ibu}</td></tr>
                    <tr><td className="py-2.5 text-gray-500 font-medium">Pekerjaan Ibu</td><td className="py-2.5 text-gray-900">: {student.pekerjaanIbu}</td></tr>
                  </tbody>
                </table>
              </div>

              {/* Section C */}
              <div>
                <h3 className="text-sm font-bold bg-gray-50 p-2 border-l-4 border-teal-700 mb-4 uppercase tracking-wider text-gray-800">C. Analisis & Catatan Perkembangan</h3>
                
                <div className="mb-6 pl-2">
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-2 font-bold">Gaya Belajar Dominan</p>
                  <div className="inline-block border border-gray-200 px-6 py-2 rounded-md bg-white text-gray-900 font-bold uppercase tracking-widest text-sm shadow-sm">
                    {student.gayaBelajar}
                  </div>
                </div>

                <div className="pl-2">
                  <p className="text-xs text-gray-500 uppercase tracking-wide mb-2 font-bold">Catatan Bimbingan & Rekomendasi</p>
                  <div className="border border-gray-200 rounded-lg p-6 text-gray-800 text-justify leading-relaxed min-h-[200px] bg-white text-sm">
                    {student.bimbingan}
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Footer Signature */}
          <div className="mt-12 flex justify-end font-sans">
            <div className="text-center w-64">
              <p className="text-gray-500 text-sm mb-1">{profile.school.split(' ')[0] || 'Kota'}, {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              <p className="text-gray-900 font-medium text-sm mb-24">Wali Kelas</p>
              
              <p className="text-gray-900 font-bold text-sm underline decoration-gray-400 underline-offset-4 decoration-1">{profile.name}</p>
              <p className="text-gray-400 text-xs mt-1">NIP. ........................................</p>
            </div>
          </div>

        </div>
      </div>
      
      {/* Print Instructions footer */}
      <div className="text-center pb-8 text-gray-400 text-xs print:hidden">
        <p>Gunakan kertas A4 untuk hasil cetak terbaik. Aktifkan "Background Graphics" pada pengaturan printer.</p>
      </div>
    </div>
  );
};
