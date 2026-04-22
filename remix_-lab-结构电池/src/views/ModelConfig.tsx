import { motion } from "motion/react";
import { SlidersHorizontal, Layers, Zap, Thermometer, DraftingCompass, Network, ChevronLeft, ShieldAlert, Info, FlaskConical, Cpu, Activity } from "lucide-react";

export default function ModelConfig() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex-1 p-8 overflow-y-auto bg-background"
    >
      {/* Page Header */}
      <div className="mb-12">
        <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-primary mb-2 block">配置工作区</span>
        <h2 className="text-4xl font-black text-slate-800 tracking-tight">模型配置</h2>
      </div>

      {/* Stepper Container */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
        <div className="bg-white p-4 rounded-xl flex items-center gap-4 opacity-60 border border-outline">
          <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-xs font-mono font-bold">01</div>
          <span className="text-sm font-medium tracking-tight">几何定义</span>
        </div>
        <div className="bg-primary/5 p-4 rounded-xl flex items-center gap-4 border border-primary/20 shadow-sm">
          <div className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center text-xs font-mono font-bold">02</div>
          <span className="text-sm font-bold tracking-tight text-primary">物理场耦合</span>
        </div>
        <div className="bg-white p-4 rounded-xl flex items-center gap-4 opacity-40 border border-outline">
          <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-xs font-mono font-bold">03</div>
          <span className="text-sm font-medium tracking-tight">边界条件</span>
        </div>
        <div className="bg-white p-4 rounded-xl flex items-center gap-4 opacity-40 border border-outline">
          <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-xs font-mono font-bold">04</div>
          <span className="text-sm font-medium tracking-tight">求解器设置</span>
        </div>
      </div>

      {/* Configuration Grid */}
      <div className="grid grid-cols-12 gap-8 items-start">
        {/* Left: Physics Fields Toggle */}
        <div className="col-span-12 lg:col-span-5 space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-outline">
            <h3 className="text-lg font-bold mb-6 text-slate-800 flex items-center gap-3 tracking-tight">
              <Layers className="text-primary" size={20} />
              物理场选择
            </h3>
            <div className="space-y-4">
              <PhysicsToggle icon={Zap} label="电化学 (Electrochemical)" color="text-indigo-600" checked />
              <PhysicsToggle icon={Thermometer} label="热传导 (Thermal)" color="text-rose-500" checked />
              <PhysicsToggle icon={DraftingCompass} label="固态力学 (Solid Mechanics)" color="text-emerald-500" />
            </div>
          </div>

          {/* Visual Preview Placeholder */}
          <div className="aspect-video bg-slate-900 rounded-2xl relative overflow-hidden group shadow-lg">
            <img
              className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-700"
              alt="3D structural battery mesh"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNgy5q9fTCHkQppWM6DNRr_WND_zT1kryTrALUYKrPD49U9blNyzuybcOA__drNtuiCp-h-GFhTkKwLatHzmWeNhvZ5Wwk_Q1X-sSCzW1C9AFnlZGHnbuT6ZNxU0D77NbCEJ0usCu_MiGGoTJZOjNwrPOTzQW6wt5v-ZPKGfzyEM5_xxmsziaBGN66E_QOSzc9hVBJjItcIVnMjZmMXf--VInJNLgCiFpOuJ1h1U7yPRJ9Ej-rr1PzZQaNGtarNYUj1juphNxSPTU"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-90"></div>
            <div className="absolute bottom-6 left-6">
              <p className="text-[10px] font-black tracking-widest text-primary mb-1 uppercase">耦合预览</p>
              <p className="text-sm font-medium text-white/80">实时耦合云图预览</p>
            </div>
          </div>
        </div>

        {/* Right: Coupling Parameters */}
        <div className="col-span-12 lg:col-span-7">
          <div className="bg-white p-8 rounded-2xl relative overflow-hidden border border-outline shadow-sm">
            <Network className="absolute top-0 right-0 p-4 opacity-[0.03] text-primary pointer-events-none" size={160} />
            <h3 className="text-lg font-bold mb-8 text-slate-800 flex items-center gap-3 tracking-tight">
              <SlidersHorizontal className="text-primary" size={20} />
              耦合参数设置
            </h3>

            <div className="grid grid-cols-2 gap-8">
              <ParameterInput label="电-热耦合系数 (k_et)" value="0.00425" unit="W/(m²·K)" />
              <ParameterInput label="扩散诱导应力常数 (Ω)" value="3.49e-6" unit="m³/mol" />
              <ParameterInput label="热膨胀系数 (α_t)" value="2.35e-5" unit="1/K" />
              <ParameterInput label="电荷交换电流密度 (i_0)" value="1.20" unit="A/m²" />
            </div>

            {/* Technical Warning */}
            <div className="mt-12 p-4 bg-amber-50 border border-amber-100 rounded-xl text-amber-800 flex gap-4">
              <ShieldAlert className="text-amber-500 shrink-0" size={24} />
              <div>
                <p className="text-sm font-bold">非线性耦合警告</p>
                <p className="text-xs opacity-80 mt-1">当前选择的物理场耦合将启用非线性迭代求解，可能会显著增加计算时间。</p>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-12 flex justify-between items-center border-t border-outline pt-8">
              <button className="text-slate-500 hover:text-slate-800 text-sm font-bold transition-colors flex items-center gap-2">
                <ChevronLeft size={16} /> 上一步
              </button>
              <button className="bg-primary text-white px-10 py-3 rounded-xl text-sm font-bold tracking-tight active:scale-95 transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30">
                保存并进入下一步
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Telemetry Overlay (Bottom Right) */}
      <div className="fixed bottom-8 right-8 bg-white/80 backdrop-blur-lg p-5 rounded-2xl border border-outline min-w-[260px] z-50 shadow-xl">
        <div className="flex items-center justify-between mb-5">
          <span className="text-[10px] font-black tracking-widest text-primary uppercase">实验室遥测</span>
          <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
        </div>
        <div className="space-y-4">
          <TelemetryBar label="内存占用" value="14.2" max="32" unit="GB" percent={45} />
          <TelemetryBar label="GPU 负载" value="28" unit="%" percent={28} color="bg-tertiary" />
        </div>
      </div>
    </motion.div>
  );
}

function PhysicsToggle({ icon: Icon, label, color, checked = false }: any) {
  return (
    <label className="flex items-center justify-between p-4 rounded-xl bg-slate-50 cursor-pointer hover:bg-slate-100 transition-all group border border-outline-variant/10">
      <div className="flex items-center gap-4">
        <Icon className={color} size={20} />
        <span className="font-semibold text-sm text-slate-700">{label}</span>
      </div>
      <div className="relative inline-flex items-center cursor-pointer">
        <input defaultChecked={checked} className="sr-only peer" type="checkbox" />
        <div className="w-11 h-6 bg-slate-200 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
      </div>
    </label>
  );
}

function ParameterInput({ label, value, unit }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest block">{label}</label>
      <div className="bg-slate-50 h-12 flex items-center px-4 rounded-lg group focus-within:ring-2 focus-within:ring-primary/20 border border-transparent focus-within:bg-white focus-within:shadow-sm transition-all shadow-inner">
        <input className="bg-transparent border-none focus:ring-0 w-full text-slate-800 font-mono text-sm" type="text" defaultValue={value} />
        <span className="text-[10px] font-bold text-slate-400 ml-2 whitespace-nowrap uppercase">{unit}</span>
      </div>
    </div>
  );
}

function TelemetryBar({ label, value, max, unit, percent, color = "bg-primary" }: any) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{label}</span>
        <span className="text-[11px] font-mono font-bold text-slate-800">{value} {max ? `/ ${max}` : ''} {unit}</span>
      </div>
      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          className={`${color} h-full`}
        ></motion.div>
      </div>
    </div>
  );
}
