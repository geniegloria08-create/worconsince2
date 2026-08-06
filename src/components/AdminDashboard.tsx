import React, { useState } from 'react';
import {
  PaymentProofItem,
  EcosystemUser,
  BlacklistItem,
  LiveFraudAlert,
  EcosystemMetrics,
  GlobalEcosystemConfig,
  ProofStatus,
  ConfidenceLevel,
  CountryCode,
  AcademicTemplate,
} from '../types';
import { REGIONAL_CONFIGS } from '../data/normsAndTemplates';
import {
  ShieldAlert,
  ShieldCheck,
  Activity,
  Users,
  Search,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Ban,
  RefreshCw,
  Eye,
  Settings,
  DollarSign,
  Smartphone,
  Lock,
  Globe,
  FileText,
  Clock,
  Sparkles,
  ChevronRight,
  UserX,
  ExternalLink,
  Sliders,
  Send,
  X,
  Plus,
  Trash2,
  Check,
  AlertOctagon,
  Key,
  Database,
  Cpu,
  Download,
  MapPin,
  BarChart2,
  SlidersHorizontal,
  BookOpen,
} from 'lucide-react';

interface AdminDashboardProps {
  metrics: EcosystemMetrics;
  proofs: PaymentProofItem[];
  users: EcosystemUser[];
  blacklist: BlacklistItem[];
  liveAlerts: LiveFraudAlert[];
  config: GlobalEcosystemConfig;
  templates: AcademicTemplate[];
  
  onApproveProof: (proofId: string) => void;
  onRequestResubmit: (proofId: string, notes: string) => void;
  onExecuteFullBan: (proofIdOrUserId: string, reason: string) => void;
  onUpdateUserTrustScore: (userId: string, newScore: number, isPro: boolean) => void;
  onRemoveBlacklistItem: (id: string) => void;
  onAddBlacklistItem: (item: Omit<BlacklistItem, 'id' | 'bannedAt' | 'bannedBy' | 'active'>) => void;
  onUpdateConfig: (newConfig: GlobalEcosystemConfig) => void;
  onAddTemplate: (newTemplate: AcademicTemplate) => void;
  onDeleteTemplate: (templateId: string) => void;
  onCloseAdmin: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  metrics,
  proofs,
  users,
  blacklist,
  liveAlerts,
  config,
  templates = [],
  onApproveProof,
  onRequestResubmit,
  onExecuteFullBan,
  onUpdateUserTrustScore,
  onRemoveBlacklistItem,
  onAddBlacklistItem,
  onUpdateConfig,
  onAddTemplate,
  onDeleteTemplate,
  onCloseAdmin,
}) => {
  const [activeTab, setActiveTab] = useState<'metrics' | 'audit' | 'users' | 'security' | 'config' | 'countries' | 'works'>('audit');
  const [selectedAdminCountry, setSelectedAdminCountry] = useState<CountryCode | 'ALL'>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [confidenceFilter, setConfidenceFilter] = useState<'all' | 'green' | 'yellow' | 'red'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'resubmit_requested' | 'banned'>('all');
  const [countryViewMode, setCountryViewMode] = useState<'grid' | 'table'>('grid');

  // Work Templates Admin Form State
  const [isCreateTemplateOpen, setIsCreateTemplateOpen] = useState(false);
  const [tplCategoryFilter, setTplCategoryFilter] = useState<string>('todos');
  const [tplTitle, setTplTitle] = useState('');
  const [tplCategory, setTplCategory] = useState<AcademicTemplate['category']>('monografia');
  const [tplInstitution, setTplInstitution] = useState('');
  const [tplInstitutionName, setTplInstitutionName] = useState('');
  const [tplDescription, setTplDescription] = useState('');
  const [tplNorms, setTplNorms] = useState('Norma ABNT, Vancouver');
  const [tplBadge, setTplBadge] = useState('Novo Modelo Oficial');
  const [tplPageEstimate, setTplPageEstimate] = useState('20 - 40 páginas');
  const [tplSelectedCountries, setTplSelectedCountries] = useState<CountryCode[]>(['CD', 'CG', 'GA', 'MZ', 'BR', 'AO']);
  const [tplSections, setTplSections] = useState<
    { title: string; type: 'pre' | 'text' | 'post'; previewSnippet: string }[]
  >([
    { title: 'Capa, Folha de Rosto & Resumo', type: 'pre', previewSnippet: 'Elementos pré-textuais obrigatórios da norma...' },
    { title: 'Capítulo 1: Introdução & Problématique', type: 'text', previewSnippet: '1.1 Contexto e Justificativa da Pesquisa...' },
    { title: 'Capítulo 2: Revisor de Literatura & Metodologia', type: 'text', previewSnippet: '2.1 Quadro Conceitual e Abordagem...' },
    { title: 'Referências Bibliográficas & Anexos', type: 'post', previewSnippet: 'Fontes citadas segundo norma oficial...' },
  ]);

  // Country-Specific Custom Settings
  const [countrySettings, setCountrySettings] = useState<Record<string, { boaFeEnabled: boolean; ocrRigor: 'strict' | 'balanced' | 'low'; receivingAccount: string }>>({
    CD: { boaFeEnabled: true, ocrRigor: 'strict', receivingAccount: '+243810009900 (MTN MoMo / Airtel)' },
    CG: { boaFeEnabled: true, ocrRigor: 'balanced', receivingAccount: '+24206000000 (MTN MoMo)' },
    GA: { boaFeEnabled: true, ocrRigor: 'strict', receivingAccount: '+24107000000 (Airtel Money)' },
    MZ: { boaFeEnabled: true, ocrRigor: 'balanced', receivingAccount: '+25884000000 (M-Pesa)' },
    BR: { boaFeEnabled: true, ocrRigor: 'balanced', receivingAccount: 'worconsince@pix' },
    AO: { boaFeEnabled: true, ocrRigor: 'strict', receivingAccount: 'AO06.0040.0000.1234.5678.1018.9' },
  });

  // Selected Proof for Side-by-Side Visual Inspector Modal
  const [selectedProof, setSelectedProof] = useState<PaymentProofItem | null>(null);
  const [resubmitReasonInput, setResubmitReasonInput] = useState('Comprovativo parcial ou ilegível. Por favor anexe a imagem/extrato oficial em até 2 hours.');
  const [banReasonInput, setBanReasonInput] = useState('Fraude confirmada por adulteração de comprovativo / reutilização de hash de transação.');

  // Selected User for Trust Score Adjustment Modal
  const [selectedUser, setSelectedUser] = useState<EcosystemUser | null>(null);
  const [userTrustScoreSlider, setUserTrustScoreSlider] = useState<number>(80);
  const [userProStatus, setUserProStatus] = useState<boolean>(true);

  // New Blacklist item form state
  const [isAddBlacklistOpen, setIsAddBlacklistOpen] = useState(false);
  const [newBlkType, setNewBlkType] = useState<BlacklistItem['type']>('phone');
  const [newBlkValue, setNewBlkValue] = useState('');
  const [newBlkReason, setNewBlkReason] = useState('');

  // Config local state editing
  const [localConfig, setLocalConfig] = useState<GlobalEcosystemConfig>(config);
  const [savedConfigToast, setSavedConfigToast] = useState(false);

  // Filtered Proofs with Country Selector Support
  const filteredProofs = proofs.filter((p) => {
    const matchesCountry = selectedAdminCountry === 'ALL' || p.countryCode === selectedAdminCountry;
    const matchesSearch =
      p.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.userPhone.includes(searchTerm) ||
      p.ocrExtracted.transactionCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesConfidence = confidenceFilter === 'all' || p.confidenceLevel === confidenceFilter;
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    return matchesCountry && matchesSearch && matchesConfidence && matchesStatus;
  });

  // Filtered Users with Country Selector Support
  const filteredUsers = users.filter((u) => {
    const matchesCountry = selectedAdminCountry === 'ALL' || u.countryCode === selectedAdminCountry;
    const matchesSearch =
      u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      u.phone.includes(searchTerm) ||
      u.institution.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCountry && matchesSearch;
  });

  // Filtered Blacklist
  const filteredBlacklist = blacklist.filter((b) => {
    return (
      b.value.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.reason.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (b.linkedUserName && b.linkedUserName.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  // Supported Key Countries List for Country Analytics View
  const targetCountriesList = [
    REGIONAL_CONFIGS.CD,
    REGIONAL_CONFIGS.CG,
    REGIONAL_CONFIGS.GA,
    REGIONAL_CONFIGS.MZ,
    REGIONAL_CONFIGS.BR,
    REGIONAL_CONFIGS.AO,
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-rose-500 selection:text-white">
      
      {/* Admin Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 lg:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 via-indigo-600 to-amber-500 p-0.5 shadow-lg shadow-rose-950/50">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-rose-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="font-black text-lg tracking-tight text-white">WORCONSINCE ADMIN</h1>
              <span className="text-[10px] font-bold tracking-widest uppercase bg-rose-950 text-rose-300 border border-rose-800/60 px-2 py-0.5 rounded-full">
                PAINEL CENTRAL
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Gestão de Antifraude, Auditoria de Comprovativos & Trust Score
            </p>
          </div>
        </div>

        {/* System Health Status Indicator & Regional Selector */}
        <div className="flex items-center space-x-3">
          {/* Quick Regional Admin Filter */}
          <div className="flex items-center space-x-2 bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs">
            <Globe className="w-4 h-4 text-emerald-400" />
            <span className="text-slate-400 font-bold hidden lg:inline">Filtro País:</span>
            <select
              value={selectedAdminCountry}
              onChange={(e) => setSelectedAdminCountry(e.target.value as any)}
              className="bg-transparent text-white font-bold focus:outline-none cursor-pointer text-xs"
            >
              <option value="ALL" className="bg-slate-900 text-white">🌍 Todos os Países (Visão Geral)</option>
              <option value="CD" className="bg-slate-900 text-white">🇨🇩 RDC (Congo-Kinshasa)</option>
              <option value="CG" className="bg-slate-900 text-white">🇨🇬 Congo-Brazzaville</option>
              <option value="GA" className="bg-slate-900 text-white">🇬🇦 Gabão</option>
              <option value="MZ" className="bg-slate-900 text-white">🇲🇿 Moçambique</option>
              <option value="AO" className="bg-slate-900 text-white">🇦🇴 Angola</option>
              <option value="BR" className="bg-slate-900 text-white">🇧🇷 Brasil</option>
            </select>
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <div className="flex items-center space-x-2 text-xs bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-slate-300">
              <Cpu className="w-4 h-4 text-emerald-400" />
              <span>Edge: <strong className="text-emerald-400">{metrics?.edgeWorkerLatencyMs || 14}ms</strong></span>
            </div>
            <div className="flex items-center space-x-2 text-xs bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-slate-300">
              <Database className="w-4 h-4 text-blue-400" />
              <span>D1: <strong className="text-emerald-400">{(metrics?.databaseStatus || 'online').toUpperCase()}</strong></span>
            </div>
          </div>

          <button
            onClick={onCloseAdmin}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-xl text-xs font-bold border border-slate-700 transition-colors flex items-center space-x-1.5"
          >
            <X className="w-4 h-4" />
            <span>Sair do Admin</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-8 space-y-6">
        
        {/* Active Regional Filter Alert Banner */}
        {selectedAdminCountry !== 'ALL' && (
          <div className="p-3.5 bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-800/80 rounded-2xl flex flex-wrap items-center justify-between gap-3 text-xs shadow-lg animate-in fade-in duration-200">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-900/80 rounded-xl border border-blue-700 text-lg">
                {REGIONAL_CONFIGS[selectedAdminCountry]?.flag || '🌍'}
              </div>
              <div>
                <div className="font-black text-white text-sm flex items-center space-x-2">
                  <span>Modo Administrador Regional: {REGIONAL_CONFIGS[selectedAdminCountry]?.name}</span>
                  <span className="text-[10px] bg-blue-900 text-blue-200 px-2 py-0.5 rounded uppercase font-mono font-bold">
                    {REGIONAL_CONFIGS[selectedAdminCountry]?.currency}
                  </span>
                </div>
                <p className="text-slate-300 text-[11px] mt-0.5">
                  Exibindo dados específicos de {REGIONAL_CONFIGS[selectedAdminCountry]?.name}: {filteredProofs.length} comprovativos na fila, {filteredUsers.length} utilizadores ativos.
                </p>
              </div>
            </div>

            <button
              onClick={() => setSelectedAdminCountry('ALL')}
              className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center space-x-1 shadow transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Restaurar Visão Geral (Todos os Países)</span>
            </button>
          </div>
        )}

        {/* Navigation Tabs Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 p-2 rounded-2xl border border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setActiveTab('metrics')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                activeTab === 'metrics'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Visão Geral & Métricas</span>
            </button>

            <button
              onClick={() => setActiveTab('countries')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                activeTab === 'countries'
                  ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>Análise & Gestão por Países</span>
            </button>

            <button
              onClick={() => setActiveTab('audit')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all relative ${
                activeTab === 'audit'
                  ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Fila Antifraude & Comprovativos</span>
              {metrics.pendingAuditsCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-black flex items-center justify-center animate-pulse">
                  {metrics.pendingAuditsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                activeTab === 'users'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Utilizadores & Trust Score</span>
            </button>

            <button
              onClick={() => setActiveTab('security')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                activeTab === 'security'
                  ? 'bg-gradient-to-r from-purple-600 to-rose-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Lock className="w-4 h-4" />
              <span>Lista Negra & Banimentos</span>
            </button>

            <button
              onClick={() => setActiveTab('works')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                activeTab === 'works'
                  ? 'bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>Trabalhos & Modelos Públicos</span>
            </button>

            <button
              onClick={() => setActiveTab('config')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                activeTab === 'config'
                  ? 'bg-gradient-to-r from-slate-700 to-slate-800 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Configurações do Ecossistema</span>
            </button>
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Pesquisar utilizador, telefone ou código..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
            />
          </div>
        </div>

        {/* TAB 1: VISÃO GERAL EM TEMPO REAL */}
        {activeTab === 'metrics' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Utilizadores Ativos (Hoje)</span>
                  <div className="p-2 rounded-xl bg-blue-950/60 text-blue-400 border border-blue-800/50">
                    <Users className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-3xl font-black text-white">{metrics.activeUsersToday.toLocaleString()}</div>
                <p className="text-[11px] text-emerald-400 font-semibold flex items-center space-x-1">
                  <span>▲ +18% em relação a ontem</span>
                </p>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Vendas do Dia (Estimado)</span>
                  <div className="p-2 rounded-xl bg-emerald-950/60 text-emerald-400 border border-emerald-800/50">
                    <DollarSign className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-3xl font-black text-emerald-400">${metrics.todaySalesUsd.toFixed(2)}</div>
                <p className="text-[11px] text-slate-400 truncate">{metrics.todaySalesLocal}</p>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Fila Antifraude / Pendentes</span>
                  <div className="p-2 rounded-xl bg-amber-950/60 text-amber-400 border border-amber-800/50">
                    <Clock className="w-5 h-5" />
                  </div>
                </div>
                <div className="text-3xl font-black text-amber-400">{metrics.pendingAuditsCount}</div>
                <p className="text-[11px] text-amber-300 font-semibold">
                  {metrics.highRiskSuspectsCount} itens em <strong className="text-rose-400 font-black">Suspeita Crítica (Vermelho)</strong>
                </p>
              </div>

              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Taxa Aprovação vs Fraude</span>
                  <div className="p-2 rounded-xl bg-purple-950/60 text-purple-400 border border-purple-800/50">
                    <Activity className="w-5 h-5" />
                  </div>
                </div>
                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-emerald-400">{metrics.approvalRatePercent}%</span>
                  <span className="text-xs font-bold text-rose-400">({metrics.fraudRatePercent}% Fraude)</span>
                </div>
                <p className="text-[11px] text-slate-400">Total de Banimentos Ativos: <strong className="text-rose-400">{metrics.totalBannedUsers}</strong></p>
              </div>
            </div>

            {/* Live Alerts Feed & Operational Status */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Live Alerts Stream */}
              <div className="lg:col-span-2 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center space-x-2">
                    <ShieldAlert className="w-5 h-5 text-rose-400" />
                    <h3 className="font-bold text-white text-base">Feed de Alertas em Direto (Gemini Flash AI)</h3>
                  </div>
                  <span className="text-[11px] bg-rose-950 text-rose-300 border border-rose-800 px-2.5 py-1 rounded-full font-mono flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping inline-block"></span>
                    <span>LIVE OCR AUDIT</span>
                  </span>
                </div>

                <div className="space-y-3">
                  {liveAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-start justify-between space-x-4 hover:border-slate-700 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                              alert.severity === 'critical'
                                ? 'bg-rose-900 text-rose-200 border border-rose-700'
                                : 'bg-amber-900 text-amber-200 border border-amber-700'
                            }`}
                          >
                            {alert.severity}
                          </span>
                          <span className="text-xs font-bold text-white">{alert.userName} ({alert.userPhone})</span>
                          <span className="text-[10px] text-slate-500">{alert.timestamp}</span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">{alert.details}</p>
                      </div>

                      <button
                        onClick={() => {
                          const prf = proofs.find((p) => p.id === alert.proofId);
                          if (prf) {
                            setSelectedProof(prf);
                            setActiveTab('audit');
                          }
                        }}
                        className="px-3 py-1.5 bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-800 rounded-lg text-xs font-bold whitespace-nowrap"
                      >
                        Inspecionar
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ecosystem Operational Health */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3 flex items-center space-x-2">
                  <Globe className="w-4 h-4 text-blue-400" />
                  <span>Infraestrutura Edge Worconsince</span>
                </h3>

                <div className="space-y-3 text-xs">
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Borda Cloudflare Workers</span>
                      <span className="text-emerald-400 font-bold">100% Operacional</span>
                    </div>
                    <p className="text-[10px] text-slate-500">Execução Serverless com latência média de 18ms</p>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">OCR & Gemini Flash API</span>
                      <span className="text-emerald-400 font-bold">Ativo (gemini-3.6-flash)</span>
                    </div>
                    <p className="text-[10px] text-slate-500">Extração de dados de comprovativos & detecção de fraude</p>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Base de Dados Cloudflare D1 / KV</span>
                      <span className="text-emerald-400 font-bold">Sincronizado</span>
                    </div>
                    <p className="text-[10px] text-slate-500">Persistência de hashes e Blacklist central em milissegundos</p>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">Google Workspace API Proxy</span>
                      <span className="text-emerald-400 font-bold">Escopo drive.file</span>
                    </div>
                    <p className="text-[10px] text-slate-500">Proteção HTTP 429 via Cloudflare Queue com Backoff</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB: ANÁLISE E GESTÃO POR PAÍSES */}
        {activeTab === 'countries' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            
            {/* Header & View Mode Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 p-5 rounded-2xl border border-slate-800">
              <div>
                <h3 className="text-lg font-black text-white flex items-center space-x-2">
                  <Globe className="w-5 h-5 text-cyan-400" />
                  <span>Central de Gestão e Análise Regional por Países</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Análise comparativa de utilizadores, receitas, risco de fraude e parâmetros operacionais por país
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCountryViewMode('grid')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    countryViewMode === 'grid'
                      ? 'bg-cyan-600 text-white shadow-md'
                      : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                  }`}
                >
                  Cards por País
                </button>
                <button
                  onClick={() => setCountryViewMode('table')}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    countryViewMode === 'table'
                      ? 'bg-cyan-600 text-white shadow-md'
                      : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                  }`}
                >
                  Tabela Comparativa
                </button>
              </div>
            </div>

            {/* Regional KPI Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Polos Regionais Ativos</span>
                <div className="text-2xl font-black text-cyan-400 flex items-center space-x-2">
                  <span>6 Países</span>
                  <span className="text-xs font-normal text-slate-400">CD, CG, GA, MZ, BR, AO</span>
                </div>
                <p className="text-[11px] text-slate-400">Totalmente integrados com gateways de Mobile Money & PIX</p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Região Líder em Volume</span>
                <div className="text-2xl font-black text-emerald-400 flex items-center space-x-2">
                  <span>🇨🇩 RDC (Kinshasa)</span>
                </div>
                <p className="text-[11px] text-emerald-400 font-semibold">42% da receita total do ecossistema</p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Taxa de Liberação por Boa-Fé</span>
                <div className="text-2xl font-black text-amber-400">96.4% Média</div>
                <p className="text-[11px] text-slate-400">Acesso instantâneo ativado em todos os países</p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Risco Médio de Adulteração</span>
                <div className="text-2xl font-black text-rose-400">3.6% Detectado</div>
                <p className="text-[11px] text-slate-400">Bloqueado automaticamente por hash & OCR</p>
              </div>
            </div>

            {/* Country Cards Grid View or Table View */}
            {countryViewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {targetCountriesList.map((country) => {
                  const countryProofs = proofs.filter((p) => p.countryCode === country.code);
                  const countryUsers = users.filter((u) => u.countryCode === country.code);
                  const pendingCount = countryProofs.filter((p) => p.status === 'pending').length;
                  const redCount = countryProofs.filter((p) => p.confidenceLevel === 'red' || p.status === 'banned').length;
                  const fraudRate = countryProofs.length > 0 ? Math.round((redCount / countryProofs.length) * 100) : 0;
                  const avgTrust = countryUsers.length > 0 ? Math.round(countryUsers.reduce((s, u) => s + u.trustScore, 0) / countryUsers.length) : 85;
                  const currentSetting = countrySettings[country.code] || { boaFeEnabled: true, ocrRigor: 'balanced', receivingAccount: '+243...' };

                  return (
                    <div
                      key={country.code}
                      className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between shadow-lg"
                    >
                      <div>
                        {/* Country Header */}
                        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                          <div className="flex items-center space-x-3">
                            <span className="text-3xl">{country.flag}</span>
                            <div>
                              <h4 className="font-black text-white text-base">{country.name}</h4>
                              <p className="text-[11px] text-slate-400 font-mono">
                                Preço: <strong className="text-emerald-400">{country.pricePerMonth} {country.currencySymbol}</strong> /mês
                              </p>
                            </div>
                          </div>
                          <span className="px-2.5 py-1 rounded-lg bg-slate-950 text-slate-300 border border-slate-800 font-mono font-bold text-xs uppercase">
                            {country.code}
                          </span>
                        </div>

                        {/* Norms & Providers */}
                        <div className="mt-3 space-y-2.5 text-xs">
                          <div>
                            <span className="text-[10px] font-bold uppercase text-slate-500 block mb-0.5">Norma Padrão RAG:</span>
                            <span className="font-semibold text-cyan-300 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded text-[11px]">
                              {country.defaultNorm}
                            </span>
                          </div>

                          <div>
                            <span className="text-[10px] font-bold uppercase text-slate-500 block mb-0.5">Meios de Pagamento Integrados:</span>
                            <div className="flex flex-wrap gap-1">
                              {country.paymentMethods.map((pm) => (
                                <span key={pm.id} className="text-[10px] bg-slate-950 text-slate-300 border border-slate-800 px-2 py-0.5 rounded font-mono">
                                  {pm.icon} {pm.name}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Live Metrics Grid */}
                          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800/80 mt-3">
                            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                              <span className="text-[10px] text-slate-500 font-bold uppercase block">Utilizadores</span>
                              <strong className="text-white text-base font-black">{countryUsers.length}</strong>
                            </div>
                            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                              <span className="text-[10px] text-slate-500 font-bold uppercase block">Pendente Fila</span>
                              <strong className="text-amber-400 text-base font-black">{pendingCount}</strong>
                            </div>
                            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                              <span className="text-[10px] text-slate-500 font-bold uppercase block">Trust Score Média</span>
                              <strong className="text-emerald-400 text-base font-black">{avgTrust}/100</strong>
                            </div>
                            <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                              <span className="text-[10px] text-slate-500 font-bold uppercase block">Taxa de Suspeita</span>
                              <strong className={fraudRate > 10 ? 'text-rose-400 text-base font-black' : 'text-emerald-400 text-base font-black'}>
                                {fraudRate}%
                              </strong>
                            </div>
                          </div>

                          {/* Country Specific Admin Controls */}
                          <div className="pt-3 border-t border-slate-800 space-y-2">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-300 font-bold">Liberação Instantânea Boa-Fé:</span>
                              <button
                                onClick={() => {
                                  setCountrySettings({
                                    ...countrySettings,
                                    [country.code]: { ...currentSetting, boaFeEnabled: !currentSetting.boaFeEnabled },
                                  });
                                }}
                                className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  currentSetting.boaFeEnabled
                                    ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                                    : 'bg-rose-950 text-rose-300 border border-rose-700'
                                }`}
                              >
                                {currentSetting.boaFeEnabled ? 'Ativado (Acesso Imediato)' : 'Pausado (Exige OCR)'}
                              </button>
                            </div>

                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-300 font-bold">Rigor OCR Gemini:</span>
                              <select
                                value={currentSetting.ocrRigor}
                                onChange={(e) => {
                                  setCountrySettings({
                                    ...countrySettings,
                                    [country.code]: { ...currentSetting, ocrRigor: e.target.value as any },
                                  });
                                }}
                                className="bg-slate-950 text-slate-200 border border-slate-800 rounded px-2 py-0.5 text-[10px] font-bold"
                              >
                                <option value="strict">Rigoroso (Padrão Antifraude)</option>
                                <option value="balanced">Equilibrado</option>
                                <option value="low">Tolerante</option>
                              </select>
                            </div>

                            <div>
                              <span className="text-[10px] font-bold text-slate-400 block mb-1">Conta Oficial de Recebimento ({country.currency}):</span>
                              <input
                                type="text"
                                value={currentSetting.receivingAccount}
                                onChange={(e) => {
                                  setCountrySettings({
                                    ...countrySettings,
                                    [country.code]: { ...currentSetting, receivingAccount: e.target.value },
                                  });
                                }}
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1 text-[11px] font-mono text-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Filter by Country Quick Action Button */}
                      <button
                        onClick={() => {
                          setSelectedAdminCountry(country.code as CountryCode);
                          setActiveTab('audit');
                        }}
                        className="mt-4 w-full py-2 bg-slate-800 hover:bg-cyan-900 text-cyan-200 hover:text-white border border-slate-700 hover:border-cyan-600 rounded-xl font-bold text-xs flex items-center justify-center space-x-1.5 transition-all"
                      >
                        <Search className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Filtrar Fila Antifraude deste País</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Comparative Table View */
              <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 font-bold uppercase text-[10px] tracking-wider">
                        <th className="p-4">País & Bandeira</th>
                        <th className="p-4">Moeda & Preço</th>
                        <th className="p-4">Utilizadores Registrados</th>
                        <th className="p-4">Comprovativos na Fila</th>
                        <th className="p-4">Trust Score Média</th>
                        <th className="p-4">Taxa de Risco (%)</th>
                        <th className="p-4">Status Boa-Fé</th>
                        <th className="p-4 text-right">Ação de Filtro</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/80">
                      {targetCountriesList.map((c) => {
                        const countryProofs = proofs.filter((p) => p.countryCode === c.code);
                        const countryUsers = users.filter((u) => u.countryCode === c.code);
                        const pendingCount = countryProofs.filter((p) => p.status === 'pending').length;
                        const redCount = countryProofs.filter((p) => p.confidenceLevel === 'red' || p.status === 'banned').length;
                        const fraudRate = countryProofs.length > 0 ? Math.round((redCount / countryProofs.length) * 100) : 0;
                        const avgTrust = countryUsers.length > 0 ? Math.round(countryUsers.reduce((s, u) => s + u.trustScore, 0) / countryUsers.length) : 85;

                        return (
                          <tr key={c.code} className="hover:bg-slate-800/40 transition-colors">
                            <td className="p-4 font-bold text-white text-sm flex items-center space-x-2">
                              <span className="text-xl">{c.flag}</span>
                              <span>{c.name} ({c.code})</span>
                            </td>
                            <td className="p-4 font-mono text-emerald-400 font-bold">
                              {c.pricePerMonth} {c.currencySymbol}
                            </td>
                            <td className="p-4 font-bold text-slate-200">{countryUsers.length} utilizadores</td>
                            <td className="p-4 font-bold text-amber-400">{pendingCount} pendentes</td>
                            <td className="p-4 font-bold text-slate-300">{avgTrust}/100</td>
                            <td className="p-4">
                              <span className={fraudRate > 10 ? 'font-black text-rose-400' : 'font-bold text-emerald-400'}>
                                {fraudRate}%
                              </span>
                            </td>
                            <td className="p-4">
                              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                                Ativo (Acesso Liberado)
                              </span>
                            </td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => {
                                  setSelectedAdminCountry(c.code as CountryCode);
                                  setActiveTab('audit');
                                }}
                                className="px-3 py-1.5 bg-slate-800 hover:bg-cyan-900 text-cyan-300 hover:text-white rounded-lg text-xs font-bold border border-slate-700 transition-colors"
                              >
                                Filtrar Painel
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Regional Analytics Comparison Bars */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h4 className="font-bold text-white text-base border-b border-slate-800 pb-3 flex items-center space-x-2">
                <BarChart2 className="w-5 h-5 text-cyan-400" />
                <span>Distribuição Comparativa de Utilizadores e Volume por Região</span>
              </h4>

              <div className="space-y-4 text-xs">
                {targetCountriesList.map((c) => {
                  const countryUsersCount = users.filter((u) => u.countryCode === c.code).length;
                  const totalUsers = Math.max(1, users.length);
                  const userPercentage = Math.round((countryUsersCount / totalUsers) * 100);

                  return (
                    <div key={c.code} className="space-y-1">
                      <div className="flex justify-between font-bold text-slate-200">
                        <span className="flex items-center space-x-2">
                          <span>{c.flag}</span>
                          <span>{c.name}</span>
                          <span className="text-slate-500 text-[10px]">({c.defaultNorm})</span>
                        </span>
                        <span className="font-mono text-cyan-400">{userPercentage}% ({countryUsersCount} utilizadores)</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-3 border border-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(5, userPercentage)}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: FILA ANTIFRAUDE E AUDITORIA DE COMPROVATIVOS */}
        {activeTab === 'audit' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            
            {/* Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 p-4 rounded-2xl border border-slate-800">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-300">
                <Filter className="w-4 h-4 text-rose-400" />
                <span>Filtrar Grau de Confiança (IA):</span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setConfidenceFilter('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                    confidenceFilter === 'all'
                      ? 'bg-slate-800 text-white border-slate-600'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                  }`}
                >
                  Todos ({proofs.length})
                </button>

                <button
                  onClick={() => setConfidenceFilter('green')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center space-x-1.5 transition-all ${
                    confidenceFilter === 'green'
                      ? 'bg-emerald-950 text-emerald-300 border-emerald-700'
                      : 'bg-slate-950 text-emerald-400 border-slate-800 hover:bg-emerald-950/40'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  <span>🟢 Verde (Alta Confiança)</span>
                </button>

                <button
                  onClick={() => setConfidenceFilter('yellow')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center space-x-1.5 transition-all ${
                    confidenceFilter === 'yellow'
                      ? 'bg-amber-950 text-amber-300 border-amber-700'
                      : 'bg-slate-950 text-amber-400 border-slate-800 hover:bg-amber-950/40'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                  <span>🟡 Amarelo (Atenção / Leitura Parcial)</span>
                </button>

                <button
                  onClick={() => setConfidenceFilter('red')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border flex items-center space-x-1.5 transition-all ${
                    confidenceFilter === 'red'
                      ? 'bg-rose-950 text-rose-300 border-rose-700'
                      : 'bg-slate-950 text-rose-400 border-slate-800 hover:bg-rose-950/40'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                  <span>🔴 Vermelho (Suspeita de Fraude)</span>
                </button>
              </div>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="bg-slate-950 text-slate-200 text-xs font-bold border border-slate-800 rounded-xl px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-rose-500"
              >
                <option value="all">Todos os Status</option>
                <option value="pending">Pendentes de Validação</option>
                <option value="approved">Aprovados</option>
                <option value="resubmit_requested">Reenvio Solicitado</option>
                <option value="banned">Banidos</option>
              </select>
            </div>

            {/* Proofs Dynamic List Table / Kanban */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 font-bold uppercase text-[10px] tracking-wider">
                      <th className="p-4">Utilizador & Contacto</th>
                      <th className="p-4">Método & País</th>
                      <th className="p-4">Montante</th>
                      <th className="p-4">Grau Confiança IA</th>
                      <th className="p-4">Trust Score</th>
                      <th className="p-4">Status & Acesso</th>
                      <th className="p-4 text-right">Ações Rápidas</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {filteredProofs.map((proof) => (
                      <tr key={proof.id} className="hover:bg-slate-800/40 transition-colors">
                        
                        {/* User & Contact */}
                        <td className="p-4">
                          <div className="font-bold text-white text-sm">{proof.userName}</div>
                          <div className="text-slate-400 text-[11px] font-mono">{proof.userEmail}</div>
                          <div className="text-slate-500 text-[10px]">{proof.userPhone} • IP: {proof.ipAddress}</div>
                        </td>

                        {/* Payment Method & Country */}
                        <td className="p-4">
                          <div className="font-bold text-slate-200">{proof.paymentMethod}</div>
                          <div className="text-[10px] text-slate-400 font-mono">
                            Código: {proof.ocrExtracted.transactionCode || 'N/A'}
                          </div>
                          <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-bold uppercase">
                            {proof.countryCode}
                          </span>
                        </td>

                        {/* Amount */}
                        <td className="p-4 font-mono font-bold text-emerald-400 text-sm">
                          {proof.amount.toLocaleString()} {proof.currency}
                        </td>

                        {/* Confidence Badge */}
                        <td className="p-4">
                          {proof.confidenceLevel === 'green' && (
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800 inline-flex items-center space-x-1">
                              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                              <span>🟢 Alta Confiança</span>
                            </span>
                          )}
                          {proof.confidenceLevel === 'yellow' && (
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-950 text-amber-300 border border-amber-800 inline-flex items-center space-x-1">
                              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                              <span>🟡 Leitura Parcial</span>
                            </span>
                          )}
                          {proof.confidenceLevel === 'red' && (
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-950 text-rose-300 border border-rose-800 inline-flex items-center space-x-1 animate-pulse">
                              <ShieldAlert className="w-3 h-3 text-rose-400" />
                              <span>🔴 Suspeita de Fraude</span>
                            </span>
                          )}
                        </td>

                        {/* Trust Score */}
                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            <div className="w-12 bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                              <div
                                className={`h-full ${
                                  proof.trustScore >= 80
                                    ? 'bg-emerald-500'
                                    : proof.trustScore >= 50
                                    ? 'bg-amber-500'
                                    : 'bg-rose-500'
                                }`}
                                style={{ width: `${proof.trustScore}%` }}
                              ></div>
                            </div>
                            <span className="font-mono font-bold text-xs text-slate-200">{proof.trustScore}/100</span>
                          </div>
                        </td>

                        {/* Status & Access */}
                        <td className="p-4">
                          <span
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider ${
                              proof.status === 'approved'
                                ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                                : proof.status === 'pending'
                                ? 'bg-amber-950 text-amber-300 border border-amber-800'
                                : proof.status === 'resubmit_requested'
                                ? 'bg-blue-950 text-blue-300 border border-blue-800'
                                : 'bg-rose-950 text-rose-300 border border-rose-800'
                            }`}
                          >
                            {proof.status === 'pending' ? 'Pendente (Boa-Fé)' : proof.status}
                          </span>
                        </td>

                        {/* Quick Actions */}
                        <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                          
                          {/* Side-by-Side Inspector Button */}
                          <button
                            onClick={() => setSelectedProof(proof)}
                            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-bold border border-slate-700 inline-flex items-center space-x-1 transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5 text-blue-400" />
                            <span>Inspecionar Lado a Lado</span>
                          </button>

                          {/* 1-Click Approve */}
                          {proof.status !== 'approved' && (
                            <button
                              onClick={() => onApproveProof(proof.id)}
                              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold shadow inline-flex items-center space-x-1 transition-colors"
                              title="Aprovação Permanente Boa-Fé"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Aprovar 1-Click</span>
                            </button>
                          )}

                          {/* Ban Button */}
                          {proof.status !== 'banned' && (
                            <button
                              onClick={() => {
                                setSelectedProof(proof);
                              }}
                              className="px-2.5 py-1.5 bg-rose-950 hover:bg-rose-900 text-rose-300 border border-rose-800 rounded-lg text-xs font-bold inline-flex items-center space-x-1 transition-colors"
                              title="Executar Banimento Integral em 4 Camadas"
                            >
                              <Ban className="w-3.5 h-3.5 text-rose-400" />
                              <span>BAN</span>
                            </button>
                          )}

                        </td>
                      </tr>
                    ))}
                    {filteredProofs.length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-500 italic">
                          Nenhum comprovativo encontrado para os filtros selecionados.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: GESTOR UNIFICADO DE UTILIZADORES E TRUST SCORE */}
        {activeTab === 'users' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Diretório Unificado de Utilizadores</h3>
                <p className="text-xs text-slate-400">Controlo de Trust Score (0-100), Licenças Pro e Histórico de Dispositivos</p>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 font-bold uppercase text-[10px] tracking-wider">
                      <th className="p-4">Utilizador & Instituição</th>
                      <th className="p-4">Contacto & País</th>
                      <th className="p-4">Trust Score (0-100)</th>
                      <th className="p-4">Status da Licença</th>
                      <th className="p-4">Documentos / Pagamentos</th>
                      <th className="p-4">Device Fingerprint</th>
                      <th className="p-4 text-right">Ações de Gestão</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {filteredUsers.map((usr) => (
                      <tr key={usr.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="p-4">
                          <div className="font-bold text-white text-sm">{usr.name}</div>
                          <div className="text-slate-400 text-[11px]">{usr.institution}</div>
                        </td>

                        <td className="p-4 font-mono">
                          <div className="text-slate-200">{usr.email}</div>
                          <div className="text-slate-400 text-[10px]">{usr.phone} • {usr.countryCode}</div>
                        </td>

                        <td className="p-4">
                          <div className="flex items-center space-x-2">
                            <span
                              className={`text-sm font-black font-mono ${
                                usr.trustScore >= 80
                                  ? 'text-emerald-400'
                                  : usr.trustScore >= 50
                                  ? 'text-amber-400'
                                  : 'text-rose-400'
                              }`}
                            >
                              {usr.trustScore}
                            </span>
                            <div className="w-16 bg-slate-950 rounded-full h-2 border border-slate-800 overflow-hidden">
                              <div
                                className={`h-full ${
                                  usr.trustScore >= 80
                                    ? 'bg-emerald-500'
                                    : usr.trustScore >= 50
                                    ? 'bg-amber-500'
                                    : 'bg-rose-500'
                                }`}
                                style={{ width: `${usr.trustScore}%` }}
                              ></div>
                            </div>
                          </div>
                        </td>

                        <td className="p-4">
                          <span
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase ${
                              usr.status === 'verified'
                                ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                                : usr.status === 'banned'
                                ? 'bg-rose-950 text-rose-300 border border-rose-800'
                                : 'bg-amber-950 text-amber-300 border border-amber-800'
                            }`}
                          >
                            {usr.status}
                          </span>
                        </td>

                        <td className="p-4 text-slate-300">
                          <div><strong>{usr.documentsGenerated}</strong> docs criados</div>
                          <div className="text-[10px] text-slate-500">{usr.paymentsCount} pagamentos registrados</div>
                        </td>

                        <td className="p-4 text-slate-400 font-mono text-[11px]">
                          <div>{usr.deviceFingerprint}</div>
                          <div className="text-[10px] text-slate-500">IP: {usr.ipAddress}</div>
                        </td>

                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => {
                              setSelectedUser(usr);
                              setUserTrustScoreSlider(usr.trustScore);
                              setUserProStatus(usr.isPro);
                            }}
                            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-bold border border-slate-700 transition-colors"
                          >
                            Ajustar Trust Score
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: GESTOR DE SEGURANÇA E LISTA NEGRA (BLACKBLIST MANAGER) */}
        {activeTab === 'security' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                  <Lock className="w-5 h-5 text-rose-400" />
                  <span>Central de Segurança & Lista Negra (Blacklist Integrada)</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Bloqueios em 4 camadas: IP, Device Fingerprint, Telefone e Links de Exportação Revogados
                </p>
              </div>

              <button
                onClick={() => setIsAddBlacklistOpen(true)}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow"
              >
                <Plus className="w-4 h-4" />
                <span>Adicionar ao Banimento Manual</span>
              </button>
            </div>

            {/* Blacklist Table */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 border-b border-slate-800 font-bold uppercase text-[10px] tracking-wider">
                      <th className="p-4">Tipo de Camada</th>
                      <th className="p-4">Valor Bloqueado (IP / Device / Fone)</th>
                      <th className="p-4">Motivo do Banimento</th>
                      <th className="p-4">Utilizador Associado</th>
                      <th className="p-4">Data do Banimento</th>
                      <th className="p-4 text-right">Ação Override</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {filteredBlacklist.map((blk) => (
                      <tr key={blk.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="p-4">
                          <span
                            className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase ${
                              blk.type === 'phone'
                                ? 'bg-amber-950 text-amber-300 border border-amber-800'
                                : blk.type === 'device_fingerprint'
                                ? 'bg-rose-950 text-rose-300 border border-rose-800'
                                : blk.type === 'ip'
                                ? 'bg-purple-950 text-purple-300 border border-purple-800'
                                : 'bg-slate-800 text-slate-300 border border-slate-700'
                            }`}
                          >
                            {blk.type.replace('_', ' ')}
                          </span>
                        </td>

                        <td className="p-4 font-mono font-bold text-white text-sm">{blk.value}</td>

                        <td className="p-4 text-slate-300 max-w-xs leading-relaxed">{blk.reason}</td>

                        <td className="p-4 text-slate-400 font-mono">
                          {blk.linkedUserName || blk.linkedUserId || 'N/A'}
                        </td>

                        <td className="p-4 text-slate-400 font-mono text-[11px]">{blk.bannedAt}</td>

                        <td className="p-4 text-right">
                          <button
                            onClick={() => onRemoveBlacklistItem(blk.id)}
                            className="px-3 py-1.5 bg-slate-800 hover:bg-emerald-950 text-slate-300 hover:text-emerald-300 rounded-lg text-xs font-bold border border-slate-700 hover:border-emerald-700 transition-colors"
                          >
                            Desbanir (Override)
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredBlacklist.length === 0 && (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-500 italic">
                          Nenhum registro de banimento encontrado.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: CONFIGURAÇÕES GLOBAIS DO ECOSSISTEMA */}
        {activeTab === 'config' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Parâmetros Globais do Ecossistema Worconsince</h3>
                <p className="text-xs text-slate-400">Limiares de Sensibilidade da IA Gemini, IBANs oficiais e Regras de Auto-Banimento</p>
              </div>

              <button
                onClick={() => {
                  onUpdateConfig(localConfig);
                  setSavedConfigToast(true);
                  setTimeout(() => setSavedConfigToast(false), 3000);
                }}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow transition-colors flex items-center space-x-2"
              >
                <Check className="w-4 h-4" />
                <span>Salvar Alterações de Configuração</span>
              </button>
            </div>

            {savedConfigToast && (
              <div className="p-4 bg-emerald-950 text-emerald-200 border border-emerald-800 rounded-xl text-xs font-bold animate-in fade-in">
                ✅ Configurações salvas e propagadas para a Borda Cloudflare Workers com sucesso!
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* AI Gemini Threshold Settings */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h4 className="font-bold text-white text-base border-b border-slate-800 pb-3 flex items-center space-x-2">
                  <Cpu className="w-4 h-4 text-amber-400" />
                  <span>Limiares do Motor de Antifraude (Gemini Flash OCR)</span>
                </h4>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      Sensibilidade do Modelo AI:
                    </label>
                    <select
                      value={localConfig.aiSensitivity}
                      onChange={(e) => setLocalConfig({ ...localConfig, aiSensitivity: e.target.value as any })}
                      className="w-full bg-slate-950 text-slate-200 border border-slate-800 rounded-xl p-2.5 text-xs font-bold"
                    >
                      <option value="strict">Rigorosa (Máxima Proteção Anti-Adulteração)</option>
                      <option value="balanced">Equilibrada (Recomendado)</option>
                      <option value="low">Tolerante (Apenas erros formais graves)</option>
                    </select>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-slate-300">Confiança Mínima para Auto-Aprovação Verde (🟢):</span>
                      <span className="text-emerald-400 font-mono">{localConfig.autoApproveConfidenceMin}%</span>
                    </div>
                    <input
                      type="range"
                      min="60"
                      max="98"
                      value={localConfig.autoApproveConfidenceMin}
                      onChange={(e) =>
                        setLocalConfig({ ...localConfig, autoApproveConfidenceMin: Number(e.target.value) })
                      }
                      className="w-full accent-emerald-500 cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <div>
                      <div className="text-xs font-bold text-white">Banimento Automático por Fraude Comprovada</div>
                      <p className="text-[10px] text-slate-500">Banir conta, device e IP imediatamente quando adulteração for detectada</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={localConfig.autoBanOnFraudDetected}
                      onChange={(e) =>
                        setLocalConfig({ ...localConfig, autoBanOnFraudDetected: e.target.checked })
                      }
                      className="w-5 h-5 accent-rose-500 rounded cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <div>
                      <div className="text-xs font-bold text-white">Marca D'água Temporária para Não-Verificados</div>
                      <p className="text-[10px] text-slate-500">Exibir marca d'água no PDF até auditoria ser finalizada</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={localConfig.watermarkUnverifiedExports}
                      onChange={(e) =>
                        setLocalConfig({ ...localConfig, watermarkUnverifiedExports: e.target.checked })
                      }
                      className="w-5 h-5 accent-emerald-500 rounded cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              {/* Official Payment Account Phone / IBAN Numbers */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                <h4 className="font-bold text-white text-base border-b border-slate-800 pb-3 flex items-center space-x-2">
                  <Smartphone className="w-4 h-4 text-emerald-400" />
                  <span>Contas Oficiais e Números de Recebimento por País</span>
                </h4>

                <div className="space-y-3">
                  {localConfig.paymentAccounts.map((acc, index) => (
                    <div key={acc.countryCode + acc.provider} className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-400">
                          [{acc.countryCode}] {acc.provider}
                        </span>
                        <span className="text-[10px] font-bold bg-slate-800 text-slate-300 px-2 py-0.5 rounded">
                          Ativo
                        </span>
                      </div>
                      <input
                        type="text"
                        value={acc.numberOrIban}
                        onChange={(e) => {
                          const updated = [...localConfig.paymentAccounts];
                          updated[index].numberOrIban = e.target.value;
                          setLocalConfig({ ...localConfig, paymentAccounts: updated });
                        }}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs font-mono text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB: GESTÃO E CRIAÇÃO DE TRABALHOS ACADÊMICOS PÚBLICOS */}
        {activeTab === 'works' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            {/* Header & Main Create Action */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <div className="p-2 bg-emerald-950/80 border border-emerald-800 text-emerald-400 rounded-xl">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-black text-white">Publicador de Trabalhos & Modelos Acadêmicos</h3>
                </div>
                <p className="text-xs text-slate-400 max-w-2xl">
                  Crie e disponibilize modelos pré-formatados para o público geral com estrutura de seções, normas regionais e regras institucionais integradas.
                </p>
              </div>

              <button
                onClick={() => setIsCreateTemplateOpen(true)}
                className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white font-bold rounded-xl text-xs flex items-center space-x-2 shadow-lg shadow-emerald-950/50 transition-all transform active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>Criar Novo Trabalho Acadêmico Público</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Trabalhos Públicos Disponíveis</span>
                <div className="text-2xl font-black text-emerald-400">{templates.length} Modelos</div>
                <p className="text-[11px] text-slate-400">Publicados e prontos no catálogo do utilizador</p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Categorias Suportadas</span>
                <div className="text-2xl font-black text-cyan-400">5 Categorias</div>
                <p className="text-[11px] text-slate-400">Monografia, Artigo, Tese, Projeto, Relatório</p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Cobertura Regional</span>
                <div className="text-2xl font-black text-amber-400">8 Países</div>
                <p className="text-[11px] text-slate-400">CD, CG, GA, MZ, BR, AO, GQ, CM</p>
              </div>

              <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Proteção de Formatação</span>
                <div className="text-2xl font-black text-purple-400">100% Blindado</div>
                <p className="text-[11px] text-slate-400">Recuos, margens e normas travados no editor</p>
              </div>
            </div>

            {/* Category Filter Pills & Search */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 p-3.5 rounded-2xl border border-slate-800">
              <div className="flex flex-wrap items-center gap-1.5">
                {['todos', 'monografia', 'artigo', 'tese', 'projeto', 'relatorio'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setTplCategoryFilter(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
                      tplCategoryFilter === cat
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                    }`}
                  >
                    {cat === 'todos' ? 'Todas as Categorias' : cat}
                  </button>
                ))}
              </div>

              <span className="text-xs text-slate-400 font-semibold">
                {templates.filter((t) => tplCategoryFilter === 'todos' || t.category === tplCategoryFilter).length} modelo(s) exibido(s)
              </span>
            </div>

            {/* Public Templates Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates
                .filter((t) => tplCategoryFilter === 'todos' || t.category === tplCategoryFilter)
                .map((tpl) => (
                  <div
                    key={tpl.id}
                    className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between shadow-lg relative group"
                  >
                    <div className="space-y-3">
                      {/* Top Badges */}
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase bg-emerald-950 text-emerald-300 border border-emerald-800">
                          {tpl.badge || 'Modelo Oficial'}
                        </span>
                        <span className="text-[10px] font-bold uppercase bg-slate-950 text-slate-400 px-2 py-0.5 rounded border border-slate-800">
                          {tpl.category}
                        </span>
                      </div>

                      {/* Title & Institution */}
                      <div>
                        <h4 className="font-bold text-white text-base group-hover:text-emerald-400 transition-colors leading-snug">
                          {tpl.title}
                        </h4>
                        <p className="text-xs text-slate-400 mt-1 font-medium">
                          🏫 {tpl.institutionName || tpl.institution || 'Instituição Geral'}
                        </p>
                      </div>

                      <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                        {tpl.description}
                      </p>

                      {/* Norms & Supported Countries */}
                      <div className="pt-2 border-t border-slate-800/80 space-y-2 text-xs">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-400 font-bold">Normas Aplicáveis:</span>
                          <span className="font-mono text-cyan-300 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/60 text-[10px]">
                            {tpl.applicableNorms.join(', ')}
                          </span>
                        </div>

                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-400 font-bold">Estimativa Páginas:</span>
                          <span className="text-slate-200 font-bold">{tpl.pageEstimate}</span>
                        </div>

                        <div className="flex items-center justify-between text-[11px]">
                          <span className="text-slate-400 font-bold">Países Suportados:</span>
                          <div className="flex space-x-1">
                            {tpl.supportedCountries.map((c) => (
                              <span key={c} className="text-sm" title={c}>
                                {REGIONAL_CONFIGS[c]?.flag || '🌍'}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Sections List Preview */}
                        <div className="pt-2">
                          <span className="text-[10px] font-bold text-slate-500 uppercase block mb-1">
                            Estrutura do Trabalho ({tpl.sections.length} seções):
                          </span>
                          <div className="flex flex-wrap gap-1">
                            {tpl.sections.map((sec, idx) => (
                              <span
                                key={idx}
                                className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                                  sec.type === 'pre'
                                    ? 'bg-amber-950/80 text-amber-300 border border-amber-800/60'
                                    : sec.type === 'text'
                                    ? 'bg-blue-950/80 text-blue-300 border border-blue-800/60'
                                    : 'bg-purple-950/80 text-purple-300 border border-purple-800/60'
                                }`}
                              >
                                {sec.title}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Admin Delete Action */}
                    <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                      <span className="text-[10px] text-emerald-400 font-bold flex items-center space-x-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Público no Catálogo</span>
                      </span>

                      <button
                        onClick={() => {
                          if (confirm(`Tem certeza que deseja remover o trabalho "${tpl.title}" do catálogo público?`)) {
                            onDeleteTemplate(tpl.id);
                          }
                        }}
                        className="px-3 py-1.5 bg-rose-950/80 hover:bg-rose-900 text-rose-300 hover:text-white rounded-lg text-xs font-bold border border-rose-800 transition-colors flex items-center space-x-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remover</span>
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}

      </div>

      {/* MODAL DE CRIAÇÃO DE TRABALHO ACADÊMICO PÚBLICO */}
      {isCreateTemplateOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-emerald-950 border border-emerald-800 rounded-xl text-emerald-400">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">Criar & Disponibilizar Trabalho Acadêmico Público</h3>
                  <p className="text-xs text-slate-400">
                    Defina o título, categoria, normas regionais e estrutura de seções pré-formatada.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsCreateTemplateOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Body */}
            <div className="p-6 space-y-4 overflow-y-auto flex-1 text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Título do Trabalho / Modelo:*</label>
                  <input
                    type="text"
                    placeholder="Ex: Monografia de Licenciatura em Direito Constitucional"
                    value={tplTitle}
                    onChange={(e) => setTplTitle(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-white font-bold rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">Categoria:*</label>
                  <select
                    value={tplCategory}
                    onChange={(e) => setTplCategory(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 font-bold rounded-xl p-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  >
                    <option value="monografia">Monografia / TCC</option>
                    <option value="artigo">Artigo Científico (IMRaD)</option>
                    <option value="tese">Tese de Doutorado / Dissertação de Mestrado</option>
                    <option value="projeto">Projeto de Pesquisa / Anteprojeto</option>
                    <option value="relatorio">Relatório de Estágio / Técnico</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">Sigla da Instituição:</label>
                  <input
                    type="text"
                    placeholder="Ex: UNIKIN, UAN, UMNG, USP"
                    value={tplInstitution}
                    onChange={(e) => setTplInstitution(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-2.5"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">Nome Completo da Instituição:</label>
                  <input
                    type="text"
                    placeholder="Ex: Université de Kinshasa - Faculté de Droit"
                    value={tplInstitutionName}
                    onChange={(e) => setTplInstitutionName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-2.5"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">Normas Técnicas Aplicáveis:</label>
                  <input
                    type="text"
                    placeholder="Ex: UNIKIN (RDC), Norma Vancouver, ABNT"
                    value={tplNorms}
                    onChange={(e) => setTplNorms(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-2.5"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">Distintivo / Badge:</label>
                  <input
                    type="text"
                    placeholder="Ex: Sugerido para TCC, Modelo Oficial"
                    value={tplBadge}
                    onChange={(e) => setTplBadge(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Descrição / Orientações Gerais do Trabalho:*</label>
                <textarea
                  rows={2}
                  placeholder="Descreva o propósito deste modelo para os alunos..."
                  value={tplDescription}
                  onChange={(e) => setTplDescription(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-2.5"
                />
              </div>

              {/* Supported Countries Selector */}
              <div>
                <label className="block text-slate-300 font-bold mb-1">Países Suportados no Catálogo:</label>
                <div className="flex flex-wrap gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800">
                  {(['CD', 'CG', 'GA', 'MZ', 'BR', 'AO', 'GQ', 'CM'] as CountryCode[]).map((code) => {
                    const isSelected = tplSelectedCountries.includes(code);
                    return (
                      <button
                        type="button"
                        key={code}
                        onClick={() => {
                          if (isSelected) {
                            setTplSelectedCountries(tplSelectedCountries.filter((c) => c !== code));
                          } else {
                            setTplSelectedCountries([...tplSelectedCountries, code]);
                          }
                        }}
                        className={`px-3 py-1.5 rounded-lg font-bold flex items-center space-x-1.5 transition-all ${
                          isSelected
                            ? 'bg-emerald-600 text-white shadow'
                            : 'bg-slate-900 text-slate-400 border border-slate-800'
                        }`}
                      >
                        <span>{REGIONAL_CONFIGS[code]?.flag || '🌍'}</span>
                        <span>{code}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section Builder */}
              <div className="space-y-2 pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between">
                  <label className="text-slate-200 font-bold text-xs uppercase tracking-wider">
                    Estrutura de Seções do Trabalho ({tplSections.length}):
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setTplSections([
                        ...tplSections,
                        { title: `Nova Seção ${tplSections.length + 1}`, type: 'text', previewSnippet: 'Rascunho de texto inicial...' },
                      ])
                    }
                    className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-emerald-400 font-bold rounded-lg text-xs flex items-center space-x-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Adicionar Seção</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {tplSections.map((sec, idx) => (
                    <div key={idx} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center space-x-2">
                      <span className="font-mono text-slate-500 text-xs font-bold w-6">{idx + 1}.</span>
                      <input
                        type="text"
                        value={sec.title}
                        onChange={(e) => {
                          const updated = [...tplSections];
                          updated[idx].title = e.target.value;
                          setTplSections(updated);
                        }}
                        placeholder="Título da Seção / Capítulo"
                        className="flex-1 bg-slate-900 border border-slate-800 rounded-lg p-2 text-white font-bold text-xs"
                      />
                      <select
                        value={sec.type}
                        onChange={(e) => {
                          const updated = [...tplSections];
                          updated[idx].type = e.target.value as any;
                          setTplSections(updated);
                        }}
                        className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-300 text-xs font-bold"
                      >
                        <option value="pre">Pré-textual</option>
                        <option value="text">Textual</option>
                        <option value="post">Pós-textual</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => setTplSections(tplSections.filter((_, i) => i !== idx))}
                        className="p-2 text-rose-400 hover:bg-rose-950 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="bg-slate-950 p-4 border-t border-slate-800 flex justify-end space-x-2">
              <button
                onClick={() => setIsCreateTemplateOpen(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl font-bold text-xs"
              >
                Cancelar
              </button>
              <button
                disabled={!tplTitle || !tplDescription || tplSections.length === 0}
                onClick={() => {
                  const newTemplate: AcademicTemplate = {
                    id: `tpl-custom-${Date.now()}`,
                    title: tplTitle,
                    category: tplCategory,
                    institution: tplInstitution || 'UNIKIN',
                    institutionName: tplInstitutionName || tplInstitution || 'Universidade Geral',
                    description: tplDescription,
                    applicableNorms: tplNorms.split(',').map((n) => n.trim()),
                    supportedCountries: tplSelectedCountries,
                    pageEstimate: tplPageEstimate,
                    badge: tplBadge,
                    sections: tplSections,
                  };

                  onAddTemplate(newTemplate);
                  setIsCreateTemplateOpen(false);
                  setTplTitle('');
                  setTplDescription('');
                }}
                className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white font-bold rounded-xl text-xs shadow-lg flex items-center space-x-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Disponibilizar no Catálogo Público</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 1: SIDE-BY-SIDE VISUAL INSPECTOR FOR PAYMENT PROOFS */}
      {selectedProof && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl animate-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-950 border border-blue-800 rounded-xl text-blue-400">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">Inspeção Lado a Lado do Comprovativo</h3>
                  <p className="text-xs text-slate-400">
                    Comparação direta da Imagem/SMS com a Extração Automática via Gemini Flash OCR
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelectedProof(null)}
                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Side-by-Side Body Grid */}
            <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6 overflow-y-auto flex-1">
              
              {/* Left Column: Original Proof Image / SMS Content */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3 flex flex-col">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2 flex items-center space-x-1.5">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <span>Ficheiro / SMS Enviado pelo Utilizador</span>
                </h4>

                <div className="flex-1 min-h-[220px] bg-slate-900 rounded-xl p-3 border border-slate-800 flex items-center justify-center overflow-hidden">
                  {selectedProof.proofType === 'sms_code' ? (
                    <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-emerald-300 w-full leading-relaxed">
                      {selectedProof.proofUrlOrContent}
                    </div>
                  ) : (
                    <img
                      src={selectedProof.proofUrlOrContent}
                      alt="Comprovativo Original"
                      className="max-h-[280px] object-contain rounded-lg shadow"
                    />
                  )}
                </div>

                <div className="text-[11px] text-slate-400 space-y-1 bg-slate-900 p-3 rounded-xl border border-slate-800">
                  <div><strong>Nome Ficheiro:</strong> {selectedProof.proofFileName || 'sms_code.txt'}</div>
                  <div><strong>Device Fingerprint:</strong> {selectedProof.deviceFingerprint}</div>
                  <div><strong>IP de Origem:</strong> {selectedProof.ipAddress}</div>
                </div>
              </div>

              {/* Right Column: Gemini Flash OCR Extracted Fields & Anti-Fraud Indicators */}
              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-4 flex flex-col">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 border-b border-slate-800 pb-2 flex items-center justify-between">
                  <span className="flex items-center space-x-1.5">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Extração OCR & Verificação Gemini AI</span>
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                      selectedProof.confidenceLevel === 'green'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                        : selectedProof.confidenceLevel === 'yellow'
                        ? 'bg-amber-950 text-amber-300 border border-amber-800'
                        : 'bg-rose-950 text-rose-300 border border-rose-800'
                    }`}
                  >
                    {selectedProof.confidenceLevel}
                  </span>
                </h4>

                <div className="space-y-2 text-xs">
                  <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 flex justify-between">
                    <span className="text-slate-400">Código de Transação Extração:</span>
                    <strong className="font-mono text-emerald-400">{selectedProof.ocrExtracted.transactionCode}</strong>
                  </div>

                  <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 flex justify-between">
                    <span className="text-slate-400">Montante Identificado:</span>
                    <strong className="font-mono text-white">
                      {selectedProof.ocrExtracted.amountExtracted} {selectedProof.ocrExtracted.currency}
                    </strong>
                  </div>

                  <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 flex justify-between">
                    <span className="text-slate-400">Pagador:</span>
                    <strong className="text-slate-200">{selectedProof.ocrExtracted.payerName}</strong>
                  </div>

                  <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 flex justify-between">
                    <span className="text-slate-400">Provedor / Banco:</span>
                    <strong className="text-slate-200">{selectedProof.ocrExtracted.provider}</strong>
                  </div>

                  {/* Hash & Tamper Indicators */}
                  <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Duplicação de Hash no Banco de Dados:</span>
                      {selectedProof.ocrExtracted.isDuplicateHash ? (
                        <span className="font-bold text-rose-400 flex items-center space-x-1">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>DUPLICADO!</span>
                        </span>
                      ) : (
                        <span className="font-bold text-emerald-400">Único (Sem duplicação)</span>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">Análise de Adulteração de Image Pixels:</span>
                      {selectedProof.ocrExtracted.isTamperedDetected ? (
                        <span className="font-bold text-rose-400 flex items-center space-x-1">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>ADULTERAÇÃO DETECTADA!</span>
                        </span>
                      ) : (
                        <span className="font-bold text-emerald-400">Intacto / Autêntico</span>
                      )}
                    </div>
                  </div>

                  {/* AI Notes */}
                  <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-[11px] text-slate-300 leading-relaxed">
                    <span className="font-bold text-amber-400 block mb-1">Parecer da IA:</span>
                    {selectedProof.ocrExtracted.aiNotes}
                  </div>
                </div>

              </div>

            </div>

            {/* Modal Footer Actions */}
            <div className="bg-slate-950 px-6 py-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => setSelectedProof(null)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-bold"
              >
                Fechar
              </button>

              <div className="flex items-center space-x-2">
                
                {/* Formal Error Resubmit Button */}
                <button
                  onClick={() => {
                    onRequestResubmit(selectedProof.id, resubmitReasonInput);
                    setSelectedProof(null);
                  }}
                  className="px-4 py-2 bg-amber-950 hover:bg-amber-900 text-amber-200 border border-amber-800 rounded-xl text-xs font-bold transition-colors"
                >
                  🟡 Solicitar Reenvio (Erro Formal - Prazo 2h)
                </button>

                {/* 1-Click Approve */}
                <button
                  onClick={() => {
                    onApproveProof(selectedProof.id);
                    setSelectedProof(null);
                  }}
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow flex items-center space-x-1.5 transition-all"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Aprovar Acesso Definitivo</span>
                </button>

                {/* Full 4-Layer Ban Button */}
                <button
                  onClick={() => {
                    onExecuteFullBan(selectedProof.userId, banReasonInput);
                    setSelectedProof(null);
                  }}
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white font-black rounded-xl text-xs shadow flex items-center space-x-1.5 transition-all"
                >
                  <Ban className="w-4 h-4" />
                  <span>EXECUTER BANIMENTO INTEGRAL (4 Camadas)</span>
                </button>

              </div>
            </div>

          </div>
        </div>
      )}

      {/* MODAL 2: ADJUST USER TRUST SCORE & LICENSES */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base">Ajustar Trust Score do Utilizador</h3>
              <button onClick={() => setSelectedUser(null)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <span className="text-slate-400">Utilizador:</span>
                <p className="font-bold text-white text-sm">{selectedUser.name}</p>
                <p className="font-mono text-slate-400">{selectedUser.email}</p>
              </div>

              <div>
                <div className="flex justify-between font-bold text-slate-200 mb-1">
                  <span>Pontuação Trust Score (0 a 100):</span>
                  <span className="text-emerald-400 font-mono text-base">{userTrustScoreSlider}/100</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={userTrustScoreSlider}
                  onChange={(e) => setUserTrustScoreSlider(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="font-bold text-white">Conceder Status Pro Ilimitado</span>
                <input
                  type="checkbox"
                  checked={userProStatus}
                  onChange={(e) => setUserProStatus(e.target.checked)}
                  className="w-5 h-5 accent-emerald-500 rounded cursor-pointer"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2 border-t border-slate-800 pt-4">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl font-bold text-xs"
              >
                Cancelar
              </button>
              <button
                onClick={() => {
                  onUpdateUserTrustScore(selectedUser.id, userTrustScoreSlider, userProStatus);
                  setSelectedUser(null);
                }}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl text-xs shadow"
              >
                Salvar Alterações
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: MANUAL ADD TO BLACKLIST */}
      {isAddBlacklistOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base">Adicionar à Lista Negra (Blacklist)</h3>
              <button onClick={() => setIsAddBlacklistOpen(false)} className="p-1 text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Tipo de Camada:</label>
                <select
                  value={newBlkType}
                  onChange={(e) => setNewBlkType(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-2.5 font-bold"
                >
                  <option value="phone">Número de Telefone</option>
                  <option value="device_fingerprint">Device Fingerprint (Navegador/PWA)</option>
                  <option value="ip">Endereço IP</option>
                  <option value="export_link">Token de Exportação de Documento</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Valor a Bloquear:</label>
                <input
                  type="text"
                  placeholder="Ex: +24381990088 ou fp-kinshasa-9921a"
                  value={newBlkValue}
                  onChange={(e) => setNewBlkValue(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-white font-mono rounded-xl p-2.5"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Motivo do Banimento:</label>
                <textarea
                  rows={3}
                  placeholder="Descreva o motivo do bloqueio..."
                  value={newBlkReason}
                  onChange={(e) => setNewBlkReason(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-200 rounded-xl p-2.5"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2 border-t border-slate-800 pt-3">
              <button
                onClick={() => setIsAddBlacklistOpen(false)}
                className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl font-bold text-xs"
              >
                Cancelar
              </button>
              <button
                disabled={!newBlkValue || !newBlkReason}
                onClick={() => {
                  onAddBlacklistItem({
                    type: newBlkType,
                    value: newBlkValue,
                    reason: newBlkReason,
                  });
                  setIsAddBlacklistOpen(false);
                  setNewBlkValue('');
                  setNewBlkReason('');
                }}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-500 disabled:bg-slate-700 text-white font-bold rounded-xl text-xs shadow"
              >
                Efetuar Bloqueio
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
