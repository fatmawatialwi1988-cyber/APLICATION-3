
// --- LOCAL STORAGE MOCK SERVICE ---
// Menggantikan Firebase sepenuhnya untuk penggunaan Offline / Tanpa API Key
// Data disimpan di browser pengguna.

export interface MockUser {
  uid: string;
  email: string;
}

const STORAGE_KEY_USER = 'guardian_app_active_user';
const STORAGE_PREFIX = 'guardian_data_';

// --- AUTH SERVICE ---

export const authService = {
  currentUser: null as MockUser | null,
  listeners: [] as ((user: MockUser | null) => void)[],

  init() {
    const saved = localStorage.getItem(STORAGE_KEY_USER);
    if (saved) {
      try {
        this.currentUser = JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse user", e);
        this.currentUser = null;
      }
    }
    // Notify listeners immediately is not needed here as they haven't subscribed yet
  },

  onAuthStateChanged(callback: (user: MockUser | null) => void) {
    this.listeners.push(callback);
    // Panggil callback segera dengan state saat ini
    setTimeout(() => callback(this.currentUser), 0);
    
    // Return unsubscribe function
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  },

  notify() {
    this.listeners.forEach(l => l(this.currentUser));
  },

  async login(email: string) {
    // Simulasi delay jaringan
    await new Promise(r => setTimeout(r, 600));
    
    // Buat UID sederhana dari email (base64) untuk keunikan data
    const uid = btoa(email.toLowerCase());
    
    this.currentUser = { uid, email };
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(this.currentUser));
    this.notify();
    return this.currentUser;
  },

  async logout() {
    await new Promise(r => setTimeout(r, 300));
    this.currentUser = null;
    localStorage.removeItem(STORAGE_KEY_USER);
    this.notify();
  }
};

// --- DATABASE SERVICE ---

export const dbService = {
  
  // Helper: Ambil seluruh data user
  _getData(uid: string) {
    const raw = localStorage.getItem(STORAGE_PREFIX + uid);
    return raw ? JSON.parse(raw) : { profile: null, students: [] };
  },

  // Helper: Simpan seluruh data user
  _saveData(uid: string, data: any) {
    localStorage.setItem(STORAGE_PREFIX + uid, JSON.stringify(data));
  },

  // Profile
  async getProfile(uid: string) {
    const data = this._getData(uid);
    return data.profile;
  },

  async saveProfile(uid: string, profileData: any) {
    const data = this._getData(uid);
    data.profile = { ...profileData, joinedAt: Date.now() };
    this._saveData(uid, data);
    return data.profile;
  },

  // Students
  // Simulasi real-time listener dengan polling interval sederhana atau callback langsung
  subscribeStudents(uid: string, callback: (students: any[]) => void) {
    // 1. Initial Load
    const load = () => {
      const data = this._getData(uid);
      // Sort by createdAt desc
      const sorted = (data.students || []).sort((a: any, b: any) => b.createdAt - a.createdAt);
      callback(sorted);
    };

    load();

    // Untuk kesederhanaan di mode mock ini, kita akan me-refresh data 
    // setiap kali ada operasi 'write' melalui event listener custom window
    const handleStorageUpdate = () => load();
    
    window.addEventListener('guardian_storage_update', handleStorageUpdate);

    return () => {
      window.removeEventListener('guardian_storage_update', handleStorageUpdate);
    };
  },

  async addStudent(uid: string, studentData: any) {
    const data = this._getData(uid);
    const newStudent = {
      id: 'stu_' + Date.now() + Math.random().toString(36).substr(2, 9),
      ...studentData,
      createdAt: Date.now()
    };
    
    if (!data.students) data.students = [];
    data.students.push(newStudent);
    
    this._saveData(uid, data);
    window.dispatchEvent(new Event('guardian_storage_update'));
  },

  async deleteStudent(uid: string, studentId: string) {
    const data = this._getData(uid);
    if (data.students) {
      data.students = data.students.filter((s: any) => s.id !== studentId);
      this._saveData(uid, data);
      window.dispatchEvent(new Event('guardian_storage_update'));
    }
  }
};

// Initialize Auth
authService.init();
