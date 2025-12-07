import React, { useState } from 'react';
import { Users, Trash2, FileText, Home, User, Search, Filter } from 'lucide-react';
import { Student } from '../types';

interface StudentListProps {
  students: Student[];
  onDelete: (id: string) => void;
  onViewReport: (student: Student) => void;
  onAddFirst: () => void;
}

export const StudentList: React.FC<StudentListProps> = ({ students, onDelete, onViewReport, onAddFirst }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.nama.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.kelas.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'All' || s.gayaBelajar === filterType;
    return matchesSearch && matchesFilter;
  });

  const getBadgeColor = (type: string) => {
    switch (type) {
      case 'Visual': return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Auditori': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'Kinestetik': return 'bg-orange-50 text-orange-700 border-orange-200';
      default: return 'bg-green-50 text-green-700 border-green-200';
    }
  };

  if (students.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 mt-12 animate-[fadeIn_0.5s_ease-out]">
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-200 border-dashed">
          <div className="bg-teal-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="h-10 w-10 text-teal-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Belum ada data siswa</h3>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">Mulai tambahkan data siswa pertama Anda untuk membuat laporan perkembangan dan analisis gaya belajar.</p>
          <button onClick={onAddFirst} className="inline-flex items-center px-8 py-3 rounded-lg text-white bg-teal-600 hover:bg-teal-700 shadow-lg shadow-teal-600/20 transition-all font-medium">
            <User className="mr-2 h-5 w-5" />
            Tambah Siswa Sekarang
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pb-20 animate-[fadeIn_0.5s_ease-out]">
      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Daftar Siswa Asuh</h2>
          <p className="text-gray-500 text-sm mt-1">Total {students.length} siswa dalam database.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-gray-400 group-focus-within:text-teal-600" />
            </div>
            <input 
              type="text"
              placeholder="Cari nama atau kelas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 outline-none w-full sm:w-64 transition-all"
            />
          </div>
          
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter size={16} className="text-gray-400" />
            </div>
            <select 
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="pl-10 pr-8 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-teal-500 outline-none appearance-none cursor-pointer w-full sm:w-auto"
            >
              <option value="All">Semua Gaya Belajar</option>
              <option value="Visual">Visual</option>
              <option value="Auditori">Auditori</option>
              <option value="Kinestetik">Kinestetik</option>
              <option value="Reading/Writing">Reading/Writing</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredStudents.map((student) => (
          <div key={student.id} className="bg-white rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden flex flex-col group">
            
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 text-white flex items-center justify-center font-bold text-lg shadow-md">
                  {student.nama.charAt(0)}
                </div>
                <span className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full border ${getBadgeColor(student.gayaBelajar)}`}>
                  {student.gayaBelajar}
                </span>
              </div>
              
              <h3 className="text-lg font-bold text-gray-900 leading-tight mb-1 group-hover:text-teal-700 transition-colors">{student.nama}</h3>
              <p className="text-sm font-medium text-teal-600 mb-4">{student.kelas}</p>
              
              <div className="space-y-2.5 pt-4 border-t border-gray-50">
                <p className="text-xs text-gray-500 flex items-start gap-2">
                  <Home size={14} className="mt-0.5 flex-shrink-0 text-gray-400" /> 
                  <span className="line-clamp-2">{student.alamat}</span>
                </p>
                <p className="text-xs text-gray-500 flex items-center gap-2">
                  <User size={14} className="text-gray-400" /> 
                  <span className="truncate w-full">Ortu: {student.ayah}</span>
                </p>
              </div>
            </div>

            <div className="bg-gray-50 px-4 py-3 border-t border-gray-100 flex gap-2">
              <button 
                onClick={() => onDelete(student.id)}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Hapus Siswa"
              >
                <Trash2 size={18} />
              </button>
              <button 
                onClick={() => onViewReport(student)}
                className="flex-1 bg-white border border-gray-200 hover:border-teal-500 hover:text-teal-600 text-gray-700 text-sm font-medium py-2 rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm"
              >
                <FileText size={16} /> Laporan
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {filteredStudents.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <p>Tidak ada siswa yang cocok dengan filter pencarian.</p>
        </div>
      )}
    </div>
  );
};
