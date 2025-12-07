export interface UserProfile {
  name: string;
  school: string;
  joinedAt: number;
}

export type LearningStyle = 'Visual' | 'Auditori' | 'Kinestetik' | 'Reading/Writing';

export interface Student {
  id: string;
  nama: string;
  kelas: string;
  alamat: string;
  ayah: string;
  ibu: string;
  pekerjaanAyah: string;
  pekerjaanIbu: string;
  gayaBelajar: LearningStyle;
  bimbingan: string;
  createdAt: number;
}

export type ViewState = 'auth' | 'setup' | 'dashboard' | 'preview';
export type DashboardTab = 'list' | 'input';
