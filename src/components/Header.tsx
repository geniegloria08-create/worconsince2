import React, { useState } from 'react';
import { CountryCode, RegionalConfig, UserProfile } from '../types';
import { REGIONAL_CONFIGS } from '../data/normsAndTemplates';
import { CountrySearchSelector } from './CountrySearchSelector';
import { getTranslation } from '../lib/translations';
import {
  RefreshCw,
  Eye,
  AlertTriangle,
  Download,
  Menu,
  Sparkles,
  BookOpen,
  LogIn,
  FolderOpen,
  ShieldAlert,
  Home,
  X,
  ChevronRight,
  Globe,
  Sliders,
} from 'lucide-react';

interface HeaderProps {
  currentView: 'home' | 'my-docs' | 'templates' | 'editor' | 'admin';
  setCurrentView: (view: 'home' | 'my-docs' | 'templates' | 'editor' | 'admin') => void;
  selectedCountry: CountryCode;
  setSelectedCountry: (code: CountryCode) => void;
  selectedNorm: string;
  setSelectedNorm: (norm: string) => void;
  isFocusMode: boolean;
  setIsFocusMode: (val: boolean | ((prev: boolean) => boolean)) => void;
  onOpenExportModal: () => void;
  onOpenPanicButton: () => void;
  onToggleLeftSidebarMobile: () => void;
  onToggleRightSidebarMobile: () => void;
  onOpenAuthModal: () => void;
  currentUser: UserProfile | null;
  isSyncing?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  selectedCountry,
  setSelectedCountry,
  selectedNorm,
  setSelectedNorm,
  isFocusMode,
  setIsFocusMode,
  onOpenExportModal,
  onOpenPanicButton,
  onToggleLeftSidebarMobile,
  onToggleRightSidebarMobile,
  onOpenAuthModal,
  currentUser,
  isSyncing = false,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const currentConfig: RegionalConfig = REGIONAL_CONFIGS[selectedCountry] || REGIONAL_CONFIGS.BR;
  const t = getTranslation(selectedCountry);

  const navigateTo = (view: 'home' | 'my-docs' | 'templates' | 'editor' | 'admin') => {
    setCurrentView(view);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/90 text-white border-b border-slate-800/80 shadow-2xl transition-all duration-300 w-full">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
            
            {/* Left side: Mobile Menu Trigger + Logo */}
            <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
              {currentView === 'editor' && (
                <button
                  onClick={onToggleLeftSidebarMobile}
                  className="lg:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 border border-slate-800 transition-all focus:outline-none"
                  title="Estrutura do Trabalho"
                >
                  <Sliders className="w-4 h-4 text-emerald-400" />
                </button>
              )}

              {/* Main Mobile Navigation Menu Drawer Button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white bg-slate-900 border border-slate-800 focus:outline-none active:scale-95 transition-all"
                title="Abrir Menu de Navegação"
              >
                <Menu className="w-5 h-5 text-emerald-400" />
              </button>

              <button
                onClick={() => navigateTo('home')}
                className="flex items-center space-x-2.5 text-left group focus:outline-none"
              >
                <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-gradient-to-br from-emerald-400 via-blue-600 to-indigo-600 p-[1.5px] shadow-lg shadow-emerald-950/40 group-hover:scale-105 transition-all duration-300">
                  <div className="w-full h-full bg-slate-950 rounded-[10px] sm:rounded-[14px] flex items-center justify-center">
                    <span className="font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400 text-base sm:text-lg">w</span>
                  </div>
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 sm:w-2.5 sm:h-2.5 bg-emerald-400 rounded-full animate-pulse border-2 border-slate-950" />
                </div>

                <div className="flex flex-col">
                  <span className="font-extrabold text-base sm:text-xl tracking-tight text-white group-hover:text-emerald-400 transition-colors">
                    worconsince
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-emerald-400/90 font-semibold tracking-wider uppercase hidden xs:inline-block">
                    Mentoria & Formatação
                  </span>
                </div>
              </button>

              {/* Awwwards-Style Desktop Pill Navigation with Focus Hover Dimming */}
              <nav className="hidden md:flex items-center ml-2 lg:ml-4 bg-slate-900/90 border border-slate-800/80 p-1 rounded-full shadow-inner group/nav">
                <button
                  onClick={() => navigateTo('home')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all duration-200 cursor-pointer ${
                    currentView === 'home'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-950/50 scale-[1.02]'
                      : 'text-slate-400 group-hover/nav:opacity-60 hover:!opacity-100 hover:text-white hover:bg-slate-800/80 hover:scale-[1.02]'
                  }`}
                >
                  {t.navHome}
                </button>
                <button
                  onClick={() => navigateTo('my-docs')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all duration-200 flex items-center space-x-1.5 cursor-pointer ${
                    currentView === 'my-docs'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-950/50 scale-[1.02]'
                      : 'text-slate-400 group-hover/nav:opacity-60 hover:!opacity-100 hover:text-white hover:bg-slate-800/80 hover:scale-[1.02]'
                  }`}
                >
                  <FolderOpen className="w-3.5 h-3.5 text-blue-400" />
                  <span>{t.navMyDocs}</span>
                </button>
                <button
                  onClick={() => navigateTo('templates')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all duration-200 flex items-center space-x-1.5 cursor-pointer ${
                    currentView === 'templates'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-950/50 scale-[1.02]'
                      : 'text-slate-400 group-hover/nav:opacity-60 hover:!opacity-100 hover:text-white hover:bg-slate-800/80 hover:scale-[1.02]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t.navTemplates}</span>
                </button>
                <button
                  onClick={() => navigateTo('editor')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all duration-200 flex items-center space-x-1.5 cursor-pointer ${
                    currentView === 'editor'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-950/50 scale-[1.02]'
                      : 'text-slate-400 group-hover/nav:opacity-60 hover:!opacity-100 hover:text-white hover:bg-slate-800/80 hover:scale-[1.02]'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>{t.navEditor}</span>
                </button>
                <button
                  onClick={() => navigateTo('admin')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all duration-200 flex items-center space-x-1.5 border cursor-pointer ${
                    currentView === 'admin'
                      ? 'bg-gradient-to-r from-rose-600 via-indigo-600 to-amber-500 text-white border-rose-500 shadow-lg shadow-rose-950/50 scale-[1.02]'
                      : 'bg-rose-950/40 text-rose-300 border-rose-900/60 group-hover/nav:opacity-60 hover:!opacity-100 hover:bg-rose-900/80 hover:text-white hover:scale-[1.02]'
                  }`}
                  title="Painel Admin"
                >
                  <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                  <span>Admin</span>
                </button>
              </nav>
            </div>

            {/* Right side actions */}
            <div className="flex items-center space-x-1.5 sm:space-x-2 shrink-0">
              
              {/* Country Selector */}
              <div className="shrink-0">
                <CountrySearchSelector
                  selectedCountry={selectedCountry}
                  onSelectCountry={setSelectedCountry}
                  selectedNorm={selectedNorm}
                  onSelectNorm={setSelectedNorm}
                  isLocked={currentView === 'editor'}
                />
              </div>

              {/* Direct Admin Panel Button (Always accessible) */}
              <button
                onClick={() => navigateTo('admin')}
                className={`text-xs px-2.5 py-1.5 rounded-full font-bold flex items-center space-x-1.5 border transition-all shadow-sm active:scale-95 shrink-0 ${
                  currentView === 'admin'
                    ? 'bg-gradient-to-r from-rose-600 via-pink-600 to-amber-600 text-white border-rose-500 shadow-lg shadow-rose-950/50'
                    : 'bg-rose-950/40 text-rose-300 border-rose-900/60 hover:bg-rose-900/60'
                }`}
                title="Painel de Controlo Central (Admin)"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                <span className="hidden xs:inline font-extrabold text-[11px]">Admin</span>
              </button>

              {/* Account / Login Trigger Button */}
              <button
                onClick={onOpenAuthModal}
                className="bg-slate-900/90 hover:bg-slate-800 text-slate-200 text-xs px-2.5 py-1.5 rounded-full font-bold flex items-center space-x-1.5 border border-slate-800/80 transition-all shadow-sm hover:border-slate-700 active:scale-95 shrink-0"
                title="Acessar Conta / Sincronização Google Drive"
              >
                {currentUser ? (
                  <>
                    <div className="w-5 h-5 rounded-full bg-gradient-to-r from-emerald-400 to-teal-500 text-slate-950 flex items-center justify-center font-black text-[10px] shadow">
                      {currentUser.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden sm:inline font-bold text-white max-w-[80px] truncate">
                      {currentUser.name}
                    </span>
                  </>
                ) : (
                  <>
                    <LogIn className="w-3.5 h-3.5 text-blue-400" />
                    <span className="hidden sm:inline font-bold">{t.navLogin}</span>
                  </>
                )}
              </button>

              {/* Direct Editor Launch Button (PROMINENT ON MOBILE) */}
              {currentView !== 'editor' && (
                <button
                  onClick={() => navigateTo('editor')}
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 text-xs px-3 py-1.5 rounded-full font-black flex items-center space-x-1.5 shadow-lg shadow-emerald-950/60 active:scale-95 transition-all shrink-0 border border-emerald-400/50"
                  title="Abrir Editor de Trabalhos"
                >
                  <Sparkles className="w-3.5 h-3.5 fill-slate-950 text-slate-950" />
                  <span className="font-extrabold text-[11px] sm:text-xs">Editor</span>
                </button>
              )}

              {/* Editor View Contextual Actions */}
              {currentView === 'editor' && (
                <div className="flex items-center space-x-1.5">
                  <button
                    onClick={() => setIsFocusMode((prev) => !prev)}
                    className={`hidden lg:flex px-3 py-1.5 rounded-full text-xs font-bold items-center space-x-1.5 border transition-all ${
                      isFocusMode
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-md shadow-amber-950/50'
                        : 'bg-slate-900/90 hover:bg-slate-800 text-slate-300 border-slate-800'
                    }`}
                    title="Modo Foco Sem Distrações"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{isFocusMode ? 'Modo Foco On' : 'Modo Foco'}</span>
                  </button>

                  <button
                    onClick={onOpenPanicButton}
                    className="hidden lg:flex bg-rose-950/70 hover:bg-rose-900/90 text-rose-200 border border-rose-800 text-xs px-3 py-1.5 rounded-full font-bold items-center space-x-1.5 transition-all shadow-sm"
                    title="Restaurar Estilos do Documento"
                  >
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                    <span>{t.panicButton}</span>
                  </button>

                  <button
                    onClick={onOpenExportModal}
                    className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs px-3 py-1.5 rounded-full font-extrabold flex items-center space-x-1.5 transition-all shadow-lg shadow-emerald-950/50 active:scale-95 shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">{t.exportButton}</span>
                  </button>

                  <button
                    onClick={onToggleRightSidebarMobile}
                    className="lg:hidden p-2 rounded-xl bg-indigo-950/80 border border-indigo-700 text-indigo-300"
                    title="Worconsince Advisor IA"
                  >
                    <Sparkles className="w-4 h-4 text-amber-400" />
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      </header>

      {/* MOBILE SLIDE-OVER NAVIGATION DRAWER */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex justify-start md:hidden animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-4/5 max-w-xs bg-slate-950 border-r border-slate-800/90 h-full p-5 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-left duration-300 text-white shadow-2xl"
          >
            <div className="space-y-6">
              
              {/* Drawer Top Header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400 to-blue-600 flex items-center justify-center font-black text-slate-950 text-sm">
                    w
                  </div>
                  <span className="font-extrabold text-base text-white">worconsince</span>
                </div>

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Navigation Links */}
              <div className="space-y-2">
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-500 px-3">
                  Navegação Principal
                </p>

                <button
                  onClick={() => navigateTo('home')}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-bold transition-all ${
                    currentView === 'home'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-950/50'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Home className="w-4 h-4 text-emerald-400" />
                    <span>Página Inicial</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>

                <button
                  onClick={() => navigateTo('my-docs')}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-bold transition-all ${
                    currentView === 'my-docs'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-950/50'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <FolderOpen className="w-4 h-4 text-blue-400" />
                    <span>Meus Trabalhos</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>

                <button
                  onClick={() => navigateTo('templates')}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-bold transition-all ${
                    currentView === 'templates'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-950/50'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <BookOpen className="w-4 h-4 text-emerald-400" />
                    <span>Catálogo de Modelos</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>

                <button
                  onClick={() => navigateTo('editor')}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-bold transition-all ${
                    currentView === 'editor'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-950/50'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Editor de Texto A4</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>

                <button
                  onClick={() => navigateTo('admin')}
                  className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-bold transition-all ${
                    currentView === 'admin'
                      ? 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-lg shadow-rose-950/50'
                      : 'text-slate-300 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <ShieldAlert className="w-4 h-4 text-rose-400" />
                    <span>Painel Admin</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </button>
              </div>

              {/* Drawer Config Info */}
              <div className="p-3 bg-slate-900/80 rounded-2xl border border-slate-800/80 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-400 flex items-center space-x-1.5">
                    <Globe className="w-3.5 h-3.5 text-blue-400" />
                    <span>Região Padrão:</span>
                  </span>
                  <span className="text-emerald-400">{currentConfig.flag} {currentConfig.name}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-slate-400">Norma Ativa:</span>
                  <span className="text-amber-400 font-mono">{selectedNorm}</span>
                </div>
              </div>

            </div>

            {/* Drawer Bottom Action */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuthModal();
                }}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 text-white"
              >
                <LogIn className="w-4 h-4 text-blue-400" />
                <span>{currentUser ? currentUser.name : t.navLogin}</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};



