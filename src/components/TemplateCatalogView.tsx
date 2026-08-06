import React, { useState } from 'react';
import { AcademicTemplate, CountryCode } from '../types';
import { SAMPLE_TEMPLATES, REGIONAL_CONFIGS } from '../data/normsAndTemplates';
import { TemplatePreviewModal } from './TemplatePreviewModal';
import { getTranslation } from '../lib/translations';
import {
  BookOpen,
  Sparkles,
  Eye,
  ShieldCheck,
  Search,
  Building2,
  Globe,
  Filter,
  CheckCircle2,
  X,
  FileText,
  GraduationCap,
  ArrowRight,
  ChevronRight,
  Layers,
  Ruler,
} from 'lucide-react';

interface TemplateCatalogViewProps {
  onSelectTemplate: (templateId: string) => void;
  selectedCountry: CountryCode;
  setSelectedCountry: (code: CountryCode) => void;
  initialInstitutionSearch?: string;
  templates?: AcademicTemplate[];
}

export const TemplateCatalogView: React.FC<TemplateCatalogViewProps> = ({
  onSelectTemplate,
  selectedCountry,
  setSelectedCountry,
  initialInstitutionSearch = '',
  templates,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [selectedInstitution, setSelectedInstitution] = useState<string>(initialInstitutionSearch || 'todas');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activePreviewModal, setActivePreviewModal] = useState<AcademicTemplate | null>(null);

  const t = getTranslation(selectedCountry);
  const currentConfig = REGIONAL_CONFIGS[selectedCountry] || REGIONAL_CONFIGS.BR;

  // Featured University Badges
  const INSTITUTION_BADGES = [
    { acronym: 'UNIKIN', name: 'Université de Kinshasa', country: 'CD', flag: '🇨🇩' },
    { acronym: 'UMNG', name: 'Université Marien Ngouabi', country: 'CG', flag: '🇨🇬' },
    { acronym: 'UOB', name: 'Université Omar Bongo', country: 'GA', flag: '🇬🇦' },
    { acronym: 'UEM', name: 'Universidade Eduardo Mondlane', country: 'MZ', flag: '🇲🇿' },
    { acronym: 'UAN', name: 'Universidade Agostinho Neto', country: 'AO', flag: '🇦🇴' },
    { acronym: 'UNGE', name: 'Universidad Nacional de Guinea Ecuatorial', country: 'GQ', flag: '🇬🇶' },
    { acronym: 'Yaoundé I', name: 'Université de Yaoundé I', country: 'CM', flag: '🇨🇲' },
    { acronym: 'USP', name: 'Universidades do Brasil', country: 'BR', flag: '🇧🇷' },
  ];

  const countryTemplates = templates || SAMPLE_TEMPLATES;

  const filteredTemplates = countryTemplates.filter((tpl) => {
    // Show templates matching country or matching institution search
    const matchesCountry =
      selectedInstitution !== 'todas' || tpl.supportedCountries.includes(selectedCountry);

    const matchesCategory = selectedCategory === 'todos' || tpl.category === selectedCategory;

    const matchesInstitution =
      selectedInstitution === 'todas' ||
      (tpl.institution && tpl.institution.toLowerCase().includes(selectedInstitution.toLowerCase())) ||
      (tpl.institutionName && tpl.institutionName.toLowerCase().includes(selectedInstitution.toLowerCase()));

    const matchesSearch =
      !searchTerm ||
      tpl.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tpl.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tpl.institution && tpl.institution.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (tpl.institutionName && tpl.institutionName.toLowerCase().includes(searchTerm.toLowerCase())) ||
      tpl.applicableNorms.some((n) => n.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesCountry && matchesCategory && matchesInstitution && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-24 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Hero Banner Section */}
      <section className="relative pt-10 pb-14 border-b border-slate-800/80 overflow-hidden">
        
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              
              <div className="inline-flex items-center space-x-2 bg-emerald-950/80 border border-emerald-700/60 px-3.5 py-1.5 rounded-full text-xs font-bold text-emerald-300 mb-4 shadow-sm">
                <Building2 className="w-4 h-4 text-emerald-400" />
                <span>Repositório Oficial de Instituições Acadêmicas</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                Catálogo de Modelos <br />
                <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-blue-400 bg-clip-text text-transparent">
                  Pré-formatados por Universidade
                </span>
              </h1>

              <p className="text-slate-300 text-sm sm:text-base mt-3 font-normal leading-relaxed">
                Acesse modelos oficiais configurados com capa, folha de rosto, elementos pré-textuais e folha de estilos rigorosamente alinhada às normas locais da sua universidade ({currentConfig.flag} {currentConfig.name}).
              </p>
            </div>

            {/* Country Switch Card */}
            <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shrink-0 space-y-2.5 shadow-xl">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <span className="flex items-center space-x-1">
                  <Globe className="w-3.5 h-3.5 text-blue-400" />
                  <span>País / Norma Ativa:</span>
                </span>
                <span className="text-emerald-400 font-mono">{currentConfig.currencySymbol}</span>
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-2xl">{currentConfig.flag}</span>
                <select
                  value={selectedCountry}
                  onChange={(e) => setSelectedCountry(e.target.value as CountryCode)}
                  className="bg-slate-950 text-xs font-extrabold text-white border border-slate-700 rounded-xl px-3 py-2 focus:ring-2 focus:ring-emerald-500 focus:outline-none cursor-pointer"
                >
                  {Object.values(REGIONAL_CONFIGS).map((cfg) => (
                    <option key={cfg.code} value={cfg.code}>
                      {cfg.flag} {cfg.name} ({cfg.defaultNorm})
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-[10px] text-slate-400 flex items-center space-x-1 pt-1 border-t border-slate-800">
                <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                <span>Norma Padrão: <strong>{currentConfig.defaultNorm}</strong></span>
              </div>
            </div>

          </div>

          {/* Advanced Multi-Field Search Control Box */}
          <div className="mt-8 bg-slate-900/90 border border-slate-800/90 rounded-3xl p-5 shadow-2xl space-y-4 relative">
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs font-extrabold text-amber-400 uppercase tracking-wider">
                <Filter className="w-4 h-4 text-amber-400" />
                <span>Filtro de Pesquisa Acadêmica</span>
              </div>
              
              <span className="text-xs text-slate-400 font-mono">
                {filteredTemplates.length} modelo(s) disponível(is)
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              
              {/* 1. Nome ou Título */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">
                  1. Nome ou Título do Trabalho:
                </label>
                <div className="relative flex items-center">
                  <Search className="w-4 h-4 absolute left-3 text-slate-500" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Ex: Monografia, Tese, Artigo, Rapport..."
                    className="w-full pl-9 pr-8 py-2.5 bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs font-semibold text-white placeholder-slate-500 rounded-xl focus:outline-none transition-all"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="absolute right-2.5 p-0.5 text-slate-400 hover:text-white rounded"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* 2. Universidade / Instituição */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">
                  2. Instituição / Universidade:
                </label>
                <div className="relative flex items-center">
                  <Building2 className="w-4 h-4 absolute left-3 text-blue-400" />
                  <select
                    value={selectedInstitution}
                    onChange={(e) => setSelectedInstitution(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs font-bold text-white rounded-xl focus:outline-none transition-all cursor-pointer"
                  >
                    <option value="todas">Todas as Instituições (Internacional & Local)</option>
                    <option value="UNIKIN">🇨🇩 UNIKIN — Université de Kinshasa</option>
                    <option value="UNILU">🇨🇩 UNILU — Université de Lubumbashi</option>
                    <option value="UMNG">🇨🇬 UMNG — Université Marien Ngouabi</option>
                    <option value="UOB">🇬🇦 UOB — Université Omar Bongo</option>
                    <option value="UEM">🇲🇿 UEM — Universidade Eduardo Mondlane</option>
                    <option value="UAN">🇦🇴 UAN — Universidade Agostinho Neto</option>
                    <option value="UNGE">🇬🇶 UNGE — Universidad Nacional de Guinea Ecuatorial</option>
                    <option value="Yaoundé I">🇨🇲 Yaoundé I — Université de Yaoundé I</option>
                    <option value="USP">🇧🇷 USP / ABNT — Universidades do Brasil</option>
                    <option value="CAMES">🌍 Norma CAMES Afrique</option>
                  </select>
                </div>
              </div>

              {/* 3. Categoria de Documento */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase text-slate-400 mb-1">
                  3. Tipo / Categoria de Trabalho:
                </label>
                <div className="relative flex items-center">
                  <BookOpen className="w-4 h-4 absolute left-3 text-emerald-400" />
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-800 focus:border-emerald-500 text-xs font-bold text-white rounded-xl focus:outline-none transition-all cursor-pointer"
                  >
                    <option value="todos">Todos os Tipos de Documento</option>
                    <option value="monografia">Monografia / TCC / Mémoire</option>
                    <option value="artigo">Artigo Científico / Paper</option>
                    <option value="tese">Tese / Dissertação / Doctorat</option>
                    <option value="projeto">Projeto de Pesquisa / Anteprojecto</option>
                    <option value="relatorio">Relatório de Estágio / Rapport de Stage</option>
                  </select>
                </div>
              </div>

            </div>

            {/* Quick University Selector Bar */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mr-1">Universidades Populares:</span>
                {INSTITUTION_BADGES.map((inst) => {
                  const isSelected = selectedInstitution.toLowerCase() === inst.acronym.toLowerCase();
                  return (
                    <button
                      key={inst.acronym}
                      onClick={() => {
                        setSelectedInstitution(inst.acronym);
                        if (inst.country !== selectedCountry) {
                          setSelectedCountry(inst.country as CountryCode);
                        }
                      }}
                      className={`px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all border flex items-center space-x-1 cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-600 border-emerald-500 text-white shadow-md shadow-emerald-950/50'
                          : 'bg-slate-950 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      <span>{inst.flag}</span>
                      <span>{inst.acronym}</span>
                    </button>
                  );
                })}
              </div>

              {(searchTerm || selectedInstitution !== 'todas' || selectedCategory !== 'todos') && (
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedInstitution('todas');
                    setSelectedCategory('todos');
                  }}
                  className="text-xs font-bold text-rose-400 hover:text-rose-300 underline flex items-center space-x-1"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Resetar Filtros</span>
                </button>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* Main Templates Display Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Category Pill Switcher Bar */}
        <div className="bg-slate-900/80 border border-slate-800/80 p-2 rounded-2xl mb-8 flex items-center justify-between gap-4 overflow-x-auto scrollbar-none">
          <div className="flex items-center space-x-1">
            {[
              { id: 'todos', label: 'Todos os Tipos' },
              { id: 'monografia', label: 'Monografia / TCC' },
              { id: 'artigo', label: 'Artigo Científico' },
              { id: 'tese', label: 'Tese / Dissertação' },
              { id: 'projeto', label: 'Projeto de Pesquisa' },
              { id: 'relatorio', label: 'Relatório de Estágio' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/50'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-400 font-mono font-semibold shrink-0 pr-3 hidden sm:block">
            {filteredTemplates.length} modelo(s)
          </div>
        </div>

        {/* Cards Grid */}
        {filteredTemplates.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTemplates.map((tpl) => (
              <div
                key={tpl.id}
                className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-950/40 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
              >
                
                {/* Paper Visual Preview Mockup Box */}
                <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 relative min-h-[195px] flex items-center justify-center overflow-hidden mb-5 group-hover:border-slate-700 transition-colors">
                  
                  {/* Subtle Background Paper Pattern */}
                  <div className="w-full max-w-[210px] h-[150px] bg-slate-900 rounded-xl shadow-2xl border border-slate-700/80 p-3.5 flex flex-col justify-between transform group-hover:scale-105 transition-transform duration-300 select-none">
                    
                    <div className="text-[9px] font-serif uppercase tracking-widest text-center">
                      <p className="font-extrabold text-blue-400 line-clamp-1">{tpl.institutionName || currentConfig.name.toUpperCase()}</p>
                      <p className="mt-1 font-bold text-white line-clamp-2 leading-tight">{tpl.title}</p>
                    </div>

                    <div className="space-y-1 my-2">
                      <div className="h-1 bg-slate-800 rounded w-full" />
                      <div className="h-1 bg-slate-800 rounded w-4/5" />
                      <div className="h-1 bg-slate-800 rounded w-3/5" />
                    </div>

                    <div className="flex items-center justify-between text-[7px] text-slate-400 font-mono border-t border-slate-800 pt-1">
                      <span>Norma: {tpl.applicableNorms[0]}</span>
                      <span className="text-emerald-400 font-bold">{tpl.pageEstimate}</span>
                    </div>
                  </div>

                  {/* Badge floating on top right */}
                  <div className="absolute top-3 right-3">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider bg-emerald-950 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-800/80 shadow-md">
                      {tpl.badge}
                    </span>
                  </div>
                </div>

                {/* Card Body Info */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-1.5 text-xs text-blue-400 font-extrabold uppercase tracking-wide">
                        <Building2 className="w-3.5 h-3.5 text-blue-400" />
                        <span className="line-clamp-1">{tpl.institutionName || 'Modelo Oficial'}</span>
                      </div>
                      
                      <span className="text-[10px] text-slate-400 font-mono">
                        {tpl.pageEstimate}
                      </span>
                    </div>

                    <h3 className="font-bold text-white text-base group-hover:text-emerald-300 transition-colors leading-snug">
                      {tpl.title}
                    </h3>
                    
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed line-clamp-3">
                      {tpl.description}
                    </p>

                    {/* Norm Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {tpl.applicableNorms.map((norm) => (
                        <span
                          key={norm}
                          className="text-[10px] font-bold bg-slate-950 text-emerald-400 px-2 py-0.5 rounded-lg border border-slate-800"
                        >
                          ✓ {norm}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Action Buttons */}
                  <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-2">
                    <button
                      onClick={() => setActivePreviewModal(tpl)}
                      className="flex-1 py-2.5 bg-slate-950 hover:bg-slate-800 text-slate-200 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 border border-slate-800 transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-slate-400" />
                      <span>{t.previewTemplate}</span>
                    </button>

                    <button
                      onClick={() => onSelectTemplate(tpl.id)}
                      className="flex-1 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-lg shadow-emerald-950/50 transition-all hover:scale-[1.02] cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>{t.useTemplate}</span>
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          /* Empty Search State */
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-12 text-center shadow-xl max-w-md mx-auto my-12">
            <Building2 className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <h3 className="text-lg font-black text-white">
              Nenhuma instituição ou modelo encontrado
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Tente pesquisar por outra universidade como UNIKIN, UMNG, UEM, UAN, USP ou limpe os filtros para visualizar todas as opções.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedInstitution('todas');
                setSelectedCategory('todos');
              }}
              className="mt-6 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold rounded-xl shadow-lg cursor-pointer"
            >
              Resetar Filtros de Busca
            </button>
          </div>
        )}

      </section>

      {/* Interactive Visual Preview Modal */}
      <TemplatePreviewModal
        template={activePreviewModal}
        selectedCountry={selectedCountry}
        onClose={() => setActivePreviewModal(null)}
        onSelectTemplate={() => {
          if (activePreviewModal) {
            onSelectTemplate(activePreviewModal.id);
          }
        }}
      />

    </div>
  );
};
