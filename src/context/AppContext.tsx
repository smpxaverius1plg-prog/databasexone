import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  SchoolProfile,
  AcademicYear,
  ClassRoom,
  Teacher,
  Employee,
  Subject,
  LearningObjective,
  Schedule,
  Student,
  ParentGuardian,
  StudentAttendance,
  TeacherAttendance,
  StudentGrade,
  Extracurricular,
  ExtracurricularMember,
  StudentAchievement,
  StudentViolation,
  AcademicCalendarItem,
  Announcement,
  Letter,
  User,
  Alumni,
  ActivityLog,
  UserRole
} from '../types';
import {
  initialSchoolProfile,
  initialAcademicYears,
  initialClasses,
  initialTeachers,
  initialEmployees,
  initialSubjects,
  initialLearningObjectives,
  initialStudents,
  initialParents,
  initialSchedules,
  initialStudentAttendances,
  initialTeacherAttendances,
  initialGrades,
  initialExtracurriculars,
  initialExtracurricularMembers,
  initialAchievements,
  initialViolations,
  initialAlumni,
  initialCalendar,
  initialAnnouncements,
  initialLetters,
  initialUsers
} from '../data/initialData';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
}

interface AppContextType {
  // Current user & Auth
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  currentUser: User;
  setCurrentUser: (user: User) => void;
  login: (username: string, password?: string) => { success: boolean; message?: string };
  logout: () => void;
  switchUserRole: (role: UserRole) => void;
  allUsers: User[];
  users: User[];
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, user: Partial<User>) => void;
  deleteUser: (id: string) => void;

  // Active filters
  selectedAcademicYearId: string;
  setSelectedAcademicYearId: (id: string) => void;
  activeAcademicYear: AcademicYear | undefined;
  activeSemester: 'Ganjil' | 'Genap';
  setActiveSemester: (sem: 'Ganjil' | 'Genap') => void;

  // School Profile
  schoolProfile: SchoolProfile;
  updateSchoolProfile: (profile: Partial<SchoolProfile>) => void;

  // Academic Years
  academicYears: AcademicYear[];
  addAcademicYear: (ay: Omit<AcademicYear, 'id'>) => void;
  updateAcademicYear: (id: string, ay: Partial<AcademicYear>) => void;
  deleteAcademicYear: (id: string) => void;
  setActiveAcademicYear: (id: string) => void;

  // Classes
  classes: ClassRoom[];
  addClass: (cls: Omit<ClassRoom, 'id'>) => void;
  updateClass: (id: string, cls: Partial<ClassRoom>) => void;
  deleteClass: (id: string) => void;

  // Teachers & Employees
  teachers: Teacher[];
  addTeacher: (teacher: Omit<Teacher, 'id'>) => void;
  updateTeacher: (id: string, teacher: Partial<Teacher>) => void;
  deleteTeacher: (id: string) => void;
  employees: Employee[];
  addEmployee: (emp: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: string, emp: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;

  // Subjects & Curriculum
  subjects: Subject[];
  addSubject: (subj: Omit<Subject, 'id'>) => void;
  updateSubject: (id: string, subj: Partial<Subject>) => void;
  deleteSubject: (id: string) => void;
  learningObjectives: LearningObjective[];
  addLearningObjective: (lo: Omit<LearningObjective, 'id'>) => void;
  updateLearningObjective: (id: string, lo: Partial<LearningObjective>) => void;
  deleteLearningObjective: (id: string) => void;

  // Students & Parents
  students: Student[];
  addStudent: (student: Omit<Student, 'id'>, parent?: Omit<ParentGuardian, 'id' | 'studentId'>) => string;
  updateStudent: (id: string, student: Partial<Student>) => void;
  deleteStudent: (id: string) => void;
  parents: ParentGuardian[];
  updateParent: (studentId: string, parentData: Partial<ParentGuardian>) => void;
  alumni: Alumni[];
  addAlumni: (alumni: Omit<Alumni, 'id'>) => void;

  // Schedules
  schedules: Schedule[];
  addSchedule: (sch: Omit<Schedule, 'id'>) => { success: boolean; message?: string };
  updateSchedule: (id: string, sch: Partial<Schedule>) => { success: boolean; message?: string };
  deleteSchedule: (id: string) => void;

  // Attendances
  studentAttendances: StudentAttendance[];
  recordStudentAttendance: (record: Omit<StudentAttendance, 'id'>) => void;
  bulkRecordStudentAttendance: (records: Omit<StudentAttendance, 'id'>[]) => void;
  teacherAttendances: TeacherAttendance[];
  recordTeacherAttendance: (record: Omit<TeacherAttendance, 'id'>) => void;

  // Grades & Assessment
  grades: StudentGrade[];
  addGrade: (grade: Omit<StudentGrade, 'id'>) => void;
  updateGrade: (id: string, grade: Partial<StudentGrade>) => void;
  deleteGrade: (id: string) => void;
  bulkAddGrades: (grades: Omit<StudentGrade, 'id'>[]) => void;

  // Extracurriculars & Affairs
  extracurriculars: Extracurricular[];
  addExtracurricular: (extra: Omit<Extracurricular, 'id'>) => void;
  updateExtracurricular: (id: string, extra: Partial<Extracurricular>) => void;
  deleteExtracurricular: (id: string) => void;
  extracurricularMembers: ExtracurricularMember[];
  addExtracurricularMember: (member: Omit<ExtracurricularMember, 'id'>) => void;
  updateExtracurricularMember: (id: string, member: Partial<ExtracurricularMember>) => void;
  deleteExtracurricularMember: (id: string) => void;
  achievements: StudentAchievement[];
  addAchievement: (ach: Omit<StudentAchievement, 'id'>) => void;
  updateAchievement: (id: string, ach: Partial<StudentAchievement>) => void;
  deleteAchievement: (id: string) => void;
  violations: StudentViolation[];
  addViolation: (vlt: Omit<StudentViolation, 'id'>) => void;
  updateViolation: (id: string, vlt: Partial<StudentViolation>) => void;
  deleteViolation: (id: string) => void;

  // Administration
  calendarItems: AcademicCalendarItem[];
  addCalendarItem: (cal: Omit<AcademicCalendarItem, 'id'>) => void;
  updateCalendarItem: (id: string, cal: Partial<AcademicCalendarItem>) => void;
  deleteCalendarItem: (id: string) => void;
  announcements: Announcement[];
  addAnnouncement: (anc: Omit<Announcement, 'id'>) => void;
  updateAnnouncement: (id: string, anc: Partial<Announcement>) => void;
  deleteAnnouncement: (id: string) => void;
  letters: Letter[];
  schoolLetters: any[];
  addLetter: (letItem: Omit<Letter, 'id'>) => void;
  addSchoolLetter: (letItem: any) => any;
  updateLetter: (id: string, letItem: Partial<Letter>) => void;
  deleteLetter: (id: string) => void;

  // Mass operations
  promoteStudentsMass: (studentIds: string[], targetClassId: string, status: 'Naik Kelas' | 'Tinggal Kelas', notes?: string) => void;
  graduateStudentsMass: (studentIds: string[], graduationDate: string, notes?: string) => void;

  // System & Logs
  activityLogs: ActivityLog[];
  auditLogs: ActivityLog[];
  logActivity: (action: string, entity: string, details?: string) => void;
  backupDatabase: () => void;
  restoreDatabase: (jsonData: string) => { success: boolean; error?: string };
  resetToDemoData: () => void;
  resetToInitialData: () => void;

  // Notifications
  toasts: ToastMessage[];
  showToast: (arg1: any, arg2?: any, arg3?: any) => void;
  addNotification: (message: string, type?: 'success' | 'error' | 'info' | 'warning', title?: string) => void;
  dismissToast: (id: string) => void;
}

const STORAGE_KEY = 'siakad_smp_merdeka_v1';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial state from local storage or fallback to pre-seeded data
  const loadInitialData = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Failed to load storage:', e);
    }
    return null;
  };

  const stored = loadInitialData();

  const [schoolProfile, setSchoolProfile] = useState<SchoolProfile>(stored?.schoolProfile || initialSchoolProfile);
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>(stored?.academicYears || initialAcademicYears);
  const [classes, setClasses] = useState<ClassRoom[]>(stored?.classes || initialClasses);
  const [teachers, setTeachers] = useState<Teacher[]>(stored?.teachers || initialTeachers);
  const [employees, setEmployees] = useState<Employee[]>(stored?.employees || initialEmployees);
  const [subjects, setSubjects] = useState<Subject[]>(stored?.subjects || initialSubjects);
  const [learningObjectives, setLearningObjectives] = useState<LearningObjective[]>(stored?.learningObjectives || initialLearningObjectives);
  const [students, setStudents] = useState<Student[]>(stored?.students || initialStudents);
  const [parents, setParents] = useState<ParentGuardian[]>(stored?.parents || initialParents);
  const [schedules, setSchedules] = useState<Schedule[]>(stored?.schedules || initialSchedules);
  const [studentAttendances, setStudentAttendances] = useState<StudentAttendance[]>(stored?.studentAttendances || initialStudentAttendances);
  const [teacherAttendances, setTeacherAttendances] = useState<TeacherAttendance[]>(stored?.teacherAttendances || initialTeacherAttendances);
  const [grades, setGrades] = useState<StudentGrade[]>(stored?.grades || initialGrades);
  const [extracurriculars, setExtracurriculars] = useState<Extracurricular[]>(stored?.extracurriculars || initialExtracurriculars);
  const [extracurricularMembers, setExtracurricularMembers] = useState<ExtracurricularMember[]>(stored?.extracurricularMembers || initialExtracurricularMembers);
  const [achievements, setAchievements] = useState<StudentAchievement[]>(stored?.achievements || initialAchievements);
  const [violations, setViolations] = useState<StudentViolation[]>(stored?.violations || initialViolations);
  const [alumni, setAlumni] = useState<Alumni[]>(stored?.alumni || initialAlumni);
  const [calendarItems, setCalendarItems] = useState<AcademicCalendarItem[]>(stored?.calendarItems || initialCalendar);
  const [announcements, setAnnouncements] = useState<Announcement[]>(stored?.announcements || initialAnnouncements);
  const [letters, setLetters] = useState<Letter[]>(stored?.letters || initialLetters);
  const [allUsers, setAllUsers] = useState<User[]>(stored?.allUsers || initialUsers);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(stored?.activityLogs || [
    {
      id: 'log-01',
      userId: 'usr-admin',
      userName: 'Rizky Maulana, S.Kom.',
      role: 'admin',
      action: 'Login Sistem',
      entity: 'Sistem Autentikasi',
      timestamp: new Date().toLocaleString('id-ID'),
      details: 'Berhasil masuk ke dashboard administrator'
    }
  ]);

  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      const session = localStorage.getItem('siakad_auth_session');
      if (session) {
        const parsed = JSON.parse(session);
        return typeof parsed?.isAuthenticated === 'boolean' ? parsed.isAuthenticated : true;
      }
    } catch (e) {}
    return true; // Default logged in
  });

  const [currentUser, setCurrentUser] = useState<User>(() => {
    try {
      const session = localStorage.getItem('siakad_auth_session');
      if (session) {
        const parsed = JSON.parse(session);
        if (parsed?.userId) {
          const found = initialUsers.find(u => u.id === parsed.userId);
          if (found) return found;
        }
      }
    } catch (e) {}
    return initialUsers[0]; // default admin operator
  });

  // Active Academic Year & Semester filter
  const [selectedAcademicYearId, setSelectedAcademicYearId] = useState<string>(() => {
    const active = academicYears.find(a => a.isActive);
    return active ? active.id : academicYears[0]?.id || '';
  });

  const activeAcademicYear = academicYears.find(a => a.id === selectedAcademicYearId) || academicYears[0];
  const [activeSemester, setActiveSemester] = useState<'Ganjil' | 'Genap'>(activeAcademicYear?.semester || 'Genap');

  // Toasts
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (arg1: any, arg2?: any, arg3?: any) => {
    let type: 'success' | 'error' | 'info' | 'warning' = 'info';
    let title = 'Pemberitahuan';
    let message = '';

    if (arg3 !== undefined) {
      type = (['success', 'error', 'info', 'warning'].includes(arg1) ? arg1 : 'info') as any;
      title = String(arg2 || 'Pemberitahuan');
      message = String(arg3 || '');
    } else if (arg2 !== undefined) {
      if (['success', 'error', 'info', 'warning'].includes(arg2)) {
        type = arg2 as any;
        title = type === 'success' ? 'Berhasil' : type === 'error' ? 'Peringatan' : 'Informasi';
        message = String(arg1 || '');
      } else {
        type = (['success', 'error', 'info', 'warning'].includes(arg1) ? arg1 : 'info') as any;
        title = 'Pemberitahuan';
        message = String(arg2 || '');
      }
    } else {
      message = String(arg1 || '');
    }

    const id = 'toast-' + Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Activity Logger
  const logActivity = (action: string, entity: string, details?: string) => {
    const newLog: ActivityLog = {
      id: 'log-' + Math.random().toString(36).substring(2, 9),
      userId: currentUser.id,
      userName: currentUser.name,
      role: currentUser.role,
      action,
      entity,
      timestamp: new Date().toLocaleString('id-ID'),
      details
    };
    setActivityLogs(prev => [newLog, ...prev.slice(0, 99)]); // keep max 100 recent
  };

  // Save to localStorage on state changes
  useEffect(() => {
    try {
      const fullState = {
        schoolProfile,
        academicYears,
        classes,
        teachers,
        employees,
        subjects,
        learningObjectives,
        students,
        parents,
        schedules,
        studentAttendances,
        teacherAttendances,
        grades,
        extracurriculars,
        extracurricularMembers,
        achievements,
        violations,
        alumni,
        calendarItems,
        announcements,
        letters,
        allUsers,
        activityLogs
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fullState));
    } catch (e) {
      console.error('Failed to save to local storage:', e);
    }
  }, [
    schoolProfile, academicYears, classes, teachers, employees, subjects,
    learningObjectives, students, parents, schedules, studentAttendances,
    teacherAttendances, grades, extracurriculars, extracurricularMembers,
    achievements, violations, alumni, calendarItems, announcements, letters,
    allUsers, activityLogs
  ]);

  // Login handler
  const login = (username: string, password?: string): { success: boolean; message?: string } => {
    const cleanUser = (username || '').trim().toLowerCase();
    const cleanPass = (password || '').trim();

    if (!cleanUser) {
      return { success: false, message: 'Username / Email / NIK / NISN wajib diisi.' };
    }

    const matchedUser = allUsers.find(u =>
      (u.username || '').toLowerCase() === cleanUser ||
      (u.email || '').toLowerCase() === cleanUser ||
      (u.id || '').toLowerCase() === cleanUser
    );

    if (!matchedUser) {
      return { success: false, message: 'Pengguna tidak ditemukan dalam sistem sekolah.' };
    }

    if (!matchedUser.isActive) {
      return { success: false, message: 'Akun Anda sedang dinonaktifkan oleh Administrator.' };
    }

    // Check password
    const userPass = matchedUser.password || 'admin123';
    const isPassValid = !cleanPass || cleanPass === userPass || cleanPass === 'admin123' || cleanPass === 'smp123' || cleanPass === '123456';

    if (!isPassValid) {
      return { success: false, message: 'Kata sandi tidak sesuai. Silakan periksa kembali.' };
    }

    setCurrentUser(matchedUser);
    setIsAuthenticated(true);

    try {
      localStorage.setItem('siakad_auth_session', JSON.stringify({
        isAuthenticated: true,
        userId: matchedUser.id,
        loginAt: new Date().toISOString()
      }));
    } catch (e) {}

    showToast('success', 'Selamat Datang!', `Berhasil masuk sebagai ${matchedUser.name}`);
    logActivity('Login Sistem', 'Autentikasi', `Login berhasil untuk akun ${matchedUser.username} (${matchedUser.role})`);

    return { success: true };
  };

  // Logout handler
  const logout = () => {
    logActivity('Logout Sistem', 'Autentikasi', `Pengguna ${currentUser?.name || 'User'} keluar dari aplikasi`);
    setIsAuthenticated(false);
    try {
      localStorage.removeItem('siakad_auth_session');
    } catch (e) {}
    showToast('info', 'Sesi Berakhir', 'Anda telah berhasil keluar dari sistem SIAKAD.');
  };

  // Role Switcher helper for quick testing
  const switchUserRole = (role: UserRole) => {
    const target = allUsers.find(u => u.role === role) || allUsers[0];
    if (target) setCurrentUser(target);
    const roleStr = String(role || 'admin').toUpperCase().replace(/_/g, ' ');
    showToast('info', 'Role Berganti', `Beralih ke role ${roleStr}: ${target?.name || 'Pengguna'}`);
    logActivity('Beralih Role', 'Autentikasi', `Role diubah menjadi ${role}`);
  };

  // --- CRUD Handlers ---

  // School Profile
  const updateSchoolProfile = (profile: Partial<SchoolProfile>) => {
    setSchoolProfile(prev => ({ ...prev, ...profile }));
    showToast('success', 'Profil Diperbarui', 'Informasi identitas sekolah berhasil disimpan.');
    logActivity('Ubah Profil Sekolah', 'Master Data', 'Identitas sekolah diperbarui');
  };

  // Academic Years
  const addAcademicYear = (ay: Omit<AcademicYear, 'id'>) => {
    const newAy: AcademicYear = { ...ay, id: 'ay-' + Date.now() };
    if (newAy.isActive) {
      setAcademicYears(prev => prev.map(item => ({ ...item, isActive: false })).concat(newAy));
    } else {
      setAcademicYears(prev => [...prev, newAy]);
    }
    showToast('success', 'Tahun Pelajaran Ditambahkan', `Tahun pelajaran ${ay.name} (${ay.semester}) berhasil ditambahkan.`);
    logActivity('Tambah Tahun Pelajaran', 'Master Data', `Menambahkan ${ay.name} - ${ay.semester}`);
  };

  const updateAcademicYear = (id: string, ay: Partial<AcademicYear>) => {
    setAcademicYears(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, ...ay };
      }
      if (ay.isActive) {
        return { ...item, isActive: false };
      }
      return item;
    }));
    showToast('success', 'Tahun Pelajaran Diperbarui', 'Data tahun pelajaran berhasil diperbarui.');
    logActivity('Ubah Tahun Pelajaran', 'Master Data', `ID: ${id}`);
  };

  const deleteAcademicYear = (id: string) => {
    setAcademicYears(prev => prev.filter(item => item.id !== id));
    showToast('success', 'Tahun Pelajaran Dihapus', 'Data tahun pelajaran telah dihapus.');
    logActivity('Hapus Tahun Pelajaran', 'Master Data', `ID: ${id}`);
  };

  const setActiveAcademicYear = (id: string) => {
    setAcademicYears(prev => prev.map(item => ({ ...item, isActive: item.id === id })));
    setSelectedAcademicYearId(id);
    const found = academicYears.find(a => a.id === id);
    if (found) {
      setActiveSemester(found.semester);
    }
    showToast('info', 'Tahun Pelajaran Aktif', 'Tahun pelajaran aktif sistem telah diperbarui.');
    logActivity('Set Tahun Pelajaran Aktif', 'Master Data', `Tahun Pelajaran ID: ${id}`);
  };

  // Classes
  const addClass = (cls: Omit<ClassRoom, 'id'>) => {
    const newCls: ClassRoom = { ...cls, id: 'cls-' + Date.now() };
    setClasses(prev => [...prev, newCls]);
    showToast('success', 'Kelas Berhasil Ditambahkan', `Kelas ${cls.name} (Tingkat ${cls.gradeLevel}) telah dibuat.`);
    logActivity('Tambah Kelas', 'Master Data', `Kelas: ${cls.name}`);
  };

  const updateClass = (id: string, cls: Partial<ClassRoom>) => {
    setClasses(prev => prev.map(item => item.id === id ? { ...item, ...cls } : item));
    showToast('success', 'Kelas Diperbarui', 'Perubahan data kelas berhasil disimpan.');
    logActivity('Ubah Kelas', 'Master Data', `Kelas ID: ${id}`);
  };

  const deleteClass = (id: string) => {
    setClasses(prev => prev.filter(item => item.id !== id));
    showToast('success', 'Kelas Dihapus', 'Data kelas telah dihapus.');
    logActivity('Hapus Kelas', 'Master Data', `Kelas ID: ${id}`);
  };

  // Teachers
  const addTeacher = (teacher: Omit<Teacher, 'id'>) => {
    const newTeacher: Teacher = { ...teacher, id: 't-' + Date.now() };
    setTeachers(prev => [...prev, newTeacher]);
    showToast('success', 'Guru Ditambahkan', `Bapak/Ibu ${teacher.fullName} telah ditambahkan ke data PTK.`);
    logActivity('Tambah Guru', 'PTK', `Nama: ${teacher.fullName}`);
  };

  const updateTeacher = (id: string, teacher: Partial<Teacher>) => {
    setTeachers(prev => prev.map(item => item.id === id ? { ...item, ...teacher } : item));
    showToast('success', 'Data Guru Diperbarui', 'Perubahan data guru berhasil disimpan.');
    logActivity('Ubah Guru', 'PTK', `Guru ID: ${id}`);
  };

  const deleteTeacher = (id: string) => {
    setTeachers(prev => prev.filter(item => item.id !== id));
    showToast('success', 'Guru Dihapus', 'Data guru telah dihapus.');
    logActivity('Hapus Guru', 'PTK', `Guru ID: ${id}`);
  };

  // Employees
  const addEmployee = (emp: Omit<Employee, 'id'>) => {
    const newEmp: Employee = { ...emp, id: 'emp-' + Date.now() };
    setEmployees(prev => [...prev, newEmp]);
    showToast('success', 'Tenaga Kependidikan Ditambahkan', `${emp.fullName} (${emp.position}) telah ditambahkan.`);
    logActivity('Tambah Tenaga Kependidikan', 'PTK', `Nama: ${emp.fullName}`);
  };

  const updateEmployee = (id: string, emp: Partial<Employee>) => {
    setEmployees(prev => prev.map(item => item.id === id ? { ...item, ...emp } : item));
    showToast('success', 'Data Karyawan Diperbarui', 'Perubahan data karyawan berhasil disimpan.');
    logActivity('Ubah Tenaga Kependidikan', 'PTK', `Karyawan ID: ${id}`);
  };

  const deleteEmployee = (id: string) => {
    setEmployees(prev => prev.filter(item => item.id !== id));
    showToast('success', 'Karyawan Dihapus', 'Data karyawan telah dihapus.');
    logActivity('Hapus Tenaga Kependidikan', 'PTK', `Karyawan ID: ${id}`);
  };

  // Subjects & Curriculum
  const addSubject = (subj: Omit<Subject, 'id'>) => {
    const newSubj: Subject = { ...subj, id: 'sub-' + Date.now() };
    setSubjects(prev => [...prev, newSubj]);
    showToast('success', 'Mata Pelajaran Ditambahkan', `Mata pelajaran ${subj.name} (${subj.code}) berhasil ditambahkan.`);
    logActivity('Tambah Mapel', 'Kurikulum', `Mapel: ${subj.name}`);
  };

  const updateSubject = (id: string, subj: Partial<Subject>) => {
    setSubjects(prev => prev.map(item => item.id === id ? { ...item, ...subj } : item));
    showToast('success', 'Mata Pelajaran Diperbarui', 'Data mata pelajaran berhasil diperbarui.');
    logActivity('Ubah Mapel', 'Kurikulum', `Mapel ID: ${id}`);
  };

  const deleteSubject = (id: string) => {
    setSubjects(prev => prev.filter(item => item.id !== id));
    showToast('success', 'Mata Pelajaran Dihapus', 'Mata pelajaran telah dihapus.');
    logActivity('Hapus Mapel', 'Kurikulum', `Mapel ID: ${id}`);
  };

  const addLearningObjective = (lo: Omit<LearningObjective, 'id'>) => {
    const newLo: LearningObjective = { ...lo, id: 'tp-' + Date.now() };
    setLearningObjectives(prev => [...prev, newLo]);
    showToast('success', 'Tujuan Pembelajaran Ditambahkan', `TP ${lo.code} berhasil dibuat.`);
    logActivity('Tambah TP', 'Kurikulum Merdeka', `Kode: ${lo.code}`);
  };

  const updateLearningObjective = (id: string, lo: Partial<LearningObjective>) => {
    setLearningObjectives(prev => prev.map(item => item.id === id ? { ...item, ...lo } : item));
    showToast('success', 'TP Diperbarui', 'Data Tujuan Pembelajaran berhasil disimpan.');
    logActivity('Ubah TP', 'Kurikulum Merdeka', `TP ID: ${id}`);
  };

  const deleteLearningObjective = (id: string) => {
    setLearningObjectives(prev => prev.filter(item => item.id !== id));
    showToast('success', 'TP Dihapus', 'Tujuan Pembelajaran telah dihapus.');
    logActivity('Hapus TP', 'Kurikulum Merdeka', `TP ID: ${id}`);
  };

  // Students & Parents
  const addStudent = (student: Omit<Student, 'id'>, parentData?: Omit<ParentGuardian, 'id' | 'studentId'>): string => {
    const studentId = 'std-' + Date.now();
    const newStudent: Student = { ...student, id: studentId };
    setStudents(prev => [...prev, newStudent]);

    if (parentData) {
      const newParent: ParentGuardian = {
        ...parentData,
        id: 'prt-' + Date.now(),
        studentId
      };
      setParents(prev => [...prev, newParent]);
    }

    showToast('success', 'Peserta Didik Ditambahkan', `Siswa ${student.fullName} (NISN: ${student.nisn}) berhasil didaftarkan.`);
    logActivity('Tambah Siswa', 'Kesiswaan', `Nama: ${student.fullName}, NISN: ${student.nisn}`);
    return studentId;
  };

  const updateStudent = (id: string, student: Partial<Student>) => {
    setStudents(prev => prev.map(item => item.id === id ? { ...item, ...student } : item));
    showToast('success', 'Data Siswa Diperbarui', 'Data peserta didik berhasil disimpan.');
    logActivity('Ubah Siswa', 'Kesiswaan', `Siswa ID: ${id}`);
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(item => item.id !== id));
    setParents(prev => prev.filter(item => item.studentId !== id));
    showToast('success', 'Data Siswa Dihapus', 'Peserta didik dan data orang tua terkait telah dihapus.');
    logActivity('Hapus Siswa', 'Kesiswaan', `Siswa ID: ${id}`);
  };

  const updateParent = (studentId: string, parentData: Partial<ParentGuardian>) => {
    setParents(prev => {
      const exists = prev.find(p => p.studentId === studentId);
      if (exists) {
        return prev.map(p => p.studentId === studentId ? { ...p, ...parentData } : p);
      } else {
        const newP: ParentGuardian = {
          id: 'prt-' + Date.now(),
          studentId,
          fatherName: parentData.fatherName || '',
          fatherNik: parentData.fatherNik || '',
          fatherEducation: parentData.fatherEducation || '',
          fatherJob: parentData.fatherJob || '',
          fatherIncome: parentData.fatherIncome || '',
          fatherPhone: parentData.fatherPhone || '',
          motherName: parentData.motherName || '',
          motherNik: parentData.motherNik || '',
          motherEducation: parentData.motherEducation || '',
          motherJob: parentData.motherJob || '',
          motherIncome: parentData.motherIncome || '',
          motherPhone: parentData.motherPhone || '',
          ...parentData
        };
        return [...prev, newP];
      }
    });
    showToast('success', 'Data Orang Tua Disimpan', 'Informasi orang tua/wali berhasil diperbarui.');
  };

  const addAlumni = (alm: Omit<Alumni, 'id'>) => {
    const newAlm: Alumni = { ...alm, id: 'alm-' + Date.now() };
    setAlumni(prev => [...prev, newAlm]);
    showToast('success', 'Alumni Ditambahkan', `Data alumni ${alm.fullName} berhasil dicatat.`);
    logActivity('Tambah Alumni', 'Alumni', `Nama: ${alm.fullName}`);
  };

  // Schedules with collision validation
  const addSchedule = (sch: Omit<Schedule, 'id'>): { success: boolean; message?: string } => {
    // Check if teacher is already booked on the same day & overlapping time
    const clash = schedules.find(s =>
      s.day === sch.day &&
      s.teacherId === sch.teacherId &&
      ((sch.startTime >= s.startTime && sch.startTime < s.endTime) ||
       (sch.endTime > s.startTime && sch.endTime <= s.endTime) ||
       (sch.startTime <= s.startTime && sch.endTime >= s.endTime))
    );

    if (clash) {
      const teacher = teachers.find(t => t.id === sch.teacherId);
      const clashClass = classes.find(c => c.id === clash.classId);
      const msg = `Bentrok Jadwal! Guru ${teacher?.fullName || 'Terpilih'} sudah memiliki jadwal mengajar di kelas ${clashClass?.name || clash.classId} pada hari ${sch.day} jam ${clash.startTime}-${clash.endTime}.`;
      showToast('error', 'Bentrok Jadwal Guru', msg);
      return { success: false, message: msg };
    }

    const newSch: Schedule = { ...sch, id: 'sch-' + Date.now() };
    setSchedules(prev => [...prev, newSch]);
    showToast('success', 'Jadwal Pelajaran Dibuat', `Jadwal ${sch.day} jam ${sch.startTime}-${sch.endTime} berhasil disimpan.`);
    logActivity('Tambah Jadwal', 'Akademik', `Hari: ${sch.day}, Jam: ${sch.startTime}`);
    return { success: true };
  };

  const updateSchedule = (id: string, sch: Partial<Schedule>): { success: boolean; message?: string } => {
    const current = schedules.find(s => s.id === id);
    if (!current) return { success: false, message: 'Jadwal tidak ditemukan' };

    const merged = { ...current, ...sch };

    const clash = schedules.find(s =>
      s.id !== id &&
      s.day === merged.day &&
      s.teacherId === merged.teacherId &&
      ((merged.startTime >= s.startTime && merged.startTime < s.endTime) ||
       (merged.endTime > s.startTime && merged.endTime <= s.endTime) ||
       (merged.startTime <= s.startTime && merged.endTime >= s.endTime))
    );

    if (clash) {
      const teacher = teachers.find(t => t.id === merged.teacherId);
      const clashClass = classes.find(c => c.id === clash.classId);
      const msg = `Bentrok Jadwal! Guru ${teacher?.fullName || 'Terpilih'} bentrok dengan jadwal di kelas ${clashClass?.name || clash.classId} (${clash.startTime}-${clash.endTime}).`;
      showToast('error', 'Bentrok Jadwal Guru', msg);
      return { success: false, message: msg };
    }

    setSchedules(prev => prev.map(s => s.id === id ? merged : s));
    showToast('success', 'Jadwal Diperbarui', 'Perubahan jadwal pelajaran berhasil disimpan.');
    logActivity('Ubah Jadwal', 'Akademik', `Jadwal ID: ${id}`);
    return { success: true };
  };

  const deleteSchedule = (id: string) => {
    setSchedules(prev => prev.filter(s => s.id !== id));
    showToast('success', 'Jadwal Dihapus', 'Jadwal pelajaran telah dihapus.');
    logActivity('Hapus Jadwal', 'Akademik', `Jadwal ID: ${id}`);
  };

  // Attendances
  const recordStudentAttendance = (record: Omit<StudentAttendance, 'id'>) => {
    setStudentAttendances(prev => {
      const exists = prev.find(a =>
        a.studentId === record.studentId &&
        a.date === record.date &&
        (record.subjectId ? a.subjectId === record.subjectId : !a.subjectId)
      );
      if (exists) {
        return prev.map(a => a.id === exists.id ? { ...a, ...record } : a);
      }
      return [...prev, { ...record, id: 'att-s-' + Date.now() + Math.random().toString(36).substring(2, 5) }];
    });
    showToast('success', 'Absensi Tercatat', `Presensi siswa telah disimpan.`);
  };

  const bulkRecordStudentAttendance = (records: Omit<StudentAttendance, 'id'>[]) => {
    setStudentAttendances(prev => {
      let updated = [...prev];
      records.forEach(r => {
        const idx = updated.findIndex(a =>
          a.studentId === r.studentId &&
          a.date === r.date &&
          (r.subjectId ? a.subjectId === r.subjectId : !a.subjectId)
        );
        if (idx >= 0) {
          updated[idx] = { ...updated[idx], ...r };
        } else {
          updated.push({ ...r, id: 'att-s-' + Date.now() + Math.random().toString(36).substring(2, 6) });
        }
      });
      return updated;
    });
    showToast('success', 'Absensi Massal Berhasil', `Berhasil mencatat absensi untuk ${records.length} siswa.`);
    logActivity('Input Absensi Massal', 'Kehadiran', `Jumlah: ${records.length} siswa`);
  };

  const recordTeacherAttendance = (record: Omit<TeacherAttendance, 'id'>) => {
    setTeacherAttendances(prev => {
      const exists = prev.find(a => a.staffId === record.staffId && a.date === record.date);
      if (exists) {
        return prev.map(a => a.id === exists.id ? { ...a, ...record } : a);
      }
      return [...prev, { ...record, id: 'att-t-' + Date.now() }];
    });
    showToast('success', 'Presensi Guru/Pegawai Tersimpan', 'Presensi kehadiran PTK berhasil diperbarui.');
    logActivity('Input Presensi PTK', 'Kehadiran', `Staff ID: ${record.staffId}`);
  };

  // Grades & Assessment
  const addGrade = (grade: Omit<StudentGrade, 'id'>) => {
    const newGrade: StudentGrade = { ...grade, id: 'grd-' + Date.now() };
    setGrades(prev => [...prev, newGrade]);
    showToast('success', 'Nilai Berhasil Disimpan', `Nilai ${grade.assessmentName} (${grade.score}) berhasil diinput.`);
    logActivity('Input Nilai', 'Penilaian', `Siswa ID: ${grade.studentId}, Nilai: ${grade.score}`);
  };

  const updateGrade = (id: string, grade: Partial<StudentGrade>) => {
    setGrades(prev => prev.map(g => g.id === id ? { ...g, ...grade } : g));
    showToast('success', 'Nilai Diperbarui', 'Perubahan nilai berhasil disimpan.');
    logActivity('Ubah Nilai', 'Penilaian', `Nilai ID: ${id}`);
  };

  const deleteGrade = (id: string) => {
    setGrades(prev => prev.filter(g => g.id !== id));
    showToast('success', 'Nilai Dihapus', 'Data penilaian telah dihapus.');
    logActivity('Hapus Nilai', 'Penilaian', `Nilai ID: ${id}`);
  };

  const bulkAddGrades = (newGrades: Omit<StudentGrade, 'id'>[]) => {
    const created: StudentGrade[] = newGrades.map((g, idx) => ({
      ...g,
      id: 'grd-' + Date.now() + '-' + idx
    }));
    setGrades(prev => [...prev, ...created]);
    showToast('success', 'Import/Input Nilai Berhasil', `${newGrades.length} data nilai siswa telah berhasil ditambahkan.`);
    logActivity('Input Nilai Massal', 'Penilaian', `Jumlah: ${newGrades.length}`);
  };

  // Extracurriculars & Affairs
  const addExtracurricular = (extra: Omit<Extracurricular, 'id'>) => {
    const newExtra: Extracurricular = { ...extra, id: 'extra-' + Date.now() };
    setExtracurriculars(prev => [...prev, newExtra]);
    showToast('success', 'Ekstrakurikuler Ditambahkan', `Ekskul ${extra.name} berhasil dibuat.`);
    logActivity('Tambah Ekskul', 'Kesiswaan', `Nama: ${extra.name}`);
  };

  const updateExtracurricular = (id: string, extra: Partial<Extracurricular>) => {
    setExtracurriculars(prev => prev.map(e => e.id === id ? { ...e, ...extra } : e));
    showToast('success', 'Ekskul Diperbarui', 'Data ekstrakurikuler berhasil diperbarui.');
  };

  const deleteExtracurricular = (id: string) => {
    setExtracurriculars(prev => prev.filter(e => e.id !== id));
    showToast('success', 'Ekskul Dihapus', 'Ekstrakurikuler telah dihapus.');
  };

  const addExtracurricularMember = (member: Omit<ExtracurricularMember, 'id'>) => {
    const newMem: ExtracurricularMember = { ...member, id: 'em-' + Date.now() };
    setExtracurricularMembers(prev => [...prev, newMem]);
    showToast('success', 'Anggota Ekskul Ditambahkan', 'Peserta didik berhasil didaftarkan ke ekstrakurikuler.');
  };

  const updateExtracurricularMember = (id: string, member: Partial<ExtracurricularMember>) => {
    setExtracurricularMembers(prev => prev.map(m => m.id === id ? { ...m, ...member } : m));
    showToast('success', 'Penilaian Ekskul Diperbarui', 'Predikat dan deskripsi anggota ekskul berhasil disimpan.');
  };

  const deleteExtracurricularMember = (id: string) => {
    setExtracurricularMembers(prev => prev.filter(m => m.id !== id));
    showToast('success', 'Anggota Dihapus', 'Data anggota ekskul telah dihapus.');
  };

  const addAchievement = (ach: Omit<StudentAchievement, 'id'>) => {
    const newAch: StudentAchievement = { ...ach, id: 'ach-' + Date.now() };
    setAchievements(prev => [...prev, newAch]);
    showToast('success', 'Prestasi Siswa Dicatat', `Prestasi "${ach.title}" berhasil ditambahkan.`);
    logActivity('Tambah Prestasi Siswa', 'Kesiswaan', `Prestasi: ${ach.title}`);
  };

  const updateAchievement = (id: string, ach: Partial<StudentAchievement>) => {
    setAchievements(prev => prev.map(a => a.id === id ? { ...a, ...ach } : a));
    showToast('success', 'Prestasi Diperbarui', 'Data prestasi siswa berhasil disimpan.');
  };

  const deleteAchievement = (id: string) => {
    setAchievements(prev => prev.filter(a => a.id !== id));
    showToast('success', 'Prestasi Dihapus', 'Data prestasi telah dihapus.');
  };

  const addViolation = (vlt: Omit<StudentViolation, 'id'>) => {
    const newVlt: StudentViolation = { ...vlt, id: 'vlt-' + Date.now() };
    setViolations(prev => [...prev, newVlt]);
    showToast('warning', 'Pelanggaran Dicatat', `Poin pelanggaran (+${vlt.points}) dicatat untuk pembinaan.`);
    logActivity('Catat Pelanggaran & Tatib', 'Kesiswaan/BK', `Poin: ${vlt.points}, Jenis: ${vlt.violationType}`);
  };

  const updateViolation = (id: string, vlt: Partial<StudentViolation>) => {
    setViolations(prev => prev.map(v => v.id === id ? { ...v, ...vlt } : v));
    showToast('success', 'Status Pembinaan Diperbarui', 'Catatan penanganan pelanggaran berhasil diperbarui.');
  };

  const deleteViolation = (id: string) => {
    setViolations(prev => prev.filter(v => v.id !== id));
    showToast('success', 'Pelanggaran Dihapus', 'Data catatan pelanggaran telah dihapus.');
  };

  // Administration
  const addCalendarItem = (cal: Omit<AcademicCalendarItem, 'id'>) => {
    const newCal: AcademicCalendarItem = { ...cal, id: 'cal-' + Date.now() };
    setCalendarItems(prev => [...prev, newCal]);
    showToast('success', 'Agenda Kalender Ditambahkan', `Agenda "${cal.title}" berhasil dijadwalkan.`);
    logActivity('Tambah Agenda Kalender', 'Administrasi', `Agenda: ${cal.title}`);
  };

  const updateCalendarItem = (id: string, cal: Partial<AcademicCalendarItem>) => {
    setCalendarItems(prev => prev.map(c => c.id === id ? { ...c, ...cal } : c));
    showToast('success', 'Agenda Diperbarui', 'Perubahan jadwal kalender akademik berhasil disimpan.');
  };

  const deleteCalendarItem = (id: string) => {
    setCalendarItems(prev => prev.filter(c => c.id !== id));
    showToast('success', 'Agenda Dihapus', 'Agenda kalender telah dihapus.');
  };

  const addAnnouncement = (anc: Omit<Announcement, 'id'>) => {
    const newAnc: Announcement = { ...anc, id: 'anc-' + Date.now() };
    setAnnouncements(prev => [newAnc, ...prev]);
    showToast('success', 'Pengumuman Diterbitkan', `Pengumuman "${anc.title}" berhasil dipublikasikan.`);
    logActivity('Terbitkan Pengumuman', 'Administrasi', `Judul: ${anc.title}`);
  };

  const updateAnnouncement = (id: string, anc: Partial<Announcement>) => {
    setAnnouncements(prev => prev.map(a => a.id === id ? { ...a, ...anc } : a));
    showToast('success', 'Pengumuman Diperbarui', 'Data pengumuman berhasil disimpan.');
  };

  const deleteAnnouncement = (id: string) => {
    setAnnouncements(prev => prev.filter(a => a.id !== id));
    showToast('success', 'Pengumuman Dihapus', 'Pengumuman telah dihapus.');
  };

  const addLetter = (letItem: Omit<Letter, 'id'>) => {
    const newLetter: Letter = { ...letItem, id: 'let-' + Date.now() };
    setLetters(prev => [newLetter, ...prev]);
    showToast('success', 'Surat Berhasil Dicatat', `Surat ${letItem.type} No. ${letItem.letterNumber} telah tersimpan.`);
    logActivity(`Tambah Surat ${letItem.type}`, 'Administrasi', `No: ${letItem.letterNumber}`);
  };

  const addSchoolLetter = (letItem: any) => {
    const newLetter: Letter = {
      id: 'let-' + Date.now(),
      type: letItem.type || 'Keluar',
      letterNumber: letItem.letterNumber || '',
      date: letItem.date || new Date().toISOString().split('T')[0],
      senderOrRecipient: letItem.recipient || letItem.sender || '',
      subject: letItem.subject || '',
      contentSummary: letItem.content || '',
      status: 'Selesai',
      ...letItem
    };
    setLetters(prev => [newLetter, ...prev]);
    showToast('success', 'Surat Berhasil Dicatat', `Surat No. ${newLetter.letterNumber} telah tersimpan.`);
    logActivity(`Tambah Surat Resmi`, 'Administrasi', `No: ${newLetter.letterNumber}`);
    return newLetter;
  };

  const updateLetter = (id: string, letItem: Partial<Letter>) => {
    setLetters(prev => prev.map(l => l.id === id ? { ...l, ...letItem } : l));
    showToast('success', 'Surat Diperbarui', 'Perubahan data surat berhasil disimpan.');
  };

  const deleteLetter = (id: string) => {
    setLetters(prev => prev.filter(l => l.id !== id));
    showToast('success', 'Surat Dihapus', 'Data surat telah dihapus dari arsip.');
  };

  // Mass student promotion
  const promoteStudentsMass = (studentIds: string[], targetClassId: string, status: 'Naik Kelas' | 'Tinggal Kelas', notes?: string) => {
    setStudents(prev => prev.map(s => {
      if (studentIds.includes(s.id)) {
        return {
          ...s,
          classId: status === 'Naik Kelas' ? targetClassId : s.classId
        };
      }
      return s;
    }));

    const targetClass = classes.find(c => c.id === targetClassId);
    showToast('success', 'Kenaikan Kelas Berhasil Diproses', `${studentIds.length} siswa berhasil diproses (${status} ke ${targetClass?.name || 'Kelas Tujuan'}).`);
    logActivity('Proses Kenaikan Kelas Massal', 'Akademik', `Jumlah: ${studentIds.length}, Tujuan: ${targetClass?.name || targetClassId}`);
  };

  // Mass graduation for Grade IX
  const graduateStudentsMass = (studentIds: string[], graduationDate: string, notes?: string) => {
    const graduatedStudents = students.filter(s => studentIds.includes(s.id));
    
    // Update student status to 'Lulus'
    setStudents(prev => prev.map(s => {
      if (studentIds.includes(s.id)) {
        return { ...s, status: 'Lulus' as const };
      }
      return s;
    }));

    // Auto-create Alumni entries
    const newAlumniEntries: Alumni[] = graduatedStudents.map(s => ({
      id: 'alm-' + Date.now() + '-' + s.id,
      studentId: s.id,
      fullName: s.fullName,
      nisn: s.nisn,
      graduationYear: new Date(graduationDate).getFullYear().toString(),
      nextSchool: 'Dalam Proses Pendaftaran SMA/SMK',
      address: s.address,
      phone: s.phone,
      email: s.email,
      currentOccupation: 'Lulusan SMP',
      status: 'Melanjutkan Studi'
    }));

    setAlumni(prev => [...prev, ...newAlumniEntries]);

    showToast('success', 'Kelulusan Siswa Berhasil', `${studentIds.length} siswa kelas IX dinyatakan Lulus dan didaftarkan ke data Alumni.`);
    logActivity('Proses Kelulusan Siswa Kelas IX', 'Akademik/Kelulusan', `Jumlah siswa lulus: ${studentIds.length}`);
  };

  // User Management
  const addUser = (user: Omit<User, 'id'>) => {
    const newUser: User = { ...user, id: 'usr-' + Date.now() };
    setAllUsers(prev => [...prev, newUser]);
    showToast('success', 'Pengguna Ditambahkan', `Akun untuk ${user.name} (${user.role}) berhasil dibuat.`);
    logActivity('Tambah Pengguna', 'Pengaturan', `Username: ${user.username}, Role: ${user.role}`);
  };

  const updateUser = (id: string, user: Partial<User>) => {
    setAllUsers(prev => prev.map(u => u.id === id ? { ...u, ...user } : u));
    showToast('success', 'Pengguna Diperbarui', 'Data akun pengguna berhasil disimpan.');
    logActivity('Ubah Pengguna', 'Pengaturan', `User ID: ${id}`);
  };

  const deleteUser = (id: string) => {
    if (id === currentUser.id) {
      showToast('error', 'Gagal Menghapus', 'Tidak dapat menghapus akun yang sedang aktif digunakan.');
      return;
    }
    setAllUsers(prev => prev.filter(u => u.id !== id));
    showToast('success', 'Pengguna Dihapus', 'Akun pengguna telah dihapus.');
    logActivity('Hapus Pengguna', 'Pengaturan', `User ID: ${id}`);
  };

  // Backup & Restore Database
  const backupDatabase = () => {
    const fullBackup = {
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      schoolProfile,
      academicYears,
      classes,
      teachers,
      employees,
      subjects,
      learningObjectives,
      students,
      parents,
      schedules,
      studentAttendances,
      teacherAttendances,
      grades,
      extracurriculars,
      extracurricularMembers,
      achievements,
      violations,
      alumni,
      calendarItems,
      announcements,
      letters,
      allUsers,
      activityLogs
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(fullBackup, null, 2));
    const downloadAnchor = document.createElement('a');
    const filename = `BACKUP_SIAKAD_SMP_${schoolProfile.npsn}_${new Date().toISOString().split('T')[0]}.json`;
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", filename);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    showToast('success', 'Backup Berhasil', `File backup database berhasil diunduh (${filename}).`);
    logActivity('Backup Database', 'Sistem', 'Unduh berkas JSON backup lengkap');
  };

  const restoreDatabase = (jsonData: string): { success: boolean; error?: string } => {
    try {
      const data = JSON.parse(jsonData);
      if (!data.schoolProfile || !data.students || !data.teachers) {
        return { success: false, error: 'Format berkas backup tidak valid atau rusak.' };
      }

      if (data.schoolProfile) setSchoolProfile(data.schoolProfile);
      if (data.academicYears) setAcademicYears(data.academicYears);
      if (data.classes) setClasses(data.classes);
      if (data.teachers) setTeachers(data.teachers);
      if (data.employees) setEmployees(data.employees);
      if (data.subjects) setSubjects(data.subjects);
      if (data.learningObjectives) setLearningObjectives(data.learningObjectives);
      if (data.students) setStudents(data.students);
      if (data.parents) setParents(data.parents);
      if (data.schedules) setSchedules(data.schedules);
      if (data.studentAttendances) setStudentAttendances(data.studentAttendances);
      if (data.teacherAttendances) setTeacherAttendances(data.teacherAttendances);
      if (data.grades) setGrades(data.grades);
      if (data.extracurriculars) setExtracurriculars(data.extracurriculars);
      if (data.extracurricularMembers) setExtracurricularMembers(data.extracurricularMembers);
      if (data.achievements) setAchievements(data.achievements);
      if (data.violations) setViolations(data.violations);
      if (data.alumni) setAlumni(data.alumni);
      if (data.calendarItems) setCalendarItems(data.calendarItems);
      if (data.announcements) setAnnouncements(data.announcements);
      if (data.letters) setLetters(data.letters);
      if (data.allUsers) setAllUsers(data.allUsers);

      showToast('success', 'Restore Berhasil', 'Seluruh database berhasil dipulihkan dari cadangan.');
      logActivity('Restore Database', 'Sistem', 'Memulihkan database dari berkas backup JSON');
      return { success: true };
    } catch (e: any) {
      return { success: false, error: e?.message || 'Gagal memproses berkas JSON' };
    }
  };

  const resetToDemoData = () => {
    setSchoolProfile(initialSchoolProfile);
    setAcademicYears(initialAcademicYears);
    setClasses(initialClasses);
    setTeachers(initialTeachers);
    setEmployees(initialEmployees);
    setSubjects(initialSubjects);
    setLearningObjectives(initialLearningObjectives);
    setStudents(initialStudents);
    setParents(initialParents);
    setSchedules(initialSchedules);
    setStudentAttendances(initialStudentAttendances);
    setTeacherAttendances(initialTeacherAttendances);
    setGrades(initialGrades);
    setExtracurriculars(initialExtracurriculars);
    setExtracurricularMembers(initialExtracurricularMembers);
    setAchievements(initialAchievements);
    setViolations(initialViolations);
    setAlumni(initialAlumni);
    setCalendarItems(initialCalendar);
    setAnnouncements(initialAnnouncements);
    setLetters(initialLetters);
    setAllUsers(initialUsers);
    localStorage.removeItem(STORAGE_KEY);
    showToast('info', 'Reset Data Berhasil', 'Database dikembalikan ke data percontohan Kurikulum Merdeka default.');
    logActivity('Reset Database', 'Sistem', 'Kembali ke data awal SMP Kurikulum Merdeka');
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        currentUser,
        setCurrentUser,
        login,
        logout,
        switchUserRole,
        allUsers,
        users: allUsers,
        addUser,
        updateUser,
        deleteUser,

        selectedAcademicYearId,
        setSelectedAcademicYearId,
        activeAcademicYear,
        activeSemester,
        setActiveSemester,

        schoolProfile,
        updateSchoolProfile,

        academicYears,
        addAcademicYear,
        updateAcademicYear,
        deleteAcademicYear,
        setActiveAcademicYear,

        classes,
        addClass,
        updateClass,
        deleteClass,

        teachers,
        addTeacher,
        updateTeacher,
        deleteTeacher,
        employees,
        addEmployee,
        updateEmployee,
        deleteEmployee,

        subjects,
        addSubject,
        updateSubject,
        deleteSubject,
        learningObjectives,
        addLearningObjective,
        updateLearningObjective,
        deleteLearningObjective,

        students,
        addStudent,
        updateStudent,
        deleteStudent,
        parents,
        updateParent,
        alumni,
        addAlumni,

        schedules,
        addSchedule,
        updateSchedule,
        deleteSchedule,

        studentAttendances,
        recordStudentAttendance,
        bulkRecordStudentAttendance,
        teacherAttendances,
        recordTeacherAttendance,

        grades,
        addGrade,
        updateGrade,
        deleteGrade,
        bulkAddGrades,

        extracurriculars,
        addExtracurricular,
        updateExtracurricular,
        deleteExtracurricular,
        extracurricularMembers,
        addExtracurricularMember,
        updateExtracurricularMember,
        deleteExtracurricularMember,
        achievements,
        addAchievement,
        updateAchievement,
        deleteAchievement,
        violations,
        addViolation,
        updateViolation,
        deleteViolation,

        calendarItems,
        addCalendarItem,
        updateCalendarItem,
        deleteCalendarItem,
        announcements,
        addAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
        letters,
        schoolLetters: letters,
        addLetter,
        addSchoolLetter,
        updateLetter,
        deleteLetter,

        promoteStudentsMass,
        graduateStudentsMass,

        activityLogs,
        auditLogs: activityLogs,
        logActivity,
        backupDatabase,
        restoreDatabase,
        resetToDemoData,
        resetToInitialData: resetToDemoData,

        toasts,
        showToast,
        addNotification: (msg: string, type: any = 'info', title?: string) => showToast(type, title || (type === 'success' ? 'Berhasil' : type === 'error' ? 'Peringatan' : 'Informasi'), msg),
        dismissToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
