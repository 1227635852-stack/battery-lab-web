import { motion } from "motion/react";
import { ArrowRight, Box, Zap, Cpu, Shield, Database, Activity, ChevronRight } from "lucide-react";

import { useAuth } from "../context/AuthContext";

interface LandingProps {
  onEnter: () => void;
}

export default function Landing({ onEnter }: LandingProps) {
  const { user, login } = useAuth();
  
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-primary/30 selection:text-white overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] opacity-50 animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-tertiary/10 rounded-full blur-[120px] opacity-30"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
        <div className="absolute inset-0 grid-bg opacity-[0.05]"></div>
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 lg:px-20 py-8 max-w-screen-2xl mx-auto">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center font-bold text-xl shadow-lg shadow-primary/20">L</div>
          <span className="text-2xl font-bold tracking-tight">Lab.Structural</span>
        </div>
        <div className="hidden md:flex items-center space-x-10 text-sm font-medium tracking-widest uppercase text-white/60">
          <a href="#" className="hover:text-primary transition-colors">技术</a>
          <a href="#" className="hover:text-primary transition-colors">材料</a>
          <a href="#" className="hover:text-primary transition-colors">案例</a>
        </div>
        <button 
          onClick={onEnter}
          className="px-6 py-2.5 bg-white text-black font-bold rounded-full hover:bg-primary hover:text-white transition-all flex items-center gap-2 group"
        >
          {user ? '进入实验室' : '立即登录'} <Box size={18} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </nav>

      {/* Hero */}
      <main className="relative z-10 px-6 lg:px-20 pt-20 pb-32 max-w-screen-2xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-tertiary animate-pulse"></span>
          <span className="text-white/70">v3.0 仿真引擎已上线</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-5xl lg:text-8xl font-black tracking-tighter leading-[0.9] mb-10 max-w-5xl"
        >
          重新定义<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-white to-tertiary">储能与结构</span> 的边界
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-white/60 text-lg lg:text-xl max-w-2xl font-light leading-relaxed mb-12"
        >
          高精度结构电池仿真与材料智能工作站。为下一代航空航天与高端制造提供材料级的各向异性扩散分析与失效预测。
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-6 mb-24"
        >
          <button 
            onClick={onEnter}
            className="px-10 py-5 bg-primary text-white font-black text-lg rounded-2xl shadow-2xl shadow-primary/40 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
          >
            开启实验室终端 <ArrowRight />
          </button>
          <button className="px-10 py-5 bg-white/5 border border-white/10 text-white font-bold text-lg rounded-2xl hover:bg-white/10 transition-all">
            查看技术白皮书
          </button>
        </motion.div>

        {/* Feature Bento Preview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full text-left">
          <FeatureCard 
            icon={Zap} 
            title="毫秒级并行仿真" 
            desc="基于 GPU 加速的有限元多物理场耦合，支持百万级节点实时解算。"
          />
          <FeatureCard 
            icon={Database} 
            title="材料智能数据库" 
            desc="覆盖 500+ 复合材料与离子电解质参数模型，支持 AI 预测辅助。"
          />
          <FeatureCard 
            icon={Shield} 
            title="零偏差失效分析" 
            desc="亚微米级损伤演化预测，显著降低物理原型测试成本。"
          />
        </div>
      </main>

      {/* Footer / Stats */}
      <div className="relative z-10 border-t border-white/5 py-12 px-6 lg:px-20 mt-20">
        <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex gap-20">
            <StatItem label="有效节点数" value="10.2M+" />
            <StatItem label="平均误差率" value="<0.02%" />
            <StatItem label="企业用户" value="85+" />
          </div>
          <div className="text-white/40 text-xs font-mono">
            EST. 2024 • STRUCTURAL ENERGY SOLUTIONS
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }: any) {
  return (
    <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/50 transition-colors group">
      <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all mb-6">
        <Icon size={24} />
      </div>
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
        {title} <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
      </h3>
      <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function StatItem({ label, value }: any) {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] uppercase tracking-widest text-white/40 mb-1 font-bold">{label}</span>
      <span className="text-2xl font-black text-white">{value}</span>
    </div>
  );
}
