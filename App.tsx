import React, { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import { 
  signInWithCustomToken, 
  onAuthStateChanged, 
  User as FirebaseUser,
  signOut
} from 'firebase/auth';
import { 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  onSnapshot
} from 'firebase/firestore';

import { auth, db, APP_ID } from './services/firebase';
import { Navbar } from './components/Navbar';
import { StudentList } from './components/StudentList';
import { StudentForm } from './components/StudentForm';
import { SetupProfile } from './components/SetupProfile';
import { ReportPreview } from './components/ReportPreview';
import { AuthScreen } from './components/AuthScreen';
import { Student, UserProfile, ViewState, DashboardTab } from './types';

// Global variable check for pre-authenticated token from some environments
declare global {
  interface Window {
    __initial_auth_token?: string;
  }
}

const App = () => {
  // State
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  
  // UI State
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<ViewState>('auth'); 
  const [activeTab, setActiveTab] = useState<DashboardTab>('list');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // --- Auth & Data Loading Effects ---

  useEffect(() => {
    const initAuth = async () => {
      try {
        if (window.__initial_auth_token) {
          // If the system provides a token, use it automatically
          await signInWithCustomToken(auth, window.__initial_auth_token);
        } else {
          // Otherwise, stop loading and wait for manual user login via AuthScreen
          setLoading(false);
        }
      } catch (error) {
        console.error("Auth error:", error);
        setLoading(false);
      }
    };

    initAuth();

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        setLoading(true); // User found, start loading profile
      } else {
        setLoading(false); // No user, stop loading to show AuthScreen
        setView('auth');
        setProfile(null);
        setStudents([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // Fetch Profile and Students when User exists
  useEffect(() => {
    if (!user) return;

    // 1. Profile Listener
    const profileRef = doc(db, 'artifacts', APP_ID, 'users', user.uid, 'data', 'profile');
    const unsubProfile = onSnapshot(profileRef, (docSnap) => {
      if (docSnap.exists()) {
        setProfile(docSnap.data() as UserProfile);
        if (view === 'auth' || view === 'setup') {
          setView('dashboard');
        }
      } else {
        setProfile(null);
        setView('setup');
      }
      setLoading(false);
    }, (err) => {
      console.error("Profile sync error:", err);
      setLoading(false);
    });

    // 2. Students Listener
    const studentsRef = collection(db, 'artifacts', APP_ID, 'users', user.uid, 'students');
    const unsubStudents = onSnapshot(studentsRef, (snapshot) => {
      const studentsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Student[];
      
      // Sort: Newest first
      studentsData.sort((a, b) => b.createdAt - a.createdAt);
      setStudents(studentsData);
    }, (err) => console.error("Students sync error:", err));

    return () => {
      unsubProfile();
      unsubStudents();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // --- Actions ---

  const handleSaveProfile = async (data: { name: string; school: string }) => {
    if (!user) return;
    try {
      await setDoc(doc(db, 'artifacts', APP_ID, 'users', user.uid, 'data', 'profile'), {
        ...data,
        joinedAt: Date.now()
      });
      // View update handled by snapshot listener
    } catch (error) {
      console.error("Error saving profile:", error);
      alert("Gagal menyimpan profil.");
    }
  };

  const handleAddStudent = async (data: Omit<Student, 'id' | 'createdAt'>) => {
    if (!user) return;
    try {
      const newDocRef = doc(collection(db, 'artifacts', APP_ID, 'users', user.uid, 'students'));
      await setDoc(newDocRef, {
        ...data,
        createdAt: Date.now()
      });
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
        await deleteDoc(doc(db, 'artifacts', APP_ID, 'users', user.uid, 'students', id));
      } catch (error) {
        console.error("Error deleting:", error);
      }
    }
  };

  const handleLogout = async () => {
    if (window.confirm("Keluar dari aplikasi?")) {
      await signOut(auth);
      setView('auth');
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