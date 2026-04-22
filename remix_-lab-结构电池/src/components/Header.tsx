import { Search, Bell, Menu, Plus, Settings, User } from "lucide-react";

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
}

export default function Header({ title, onMenuClick }: HeaderProps) {
  return (
    <header className="h-20 bg-surface border-b border-outline flex items-center justify-between px-4 lg:px-8 sticky top-0 z-40 backdrop-blur-md bg-white/80">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors"
        >
          <Menu size={24} />
        </button>
        <h1 className="text-lg lg:text-2xl font-bold text-slate-800 tracking-tight truncate max-w-[200px] lg:max-w-none">{title}</h1>
      </div>

      <div className="flex items-center space-x-3 lg:space-x-6">
        {/* Global Search - Visible on Desktop */}
        <div className="hidden md:flex items-center relative group">
          <Search className="absolute left-3 text-slate-400 group-focus-within:text-primary transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="搜索全局记录..."
            className="bg-slate-100 border-none pl-10 pr-4 py-2 rounded-full text-sm w-48 lg:w-64 focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all outline-none"
          />
        </div>

        <div className="flex items-center gap-2 lg:gap-4">
          <button className="hidden sm:flex bg-primary text-white px-4 lg:px-5 py-2 lg:py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-primary/10 hover:shadow-primary/20 active:scale-95 transition-all items-center gap-2">
            <Plus size={18} />
            <span className="hidden lg:inline">创建新项目</span>
            <span className="lg:hidden">新建</span>
          </button>
          
          <div className="flex items-center gap-1">
            <HeaderActionIcon icon={Bell} badge />
            <HeaderActionIcon icon={Settings} className="hidden sm:flex" />
            <div className="w-8 h-8 lg:w-10 lg:h-10 bg-slate-100/50 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 cursor-pointer transition-all ml-1">
              <User size={18} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function HeaderActionIcon({ icon: Icon, badge = false, className = "" }: any) {
  return (
    <div className={`w-8 h-8 lg:w-10 lg:h-10 bg-white hover:bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-600 cursor-pointer transition-all relative ${className}`}>
      <Icon size={18} />
      {badge && (
        <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
      )}
    </div>
  );
}
