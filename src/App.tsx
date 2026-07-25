import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  LayoutDashboard,
  Target,
  ClipboardList,
  Columns,
  Users,
  BookOpen,
  ShieldCheck,
  Smile,
  Info,
  Image as ImageIcon,
  FileText,
  CheckSquare,
  Bell,
  Menu,
  X,
  School,
  ChevronDown,
  LogOut,
  Coins
} from 'lucide-react';

import {
  SchoolWorkplan,
  ProgramActivity,
  TeacherPerformance,
  SupervisionLog,
  StakeholderFeedback,
  SchoolDocument,
  FollowUpAction,
  AppNotification,
  SchoolProfile,
  RapbsRevenue,
  RapbsExpense
} from './types';

import {
  INITIAL_SCHOOL_PROFILE,
  INITIAL_WORKPLANS,
  INITIAL_ACTIVITIES,
  INITIAL_TEACHERS,
  INITIAL_SUPERVISION_LOGS,
  INITIAL_FEEDBACKS,
  INITIAL_DOCUMENTS,
  INITIAL_FOLLOW_UPS,
  INITIAL_NOTIFICATIONS,
  INITIAL_RAPBS_REVENUES,
  INITIAL_RAPBS_EXPENSES
} from './data';

// Import Modular Views
import DashboardView from './components/DashboardView';
import RencanaKerjaView from './components/RencanaKerjaView';
import ProgramKegiatanView from './components/ProgramKegiatanView';
import MonitoringProgramView from './components/MonitoringProgramView';
import EvaluasiKinerjaGuruView from './components/EvaluasiKinerjaGuruView';
import {
  EvaluasiPembelajaranView,
  KepuasanStakeholderView,
  DataSekolahView,
  LaporanMonevView,
  TindakLanjutView,
  NotifikasiView
} from './components/OtherViews';
import DokumentasiView from './components/DokumentasiView';
import SupervisiAkademikView from './components/SupervisiAkademikView';
import RapbsView from './components/RapbsView';


export default function App() {
  // Mobile sidebar toggle
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Core States (loaded from localStorage or pre-seeded defaults)
  const [profile, setProfile] = useState<SchoolProfile>(() => {
    const saved = localStorage.getItem('monev_school_profile');
    return saved ? JSON.parse(saved) : INITIAL_SCHOOL_PROFILE;
  });

  const [workplans, setWorkplans] = useState<SchoolWorkplan[]>(() => {
    const saved = localStorage.getItem('monev_workplans');
    return saved ? JSON.parse(saved) : INITIAL_WORKPLANS;
  });

  const [activities, setActivities] = useState<ProgramActivity[]>(() => {
    const saved = localStorage.getItem('monev_activities');
    return saved ? JSON.parse(saved) : INITIAL_ACTIVITIES;
  });

  const [teachers, setTeachers] = useState<TeacherPerformance[]>(() => {
    const saved = localStorage.getItem('monev_teachers');
    return saved ? JSON.parse(saved) : INITIAL_TEACHERS;
  });

  const [supervisionLogs, setSupervisionLogs] = useState<SupervisionLog[]>(() => {
    const saved = localStorage.getItem('monev_supervision_logs');
    return saved ? JSON.parse(saved) : INITIAL_SUPERVISION_LOGS;
  });

  const [feedbacks, setFeedbacks] = useState<StakeholderFeedback[]>(() => {
    const saved = localStorage.getItem('monev_feedbacks');
    return saved ? JSON.parse(saved) : INITIAL_FEEDBACKS;
  });

  const [documents, setDocuments] = useState<SchoolDocument[]>(() => {
    const saved = localStorage.getItem('monev_documents');
    return saved ? JSON.parse(saved) : INITIAL_DOCUMENTS;
  });

  const [followUps, setFollowUps] = useState<FollowUpAction[]>(() => {
    const saved = localStorage.getItem('monev_follow_ups');
    return saved ? JSON.parse(saved) : INITIAL_FOLLOW_UPS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('monev_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [revenues, setRevenues] = useState<RapbsRevenue[]>(() => {
    const saved = localStorage.getItem('monev_rapbs_revenues');
    return saved ? JSON.parse(saved) : INITIAL_RAPBS_REVENUES;
  });

  const [expenses, setExpenses] = useState<RapbsExpense[]>(() => {
    const saved = localStorage.getItem('monev_rapbs_expenses');
    return saved ? JSON.parse(saved) : INITIAL_RAPBS_EXPENSES;
  });

  const [currentMenu, setCurrentMenu] = useState<string>('dashboard');
  const [academicYear, setAcademicYear] = useState<string>('2026/2027 Genap');

  // Persistence triggers
  useEffect(() => {
    localStorage.setItem('monev_school_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('monev_rapbs_revenues', JSON.stringify(revenues));
  }, [revenues]);

  useEffect(() => {
    localStorage.setItem('monev_rapbs_expenses', JSON.stringify(expenses));
  }, [expenses]);


  useEffect(() => {
    localStorage.setItem('monev_workplans', JSON.stringify(workplans));
  }, [workplans]);

  useEffect(() => {
    localStorage.setItem('monev_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('monev_teachers', JSON.stringify(teachers));
  }, [teachers]);

  useEffect(() => {
    localStorage.setItem('monev_supervision_logs', JSON.stringify(supervisionLogs));
  }, [supervisionLogs]);

  useEffect(() => {
    localStorage.setItem('monev_feedbacks', JSON.stringify(feedbacks));
  }, [feedbacks]);

  useEffect(() => {
    localStorage.setItem('monev_documents', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('monev_follow_ups', JSON.stringify(followUps));
  }, [followUps]);

  useEffect(() => {
    localStorage.setItem('monev_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Handler functions for mutation states
  const handleAddRevenue = (rev: Omit<RapbsRevenue, 'id'>) => {
    const newRev: RapbsRevenue = {
      ...rev,
      id: `rev-${Date.now()}`
    };
    setRevenues((prev) => [newRev, ...prev]);

    // Push notification
    const not: AppNotification = {
      id: `not-${Date.now()}`,
      title: 'Pendapatan Baru Tercatat',
      message: `Sumber dana "${rev.sourceName}" sebesar Rp ${rev.amount.toLocaleString('id-ID')} telah didaftarkan ke RAPBS.`,
      timestamp: 'Baru saja',
      category: 'success',
      read: false
    };
    setNotifications((prev) => [not, ...prev]);
  };

  const handleDeleteRevenue = (id: string) => {
    setRevenues((prev) => prev.filter((r) => r.id !== id));
  };

  const handleAddExpense = (exp: Omit<RapbsExpense, 'id'>) => {
    const newExp: RapbsExpense = {
      ...exp,
      id: `exp-${Date.now()}`
    };
    setExpenses((prev) => [newExp, ...prev]);

    // Push notification
    const not: AppNotification = {
      id: `not-${Date.now()}`,
      title: 'Rencana Belanja Baru',
      message: `Pos belanja "${exp.expenseName}" sebesar Rp ${exp.amount.toLocaleString('id-ID')} telah direncanakan di RAPBS.`,
      timestamp: 'Baru saja',
      category: 'info',
      read: false
    };
    setNotifications((prev) => [not, ...prev]);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const handleAddWorkplan = (wp: Omit<SchoolWorkplan, 'id'>) => {
    const newWp: SchoolWorkplan = {
      ...wp,
      id: `wp-${Date.now()}`
    };
    setWorkplans((prev) => [newWp, ...prev]);

    // Push notification
    const not: AppNotification = {
      id: `not-${Date.now()}`,
      title: 'Program Kerja Baru',
      message: `Program "${wp.programName}" berhasil ditambahkan ke RKS.`,
      timestamp: 'Baru saja',
      category: 'success',
      read: false
    };
    setNotifications((prev) => [not, ...prev]);
  };

  const handleDeleteWorkplan = (id: string) => {
    setWorkplans((prev) => prev.filter((wp) => wp.id !== id));
  };

  const handleAddActivity = (act: Omit<ProgramActivity, 'id'>) => {
    const newAct: ProgramActivity = {
      ...act,
      id: `act-${Date.now()}`
    };
    setActivities((prev) => [newAct, ...prev]);
  };

  const handleUpdateActivity = (id: string, updates: Partial<ProgramActivity>) => {
    setActivities((prev) =>
      prev.map((act) => (act.id === id ? { ...act, ...updates } : act))
    );
  };

  const handleDeleteActivity = (id: string) => {
    setActivities((prev) => prev.filter((act) => act.id !== id));
  };

  const handleAddTeacher = (t: Omit<TeacherPerformance, 'id'>) => {
    const newT: TeacherPerformance = {
      ...t,
      id: `t-${Date.now()}`
    };
    setTeachers((prev) => [newT, ...prev]);
  };

  const handleUpdateTeacher = (id: string, updates: Partial<TeacherPerformance>) => {
    setTeachers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    );
  };

  const handleDeleteTeacher = (id: string) => {
    setTeachers((prev) => prev.filter((t) => t.id !== id));
  };

  const handleAddSupervisionLog = (log: Omit<SupervisionLog, 'id'>) => {
    const newLog: SupervisionLog = {
      ...log,
      id: `sup-${Date.now()}`
    };
    setSupervisionLogs((prev) => [newLog, ...prev]);

    // Add to Follow Up Actions automatically!
    const newFollowUp: FollowUpAction = {
      id: `fu-${Date.now()}`,
      task: `Penyusunan rencana perbaikan kompetensi - ${log.teacherName}`,
      source: `Supervisi ${log.subject} Ruang ${log.classGrade}`,
      assignee: log.teacherName,
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 14 days later
      status: 'Belum Mulai',
      notes: `Rekomendasi Kepsek: "${log.recommendation || 'Pertahankan performa KBM'}"`
    };
    setFollowUps((prev) => [newFollowUp, ...prev]);

    // Push notification
    const not: AppNotification = {
      id: `not-${Date.now()}`,
      title: 'Supervisi Berhasil Disimpan',
      message: `Hasil supervisi kelas ${log.teacherName} telah terekam dan tugas rencana tindakan telah dibuat.`,
      timestamp: 'Baru saja',
      category: 'success',
      read: false
    };
    setNotifications((prev) => [not, ...prev]);
  };

  const handleDeleteSupervisionLog = (id: string) => {
    setSupervisionLogs((prev) => prev.filter((log) => log.id !== id));
  };

  const handleAddDocument = (doc: Omit<SchoolDocument, 'id'>) => {
    const newDoc: SchoolDocument = {
      ...doc,
      id: `doc-${Date.now()}`
    };
    setDocuments((prev) => [newDoc, ...prev]);
  };

  const handleDeleteDocument = (id: string) => {
    setDocuments((prev) => prev.filter((doc) => doc.id !== id));
  };

  const handleAddFeedback = (cat: StakeholderFeedback['category'], aspect: string, score: number) => {
    const newFb: StakeholderFeedback = {
      id: `fb-${Date.now()}`,
      category: cat,
      aspect,
      score,
      responseCount: 1,
      trend: 'Baru dimasukkan'
    };
    setFeedbacks((prev) => [newFb, ...prev]);
  };

  const handleAddFollowUp = (task: string, source: string, assignee: string, dueDate: string) => {
    const newFu: FollowUpAction = {
      id: `fu-${Date.now()}`,
      task,
      source,
      assignee,
      dueDate,
      status: 'Belum Mulai',
      notes: ''
    };
    setFollowUps((prev) => [newFu, ...prev]);
  };

  const handleToggleFollowUpStatus = (id: string) => {
    setFollowUps((prev) =>
      prev.map((fu) => {
        if (fu.id === id) {
          const nextStatusMap: Record<FollowUpAction['status'], FollowUpAction['status']> = {
            'Belum Mulai': 'Proses',
            'Proses': 'Selesai',
            'Selesai': 'Belum Mulai'
          };
          return { ...fu, status: nextStatusMap[fu.status] };
        }
        return fu;
      })
    );
  };

  const handleDeleteFollowUp = (id: string) => {
    setFollowUps((prev) => prev.filter((fu) => fu.id !== id));
  };

  const handleMarkNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((not) => (not.id === id ? { ...not, read: true } : not))
    );
  };

  const handleClearNotifications = () => {
    setNotifications([]);
  };

  const handleUpdateProfile = (updates: Partial<SchoolProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  // Navigations sidebar mapping
  const menuGroups = [
    {
      title: 'MENU UTAMA',
      items: [
        { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { key: 'rencana-kerja', label: 'Rencana Kerja Sekolah', icon: Target },
        { key: 'program', label: 'Program & Kegiatan', icon: ClipboardList },
        { key: 'monitoring', label: 'Monitoring Program', icon: Columns },
        { key: 'evaluasi-guru', label: 'Evaluasi Kinerja Guru', icon: Users },
        { key: 'evaluasi-pembelajaran', label: 'Evaluasi Pembelajaran', icon: BookOpen }
      ]
    },
    {
      title: 'SUPERVISI & LAPANGAN',
      items: [
        { key: 'supervisi', label: 'Supervisi Akademik', icon: ShieldCheck },
        { key: 'kepuasan', label: 'Kepuasan Stakeholder', icon: Smile },
        { key: 'data-sekolah', label: 'Data Sekolah', icon: Info },
        { key: 'dokumentasi', label: 'Dokumentasi', icon: ImageIcon }
      ]
    },
    {
      title: 'LAPORAN & KEUANGAN',
      items: [
        { key: 'laporan', label: 'Laporan Monev', icon: FileText },
        { key: 'rapbs', label: 'RAPBS Tahunan', icon: Coins },
        { key: 'tindak-lanjut', label: 'Tindak Lanjut', icon: CheckSquare }
      ]
    },
    {
      title: 'LAINNYA',
      items: [
        {
          key: 'notifikasi',
          label: 'Notifikasi',
          icon: Bell,
          badge: notifications.filter((n) => !n.read).length
        }
      ]
    }
  ];

  // Active Menu Component Router
  const renderContent = () => {
    switch (currentMenu) {
      case 'dashboard':
        return (
          <DashboardView
            workplans={workplans}
            activities={activities}
            teachers={teachers}
            supervisionLogs={supervisionLogs}
            feedbacks={feedbacks}
            onNavigate={(m) => setCurrentMenu(m)}
          />
        );
      case 'rencana-kerja':
        return (
          <RencanaKerjaView
            workplans={workplans}
            onAddWorkplan={handleAddWorkplan}
            onDeleteWorkplan={handleDeleteWorkplan}
          />
        );
      case 'program':
        return (
          <ProgramKegiatanView
            activities={activities}
            onAddActivity={handleAddActivity}
            onUpdateActivity={handleUpdateActivity}
            onDeleteActivity={handleDeleteActivity}
          />
        );
      case 'monitoring':
        return (
          <MonitoringProgramView
            activities={activities}
            onUpdateActivity={handleUpdateActivity}
            onAddActivity={handleAddActivity}
          />
        );
      case 'evaluasi-guru':
        return (
          <EvaluasiKinerjaGuruView
            teachers={teachers}
            onAddTeacher={handleAddTeacher}
            onUpdateTeacher={handleUpdateTeacher}
            onDeleteTeacher={handleDeleteTeacher}
          />
        );
      case 'evaluasi-pembelajaran':
        return <EvaluasiPembelajaranView />;
      case 'supervisi':
        return (
          <SupervisionLogViewWithContext
            logs={supervisionLogs}
            teachers={teachers}
            onAddLog={handleAddSupervisionLog}
            onDeleteLog={handleDeleteSupervisionLog}
          />
        );
      case 'kepuasan':
        return (
          <KepuasanStakeholderView
            feedbacks={feedbacks}
            onAddFeedback={handleAddFeedback}
          />
        );
      case 'data-sekolah':
        return (
          <DataSekolahView
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
          />
        );
      case 'dokumentasi':
        return (
          <DokumentasiView
            documents={documents}
            onAddDocument={handleAddDocument}
            onDeleteDocument={handleDeleteDocument}
          />
        );
      case 'laporan':
        return (
          <LaporanMonevView
            workplans={workplans}
            activities={activities}
            logs={supervisionLogs}
            teachers={teachers}
            profile={profile}
          />
        );
      case 'rapbs':
        return (
          <RapbsView
            revenues={revenues}
            expenses={expenses}
            workplans={workplans}
            profile={profile}
            onAddRevenue={handleAddRevenue}
            onDeleteRevenue={handleDeleteRevenue}
            onAddExpense={handleAddExpense}
            onDeleteExpense={handleDeleteExpense}
            onNavigateToRks={() => setCurrentMenu('rencana-kerja')}
          />
        );
      case 'tindak-lanjut':
        return (
          <TindakLanjutView
            followUps={followUps}
            onAddFollowUp={handleAddFollowUp}
            onToggleStatus={handleToggleFollowUpStatus}
            onDeleteFollowUp={handleDeleteFollowUp}
          />
        );
      case 'notifikasi':
        return (
          <NotifikasiView
            notifications={notifications}
            onMarkRead={handleMarkNotificationAsRead}
            onClearAll={handleClearNotifications}
          />
        );
      default:
        return <div>Halaman tidak ditemukan</div>;
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-800" id="main-app-layout">
      {/* SIDEBAR FOR DESKTOP */}
      <aside className="hidden lg:flex flex-col w-64 bg-slate-900 text-slate-300 shrink-0 shadow-xl relative z-10" id="sidebar-desktop">
        {/* Logo Header */}
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
            <School className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-white font-bold tracking-tight text-lg leading-none">E-Supervisi</h1>
            <p className="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-wider">Monev Sekolah</p>
          </div>
        </div>

        {/* Scrollable Navigation Items */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6" id="sidebar-scrollable">
          {menuGroups.map((grp) => (
            <div key={grp.title} className="space-y-1.5">
              <h3 className="text-[10px] uppercase font-bold tracking-wider text-slate-500 px-3">
                {grp.title}
              </h3>
              <div className="space-y-0.5">
                {grp.items.map((item) => {
                  const IconComponent = item.icon;
                  const isActive = currentMenu === item.key;
                  return (
                    <button
                      key={item.key}
                      onClick={() => setCurrentMenu(item.key)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-all cursor-pointer ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-sm font-semibold'
                          : 'text-slate-400 hover:bg-slate-800 hover:text-white font-medium'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <IconComponent className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                        <span>{item.label}</span>
                      </div>
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer profile card */}
        <div className="p-6 border-t border-slate-800 bg-slate-950/40 mt-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 font-bold text-xs underline decoration-solid">
              KS
            </div>
            <div className="overflow-hidden">
              <p className="text-white text-sm font-semibold truncate leading-none">{profile.headmaster}</p>
              <p className="text-slate-500 text-xs truncate mt-1">{profile.role || 'Kepala Sekolah'}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* MOBILE SIDEBAR DRAWER */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSidebarOpen(false)}
              className="fixed inset-0 bg-black z-30 lg:hidden"
            ></motion.div>

            {/* Content panel */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 w-64 bg-slate-900 text-slate-300 z-40 lg:hidden flex flex-col h-full shadow-2xl"
              id="sidebar-mobile"
            >
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center">
                    <School className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <h1 className="text-white font-bold tracking-tight text-lg leading-none">E-Supervisi</h1>
                    <p className="text-[10px] text-slate-500 font-bold mt-1 uppercase tracking-wider">Monev Sekolah</p>
                  </div>
                </div>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">
                {menuGroups.map((grp) => (
                  <div key={grp.title} className="space-y-1.5">
                    <h3 className="text-[10px] uppercase font-bold tracking-wider text-slate-500 px-3">
                      {grp.title}
                    </h3>
                    <div className="space-y-0.5">
                      {grp.items.map((item) => {
                        const IconComponent = item.icon;
                        const isActive = currentMenu === item.key;
                        return (
                          <button
                            key={item.key}
                            onClick={() => {
                              setCurrentMenu(item.key);
                              setSidebarOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-all cursor-pointer ${
                              isActive
                                ? 'bg-blue-600 text-white shadow-sm font-semibold'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white font-medium'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <IconComponent className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                              <span>{item.label}</span>
                            </div>
                            {item.badge !== undefined && item.badge > 0 && (
                              <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                                {item.badge}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 border-t border-slate-800 bg-slate-950/40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 font-bold text-xs underline decoration-solid">
                    KS
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-white text-sm font-semibold truncate leading-none">{profile.headmaster}</p>
                    <p className="text-slate-500 text-xs truncate mt-1">{profile.role || 'Kepala Sekolah'}</p>
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* MAIN VIEW CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0" id="main-content-scroller">
        {/* TOP BAR / HEADER */}
        <header className="h-16 bg-white border-b border-slate-200 px-8 flex justify-between items-center sticky top-0 z-20 shadow-xs" id="top-bar">
          <div className="flex items-center gap-3">
            {/* Hamburger button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-1.5 text-slate-500 hover:text-slate-800 bg-slate-50 border border-slate-200 rounded-lg lg:hidden cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div>
              <h2 className="text-xl font-bold text-slate-800 tracking-tight capitalize leading-none" id="main-view-title">
                {currentMenu === 'dashboard'
                  ? 'Dashboard Supervisi Akademik'
                  : menuGroups.flatMap((g) => g.items).find((i) => i.key === currentMenu)?.label || currentMenu}
              </h2>
              <p className="text-xs text-slate-500 font-medium mt-1">
                Tahun Ajaran 2026/2027 — Semester Genap
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Academic Year Selection Dropdown */}
            <div className="relative" id="year-selection-dropdown">
              <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-600 font-bold">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
                <span>{academicYear}</span>
              </div>
            </div>

            {/* Notification Badge Button */}
            <button
              onClick={() => setCurrentMenu('notifikasi')}
              className="p-2 text-slate-500 hover:text-slate-800 bg-slate-50 border border-slate-200 rounded-lg relative hover:bg-slate-100 transition-colors cursor-pointer"
              title="Notifikasi"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white font-black text-[9px] flex items-center justify-center rounded-full border-2 border-white">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Profile circular block */}
            <div className="w-8 h-8 rounded-full bg-slate-700 text-slate-300 font-bold text-xs flex items-center justify-center underline decoration-solid">
              KS
            </div>
          </div>
        </header>

        {/* WORKSPACE AREA */}
        <main className="flex-1 p-6 overflow-y-auto max-w-7xl w-full mx-auto" id="view-content-wrapper">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMenu}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.15 }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

// Wrapper to prevent circular dependence of teachers selection
function SupervisionLogViewWithContext({
  logs,
  teachers,
  onAddLog,
  onDeleteLog
}: {
  logs: SupervisionLog[];
  teachers: TeacherPerformance[];
  onAddLog: (log: Omit<SupervisionLog, 'id'>) => void;
  onDeleteLog: (id: string) => void;
}) {
  return (
    <SupervisiAkademikView
      logs={logs}
      teachers={teachers}
      onAddLog={onAddLog}
      onDeleteLog={onDeleteLog}
    />
  );
}
