import { motion } from "motion/react";
import { Activity, Share, Pause, Square, Video, Layers, Rotate3d, CheckCircle2, TrendingUp, AlertTriangle } from "lucide-react";

export default function SimMonitor() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-8 space-y-8 flex-1 overflow-y-auto bg-background"
    >
      {/* Page Header */}
      <div className="flex justify-between items-end mb-8">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-primary mb-2 block">项目 ID: SIM-SBS-2024-X1</span>
          <h2 className="text-4xl font-black tracking-tight text-slate-800">仿真监控</h2>
        </div>
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-outline shadow-sm">
          <Activity className="text-primary animate-pulse" size={18} />
          <span className="text-xs font-mono font-bold text-slate-600 uppercase tracking-widest leading-none">实时流已激活</span>
        </div>
      </div>

      {/* Hero Grid: Status and Controls */}
      <div className="grid grid-cols-12 gap-8">
        {/* Status Dashboard */}
        <section className="col-span-12 lg:col-span-8 bg-white p-8 rounded-2xl relative overflow-hidden border border-outline shadow-sm">
          <div className="flex justify-between items-start mb-12">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]"></span>
                <span className="text-[10px] font-black tracking-widest text-slate-500 uppercase">当前状态</span>
              </div>
              <h2 className="text-4xl font-black text-slate-800 tracking-tighter">正在计算...</h2>
            </div>
            <div className="text-right">
              <span className="text-5xl font-black text-primary tracking-tighter leading-none">64%</span>
              <div className="text-[10px] text-slate-400 tracking-widest mt-2 font-bold uppercase">完成率</div>
            </div>
          </div>

          <div className="relative h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-12">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "64%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="absolute top-0 left-0 h-full bg-primary shadow-lg shadow-primary/20"
            ></motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatusTile label="剩余时间 (预计)" value="00:14:22" />
            <StatusTile label="计算核心 (核心)" value="128 节点" />
            <StatusTile label="内存占用 (内存)" value="42.8 GB" borderColor="border-indigo-500" />
          </div>
        </section>

        {/* Control Panel */}
        <section className="col-span-12 lg:col-span-4 flex flex-col gap-4">
          <ControlButton icon={Pause} label="暂停" subLabel="暂停计算" variant="secondary" />
          <ControlButton icon={Square} label="终止任务" subLabel="中止进程" variant="danger" />
          <ControlButton icon={Share} label="导出" subLabel="导出实时数据" variant="primary" />
        </section>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* Voltage Chart */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-2xl p-6 flex flex-col gap-8 border border-outline shadow-sm">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2 uppercase tracking-wide">
              <TrendingUp size={16} className="text-primary" /> 电压随时间变化 (V)
            </h3>
            <span className="text-[10px] font-mono text-primary uppercase font-bold bg-indigo-50 px-2 py-1 rounded">实时</span>
          </div>
          <div className="h-48 relative border-b border-l border-slate-100 flex items-end">
            <div className="absolute inset-0 grid-bg opacity-[0.05]"></div>
            <svg className="w-full h-full relative z-10" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path d="M0,80 Q25,75 50,45 T100,20" fill="none" stroke="#4f46e5" strokeWidth="2.5" strokeLinecap="round"></path>
              <path d="M0,80 Q25,75 50,45 T100,20 V100 H0 Z" fill="url(#gradSim)" opacity="0.1"></path>
              <defs>
                <linearGradient id="gradSim" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "#4f46e5", stopOpacity: 1 }}></stop>
                  <stop offset="100%" style={{ stopColor: "#4f46e5", stopOpacity: 0 }}></stop>
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-x-0 bottom-0 flex justify-between px-2 pt-2 text-[8px] font-bold text-slate-400 uppercase tracking-tighter opacity-70">
              <span>0ms</span>
              <span>1000ms</span>
            </div>
          </div>
        </div>

        {/* Temperature Evolution */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-2xl p-6 flex flex-col gap-8 border border-outline shadow-sm">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-700 flex items-center gap-2 uppercase tracking-wide">
              <AlertTriangle size={16} className="text-rose-500" /> 最高温度演化 (K)
            </h3>
            <span className="text-[10px] font-mono text-rose-500 uppercase font-bold bg-rose-50 px-2 py-1 rounded">严重</span>
          </div>
          <div className="h-48 relative border-b border-l border-slate-100">
            <div className="absolute inset-0 grid-bg opacity-[0.05]"></div>
            <svg className="w-full h-full relative z-10" preserveAspectRatio="none" viewBox="0 0 100 100">
              <path d="M0,90 L20,85 L40,88 L60,60 L80,40 L100,35" fill="none" stroke="#f43f5e" strokeDasharray="4" strokeWidth="2"></path>
              <motion.circle
                animate={{ r: [3, 5, 3], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                cx="100" cy="35" fill="#f43f5e"
              ></motion.circle>
            </svg>
            <div className="absolute top-4 right-4 flex flex-col items-end">
              <span className="text-4xl font-black text-rose-500 tracking-tighter">342.5</span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">峰值开尔文</span>
            </div>
          </div>
        </div>

        {/* Convergence Metrics */}
        <div className="col-span-12 lg:col-span-4 bg-white rounded-2xl p-6 border border-outline shadow-sm">
          <h3 className="text-sm font-bold text-slate-700 mb-8 uppercase tracking-wide">收敛指标 (Metrics)</h3>
          <div className="space-y-8">
            <MetricProgress label="残差 (Residuals)" value="1.24e-06" percent={85} color="bg-emerald-500" />
            <MetricProgress label="迭代步数 (Steps)" value="8,422 / 12,000" percent={70} color="bg-primary" />
            
            <div className="pt-6 border-t border-slate-100">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col gap-1">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">L2 Norm</span>
                  <span className="text-sm font-mono font-bold text-slate-800">0.00042</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col gap-1">
                  <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Tolerance</span>
                  <span className="text-sm font-mono font-bold text-slate-800">1.0e-08</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simulation Mesh Viewport */}
      <div className="relative rounded-2xl h-[500px] bg-slate-900 overflow-hidden group shadow-2xl border border-slate-800">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none"></div>
        <img
          className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-1000"
          alt="3D technical mesh"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4CMIBbG3vArySVaoTWDFJ-CQ6guAOEqFF73ynY8AMDxypFjiwKIHRRo9lSsFIlIfglQAmmqHu6ECtVQ40yKoqAsqXfpGig1kZMQC9qGXTWL3naDmpILeoTwP6_czUe5w5lVv4PE7mukadOexfC453EfHJnkcR4-C2fClTQhWbdgJRkzxV4c6_4RFDrre0z-VM0yKNHwCeWxpHYaxroxYlz1fYcP3wMtI1NGbKbzJ3zQgrzqy_H__2ZcT7qPsVzoMNdgm0WyJM-6M"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
        
        {/* Telemetry HUD Overlay */}
        <div className="absolute bottom-8 left-8 bg-white/10 backdrop-blur-xl px-8 py-6 rounded-2xl border border-white/10 shadow-2xl">
          <div className="flex items-center gap-10">
            <div className="flex flex-col">
              <span className="text-[10px] font-black tracking-[0.2em] text-primary uppercase mb-1">网格节点</span>
              <span className="text-2xl font-bold tracking-tighter text-white">1,240,381</span>
            </div>
            <div className="h-10 w-px bg-white/20"></div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black tracking-[0.2em] text-primary uppercase mb-1">单元类型</span>
              <span className="text-lg font-medium tracking-tight text-white/80">Tetrahedral C3D10</span>
            </div>
          </div>
        </div>

        {/* Viewport Controls */}
        <div className="absolute top-8 right-8 flex flex-col gap-3">
          <ViewportButton icon={Video} active />
          <ViewportButton icon={Layers} />
          <ViewportButton icon={Rotate3d} />
        </div>
        
        <div className="absolute bottom-8 right-8 flex items-center gap-2 bg-indigo-600/20 px-3 py-1.5 rounded-full border border-indigo-500/30 backdrop-blur-sm">
          <CheckCircle2 size={12} className="text-primary" />
          <span className="text-[9px] font-bold text-primary uppercase tracking-widest font-mono">网格已验证 V4.2</span>
        </div>
      </div>
    </motion.div>
  );
}

function StatusTile({ label, value, borderColor = "border-slate-200" }: any) {
  return (
    <div className={`bg-slate-50 p-5 rounded-2xl border ${borderColor} shadow-inner flex flex-col gap-1 transition-all hover:bg-white hover:shadow-md`}>
      <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-widest leading-none">{label}</span>
      <span className="text-xl font-mono font-bold text-slate-800 tracking-tight">{value}</span>
    </div>
  );
}

function ControlButton({ icon: Icon, label, subLabel, variant }: any) {
  const styles = {
    secondary: "bg-white text-slate-700 hover:bg-slate-50 border-slate-200 shadow-sm",
    danger: "bg-rose-50 text-rose-600 hover:bg-rose-100 border-rose-100 shadow-sm shadow-rose-100/50",
    primary: "bg-primary text-white border-primary shadow-lg shadow-primary/20 hover:shadow-primary/30"
  };
  return (
    <button className={`flex-1 flex items-center justify-between px-6 py-5 rounded-2xl group transition-all duration-300 border active:scale-95 ${styles[variant as keyof typeof styles]}`}>
      <div className="flex flex-col items-start text-left">
        <span className="text-[9px] font-black tracking-[0.2em] mb-1 opacity-70 uppercase leading-none">{label}</span>
        <span className="text-lg font-bold tracking-tight">{subLabel}</span>
      </div>
      <Icon className={`${variant === 'primary' ? 'text-white' : 'text-current'} opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all`} size={28} />
    </button>
  );
}

function ViewportButton({ icon: Icon, active = false }: any) {
  return (
    <button className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all shadow-xl border backdrop-blur-md group active:scale-90 ${
      active 
      ? 'bg-primary text-white border-primary shadow-primary/20' 
      : 'bg-white/10 text-white/60 border-white/10 hover:bg-white/20 hover:text-white'
    }`}>
      <Icon size={20} className="group-hover:scale-110 transition-transform" />
    </button>
  );
}

function MetricProgress({ label, value, percent, color = "bg-primary" }: any) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-end">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">{label}</span>
        <span className="text-sm font-mono font-bold text-slate-800 leading-none">{value}</span>
      </div>
      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          className={`h-full ${color}`}
        ></motion.div>
      </div>
    </div>
  );
}
