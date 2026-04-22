import { motion, AnimatePresence } from "motion/react";
import { FlaskConical, LayoutDashboard, SlidersHorizontal, Layers, Activity, BarChart3, ShieldAlert, X, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export type ViewType = "landing" | "dashboard" | "materials" | "config" | "monitor" | "analysis" | "damage";

interface SidebarProps {
  currentView: ViewType;
  setView: (view: ViewType) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ currentView, setView, isOpen, onClose }: SidebarProps) {
  const { user, logout } = useAuth();
  const navItems = [
    { id: "dashboard", label: "控制面板", icon: LayoutDashboard },
    { id: "config", label: "模型配置", icon: SlidersHorizontal },
    { id: "materials", label: "材料库", icon: Layers },
    { id: "monitor", label: "仿真监控", icon: Activity },
    { id: "analysis", label: "数据分析", icon: BarChart3 },
    { id: "damage", label: "损伤预测", icon: ShieldAlert },
  ];

  return (
    <>
      <aside className={`
        bg-secondary text-white font-sans text-[14px] w-64 h-screen fixed left-0 top-0 flex flex-col py-8 z-50 border-r border-secondary-container
        transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0
      `}>
        <div className="flex items-center justify-between px-6 mb-10 text-white">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setView('landing')}>
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold">L</div>
            <span className="text-xl font-bold tracking-tight">Lab 结构电池</span>
          </div>
          <button onClick={onClose} className="lg:hidden p-2 hover:bg-white/10 rounded-lg">
            <X size={20} />
          </button>
        </div>
        
        <nav className="flex flex-col flex-1 space-y-1 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setView(item.id as ViewType)}
                className={`px-4 py-3 flex items-center gap-3 transition-all duration-200 rounded-xl font-medium ${
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="px-6 py-4 mt-auto border-t border-secondary-container text-slate-400 flex items-center justify-between">
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold shrink-0">
              {user?.displayName?.[0] || 'U'}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-white truncate">{user?.displayName || '未登录'}</p>
              <p className="text-xs uppercase opacity-60 truncate">研究员</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors"
            title="退出登录"
          >
            <LogOut size={18} />
          </button>
        </div>
      </aside>
    </>
  );
}
