/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Plus, Menu, X } from "lucide-react";
import Sidebar, { ViewType } from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./views/Dashboard";
import Materials from "./views/Materials";
import ModelConfig from "./views/ModelConfig";
import SimMonitor from "./views/SimMonitor";
import Analysis from "./views/Analysis";
import DamagePrediction from "./views/DamagePrediction";

import Landing from "./views/Landing";

import { AuthProvider, useAuth } from "./context/AuthContext";

function AppContent() {
  const { user, login, loading } = useAuth();
  const [currentView, setCurrentView] = useState<ViewType>("landing");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case "landing":
        return <Landing onEnter={() => {
          if (user) {
            setCurrentView("dashboard");
          } else {
            login().then(() => setCurrentView("dashboard"));
          }
        }} />;
      case "dashboard":
        return <Dashboard />;
      case "materials":
        return <Materials />;
      case "config":
        return <ModelConfig />;
      case "monitor":
        return <SimMonitor />;
      case "analysis":
        return <Analysis />;
      case "damage":
        return <DamagePrediction />;
      default:
        return <Dashboard />;
    }
  };

  const getViewTitle = () => {
    switch (currentView) {
      case "landing":
        return "";
      case "dashboard":
        return "控制面板";
      case "materials":
        return "材料库 / 数据库浏览器";
      case "config":
        return "配置工作区";
      case "monitor":
        return "仿真监控";
      case "analysis":
        return "数据后处理 / 分析";
      case "damage":
        return "失效预测与损伤分析";
      default:
        return "工业实验室";
    }
  };

  const isLanding = currentView === "landing";

  return (
    <div className={`flex bg-background min-h-screen text-on-surface font-sans selection:bg-primary/30 antialiased overflow-hidden ${isLanding ? 'w-full' : ''}`}>
      {/* Sidebar Navigation */}
      {!isLanding && (
        <Sidebar 
          currentView={currentView} 
          setView={(view) => {
            setCurrentView(view);
            setIsSidebarOpen(false);
          }} 
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && !isLanding && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className={`${isLanding ? 'w-full' : 'lg:ml-64 flex-1'} h-screen flex flex-col relative overflow-hidden`}>
        {/* Decorative Grid Background */}
        {!isLanding && <div className="absolute inset-0 grid-bg pointer-events-none opacity-[0.03] -z-10"></div>}
        
        {/* Top App Bar */}
        {!isLanding && (
          <Header 
            title={getViewTitle()} 
            onMenuClick={() => setIsSidebarOpen(true)}
          />
        )}

        {/* Dynamic Viewport */}
        <div className="flex-1 relative overflow-y-auto no-scrollbar">
          {renderView()}
          
          {/* Subtle Accent Orbs */}
          {!isLanding && (
            <div className="absolute inset-0 -z-20 pointer-events-none overflow-hidden">
              <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] -mr-48 -mt-48"></div>
              <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-tertiary/10 rounded-full blur-[120px] -ml-24 -mb-24"></div>
            </div>
          )}
        </div>

        {/* Global Contextual FAB */}
        {!isLanding && (
          <button className="fixed bottom-8 right-8 w-14 h-14 primary-gradient text-on-primary rounded-full shadow-[0_20px_50px_rgba(183,200,222,0.3)] flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50 group">
            <Plus size={32} className="group-hover:rotate-90 transition-transform duration-300" />
          </button>
        )}
      </main>


      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

