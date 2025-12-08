
import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

// Menggunakan Mock Service Lokal
import { authService, dbService, MockUser } from './services/firebase';

import { Navbar } from './components/Navbar';
import { StudentList } from './components/StudentList';
import { StudentForm } from './components/StudentForm';
import { SetupProfile } from './components/SetupProfile';
import { ReportPreview } from './components/ReportPreview';
import { AuthScreen } from './components/AuthScreen';
import { Student, UserProfile, ViewState, DashboardTab } from './types';

const App = () => {
  // State
  const [user, setUser] = useState<MockUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  
  // UI State
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<ViewState>('auth'); 
  const [activeTab, setActiveTab] = useState<DashboardTab>('list');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // --- Auth & Data Loading Effects ---

  useEffect(() => {
    // Listener Auth
    const unsubscribe = authService.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        setLoading(true);
        // Load Profile
        dbService.getProfile(currentUser.uid).then((prof) => {
          if (prof) {
            setProfile(prof);
            setView('dashboard');
          } else {
            setProfile(null);
            setView('setup');
          }
          setLoading(false);
        });
      } else {
        setLoading(false);
        setView('auth');
        setProfile(null);
        setStudents([]);
      }
    });

    return () => unsubscribe();
  }, []);

  // Fetch Students when User exists
  useEffect(() => {
    if (!user) return;

    // Subscribe to students data
    const unsubscribeStudents = dbService.subscribeStudents(user.uid, (data) => {
      setStudents(data);
    });

    return () => unsubscribeStudents();
  }, [user]);

  // --- Actions ---

  const handleSaveProfile = async (data: { name: string; school: string }) => {
    if (!user) return;
    try {
      const newProfile = await dbService.saveProfile(user.uid, data);
      setProfile(newProfile);
      setView('dashboard');
    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Gagal menyimpan profil.");
    }
  };

  const handleAddStudent = async (data: Omit<Student, 'id' | 'createdAt'>) => {
    if (!user) return;
    try {
      await dbService.addStudent(user.uid, data);
      setActiveTab('list');
    } catch (error) {
      console.error("Error adding student:", error);
      alert("Gagal menyimpan data siswa.");
    }
  };

  const handleDeleteStudent = async (id: string) => {
    if (!user) return;
    if (window.confirm('Hapus data siswa ini secara permanen?')) {
      try {
        await dbService.deleteStudent(user.uid, id);
      } catch (error) {
        console.error("Error deleting:", error);
      }
    }
  };

  const handleLogout = async () => {
    if (window.confirm("Keluar dari aplikasi?")) {
      await authService.logout();
    }
  };

  // --- Views ---

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-teal-50">
        <Loader2 className="animate-spin text-teal-600 mb-4" size={48} />
        <p className="text-teal-800 font-medium animate-pulse">Memuat data...</p>
      </div>
    );
  }

  // If no user is logged in, show Auth Screen
  if (!user) {
    return <AuthScreen />;
  }

  // If user is logged in but has no profile, show Setup
  if (view === 'setup') {
    return <SetupProfile onSave={handleSaveProfile} />;
  }

  // If viewing report
  if (view === 'preview' && selectedStudent && profile) {
    return (
      <ReportPreview 
        student={selectedStudent} 
        profile={profile} 
        onBack={() => {
          setSelectedStudent(null);
          setView('dashboard');
        }} 
      />
    );
  }

  // Dashboard View
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <Navbar 
        profile={profile} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
      />
      
      <main className="pb-12">
        {activeTab === 'input' ? (
          <StudentForm 
            onSubmit={handleAddStudent} 
            onCancel={() => setActiveTab('list')} 
          />
        ) : (
          <StudentList 
            students={students} 
            onDelete={handleDeleteStudent}
            onViewReport={(student) => {
              setSelectedStudent(student);
              setView('preview');
            }}
            onAddFirst={() => setActiveTab('input')}
          />
        )}
      </main>
    </div>
  );
};

export default App;
