import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Zap, DraftingCompass, ArrowRight, Cpu, Thermometer, FlaskConical, Database, History, Loader2, CheckCircle2 } from "lucide-react";

export default function Dashboard() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [simulationProgress, setSimulationProgress] = useState(85);

  const startSim = () => {
    setIsSimulating(true);
    // Simulate progress
    const interval = setInterval(() => {
      setSimulationProgress((prev) => {
        if (prev >= 100) {
          setIsSimulating(false);
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 lg:p-10 space-y-10"
    >
      {/* Hero / Editorial Heading */}
      <div className="max-w-4xl">
        <span className="text-[10px] uppercase font-black tracking-[0.3em] text-primary mb-2 block">系统运行正常</span>
        <h2 className="text-3xl lg:text-5xl font-bold text-on-surface tracking-tighter leading-tight mb-6">结构电池<br />仿真实验室</h2>
        <p className="text-on-surface-variant text-base lg:text-lg max-w-2xl font-light leading-relaxed">
          正在分析多层碳纤维复合材料晶格中的各向异性扩散。节点应力分布的高保真渲染已激活。
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Quick Actions */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
          <button 
            onClick={startSim}
            disabled={isSimulating}
            className={`
              bg-primary text-white font-bold py-6 px-6 rounded-2xl flex items-center justify-between group shadow-xl shadow-primary/10 transition-all
              ${isSimulating ? 'opacity-50 cursor-not-allowed' : 'active:scale-95 hover:shadow-primary/30'}
            `}
          >
            <div className="flex flex-col items-start text-left">
              <span className="text-xs uppercase tracking-widest opacity-80 mb-1">新操作</span>
              <span className="text-lg">{isSimulating ? '仿真计算中...' : '运行仿真'}</span>
            </div>
            {isSimulating ? <Loader2 size={32} className="animate-spin" /> : <Zap size={32} className="group-hover:translate-x-1 transition-transform" />}
          </button>
          
          <button className="bg-white border border-outline hover:bg-slate-50 text-slate-800 font-semibold py-6 px-6 rounded-2xl flex items-center justify-between group transition-all shadow-sm">
            <div className="flex flex-col items-start text-left">
              <span className="text-xs uppercase tracking-widest text-slate-500 mb-1">架构设计</span>
              <span className="text-lg">打开模型配置</span>
            </div>
            <DraftingCompass size={32} className="text-primary transition-transform group-hover:rotate-12" />
          </button>

          {/* System Health HUD (Glass) */}
          <div className="bg-white p-6 rounded-2xl border border-outline shadow-sm mt-2">
            <div className="flex items-center justify-between mb-6">
              <span className="text-xs uppercase tracking-widest font-bold text-slate-500">系统健康状况</span>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] font-bold text-tertiary uppercase">正常</span>
                <span className="flex h-2 w-2 rounded-full bg-tertiary animate-pulse"></span>
              </div>
            </div>
            <div className="space-y-4">
              <HealthMetric icon={Cpu} label="计算负载" value="42%" progress={42} color="bg-primary" />
              <HealthMetric icon={Thermometer} label="温度概况" value="34°C" progress={34} color="bg-tertiary" />
            </div>
          </div>
        </div>

        {/* Simulation Queue */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="flex items-end justify-between px-2">
            <h3 className="text-xl lg:text-2xl font-bold tracking-tight text-slate-800">运行中的仿真</h3>
            <span className="text-xs font-bold text-primary uppercase tracking-widest pb-1 border-b-2 border-primary">实时遥测</span>
          </div>
          
          <div className="space-y-4">
            <SimCard 
              title="锂离子扩散仿真" 
              version="v2.4.0" 
              progress={simulationProgress} 
              eta={simulationProgress === 100 ? "已完成" : "12m 40s"} 
              nodes="1.2M" 
              active={isSimulating || simulationProgress < 100}
            />
            <SimCard 
              title="拉伸应力测试 - 复合材料 A" 
              version="v2.4.1" 
              progress={32} 
              eta="4h 12m" 
              nodes="4.8M" 
              color="bg-slate-300"
            />
          </div>
        </div>

        {/* Secondary Data Row */}
        <div className="col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <DataTile icon={Cpu} label="队列状态" value="3 个待处理" color="text-emerald-500" />
          <DataTile icon={Database} label="存储利用率" value="1.8 / 10 TB" color="text-primary" />
          <DataTile icon={History} label="最近完成" value="热传导 02" color="text-slate-400" />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}} />
    </motion.div>
  );
}

function HealthMetric({ icon: Icon, label, value, progress, color }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="font-medium text-slate-600 flex items-center gap-2">
          <Icon size={14} /> {label}
        </span>
        <span className="font-bold text-slate-800">{value}</span>
      </div>
      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }} 
          animate={{ width: `${progress}%` }} 
          transition={{ duration: 1 }} 
          className={`${color} h-full`}
        ></motion.div>
      </div>
    </div>
  );
}

function SimCard({ title, version, progress, eta, nodes, active = false, color = "bg-primary" }: any) {
  return (
    <div className="bg-white p-6 lg:p-8 rounded-2xl border border-outline shadow-sm group hover:border-primary/20 transition-all cursor-pointer">
      <div className="flex justify-between items-start mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-slate-800 font-bold text-lg">{title}</h4>
            {progress === 100 && <CheckCircle2 size={16} className="text-emerald-500" />}
          </div>
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-black">分层分析 • {version}</p>
        </div>
        <div className="text-right">
          <span className={`text-2xl font-black ${progress === 100 ? 'text-emerald-500' : 'text-primary'}`}>{progress}%</span>
          {active && <p className="text-[9px] font-bold text-primary animate-pulse uppercase tracking-widest">仿真运行中</p>}
        </div>
      </div>
      <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden mb-6">
        <motion.div 
          animate={{ width: `${progress}%` }}
          className={`${progress === 100 ? 'bg-emerald-500' : color} h-full relative overflow-hidden`}
        >
          {active && (
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
          )}
        </motion.div>
      </div>
      <div className="flex justify-between items-end">
        <div className="flex gap-10">
          <DetailItem label="剩余时间" value={eta} />
          <DetailItem label="节点数" value={nodes} />
        </div>
        <button className="text-[11px] font-bold text-primary flex items-center gap-1 group-hover:gap-2 transition-all uppercase tracking-widest">
          查看详情 <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}

function DetailItem({ label, value }: any) {
  return (
    <div className="flex flex-col">
      <span className="text-[9px] uppercase text-slate-400 font-black tracking-widest mb-1">{label}</span>
      <span className="text-xs font-mono font-bold text-slate-700">{value}</span>
    </div>
  );
}

function DataTile({ icon: Icon, label, value, color }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-outline shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow group">
      <Icon size={24} className={`${color} mb-4 group-hover:scale-110 transition-transform`} />
      <div>
        <h5 className="text-[10px] uppercase tracking-widest text-slate-500 font-black mb-1">{label}</h5>
        <p className="text-xl font-bold text-slate-800">{value}</p>
      </div>
    </div>
  );
}
