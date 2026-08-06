import React, { useState, useEffect } from 'react';
import { CountryCode, UserReview, AcademicTemplate, UserDocument } from '../types';
import { REGIONAL_CONFIGS } from '../data/normsAndTemplates';
import { ReviewsSection } from './ReviewsSection';
import { TemplatePreviewModal } from './TemplatePreviewModal';
import { getTranslation } from '../lib/translations';
import {
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Zap,
  Camera,
  Award,
  FileText,
  Cpu,
  Globe,
  CheckCircle2,
  Ruler,
  Building2,
  FolderOpen,
} from 'lucide-react';

interface HomeViewProps {
  onStartNewDocument: (templateId?: string) => void;
  onExploreTemplates: (institutionFilter?: string) => void;
  onGoToMyDocs: () => void;
  selectedCountry: CountryCode;
  setSelectedCountry: (code: CountryCode) => void;
  reviews: UserReview[];
  onAddReview: (review: Omit<UserReview, 'id' | 'date'>) => void;
  userDocuments?: UserDocument[];
  onOpenDocument?: (docId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onStartNewDocument,
  onExploreTemplates,
  onGoToMyDocs,
  selectedCountry,
  reviews,
  onAddReview,
  userDocuments = [],
  onOpenDocument,
}) => {
  const currentConfig = REGIONAL_CONFIGS[selectedCountry] || REGIONAL_CONFIGS.BR;
  const t = getTranslation(selectedCountry);

  // State for interactive Hero Document Preview
  const [heroPreviewNorm, setHeroPreviewNorm] = useState<string>(currentConfig.defaultNorm);
  const [heroPreviewChapter, setHeroPreviewChapter] = useState<'cover' | 'intro' | 'katex'>('intro');

  // State for Template Preview Modal
  const [previewTemplate, setPreviewTemplate] = useState<AcademicTemplate | null>(null);

  useEffect(() => {
    setHeroPreviewNorm(currentConfig.defaultNorm);
  }, [selectedCountry, currentConfig.defaultNorm]);

  // Featured regional institutions list
  const TOP_INSTITUTIONS = [
    { acronym: 'UNIKIN', name: 'Université de Kinshasa', flag: '🇨🇩', country: 'CD', desc: 'Mémoire de Licence & Thèse' },
    { acronym: 'UMNG', name: 'Université Marien Ngouabi', flag: '🇨🇬', country: 'CG', desc: 'Thèse Doctorat & CAMES' },
    { acronym: 'UOB', name: 'Université Omar Bongo', flag: '🇬🇦', country: 'GA', desc: 'Rapport de Stage & Mémoire' },
    { acronym: 'UEM', name: 'Universidade Eduardo Mondlane', flag: '🇲🇿', country: 'MZ', desc: 'Trabalho de Fim de Curso' },
    { acronym: 'UAN', name: 'Universidade Agostinho Neto', flag: '🇦🇴', country: 'AO', desc: 'Monografia de Licenciatura' },
    { acronym: 'UNGE', name: 'Universidad de Guinea Ecuatorial', flag: '🇬🇶', country: 'GQ', desc: 'Tesis de Grado & APA' },
    { acronym: 'Yaoundé I', name: 'Université de Yaoundé I', flag: '🇨🇲', country: 'CM', desc: 'Mémoire & Articles CAMES' },
    { acronym: 'USP / ABNT', name: 'Universidades do Brasil', flag: '🇧🇷', country: 'BR', desc: 'ABNT NBR 14724 / 6023' },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-20 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Template Preview Modal */}
      {previewTemplate && (
        <TemplatePreviewModal
          template={previewTemplate}
          selectedCountry={selectedCountry}
          onClose={() => setPreviewTemplate(null)}
          onSelectTemplate={(tpl) => {
            setPreviewTemplate(null);
            onStartNewDocument(tpl.id);
          }}
        />
      )}

      {/* Hero Section */}
      <section className="relative text-white overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-800/80">
        
        {/* Subtle Ambient Radial Glowing Lights */}
        <div className="absolute top-0 left-1/3 w-[700px] h-[700px] bg-emerald-500/10 blur-[160px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Value Proposition & Primary CTAs */}
            <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
              
              {/* Regional Pill Indicator */}
              <div className="inline-flex items-center space-x-3 bg-slate-900/90 border border-slate-800/90 rounded-full px-4 py-2 text-xs text-slate-300 backdrop-blur-xl shadow-lg">
                <span className="text-lg">{currentConfig.flag}</span>
                <span className="font-extrabold text-emerald-400">{currentConfig.name}</span>
                <span className="text-slate-700">•</span>
                <span className="text-slate-300 font-semibold">{t.appliedNorm}: <strong className="text-white font-black">{currentConfig.defaultNorm}</strong></span>
              </div>

              {/* Main Display Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">
                  {t.heroTitle}
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300/90 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {t.heroSubtitle}
              </p>

              {/* Main Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                
                <button
                  onClick={() => onStartNewDocument()}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-slate-950 font-black text-base rounded-2xl shadow-xl shadow-emerald-950/60 flex items-center justify-center space-x-2.5 transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                >
                  <Sparkles className="w-5 h-5 text-slate-950" />
                  <span>{t.heroCtaStart}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>

                <button
                  onClick={onGoToMyDocs}
                  className="w-full sm:w-auto px-7 py-4 bg-slate-900/90 hover:bg-slate-800/90 text-emerald-300 border border-slate-800 rounded-2xl font-bold text-base flex items-center justify-center space-x-2.5 transition-all hover:border-slate-700 active:scale-[0.98] cursor-pointer"
                >
                  <FolderOpen className="w-5 h-5 text-emerald-400" />
                  <span>{t.navMyDocs} ({userDocuments.length})</span>
                </button>

                <button
                  onClick={() => onExploreTemplates()}
                  className="w-full sm:w-auto px-7 py-4 bg-slate-900/60 hover:bg-slate-800/60 text-slate-300 border border-slate-800/80 rounded-2xl font-bold text-base flex items-center justify-center space-x-2.5 transition-all hover:text-white hover:border-slate-700 cursor-pointer"
                >
                  <Building2 className="w-5 h-5 text-blue-400" />
                  <span>{t.catalogTitle}</span>
                </button>

              </div>

              {/* Platform Guarantees Metrics Grid */}
              <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-3.5 text-left border-t border-slate-800/80">
                <div className="p-3 bg-slate-900/80 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-colors">
                  <div className="flex items-center space-x-1.5 text-blue-400 font-extrabold text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0 text-blue-400" />
                    <span>{t.offlineLabel}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-tight font-medium">{t.offlineDesc}</p>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-colors">
                  <div className="flex items-center space-x-1.5 text-emerald-400 font-extrabold text-sm">
                    <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-400" />
                    <span>{t.reformatLabel}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-tight font-medium">{t.reformatDesc}</p>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-colors">
                  <div className="flex items-center space-x-1.5 text-amber-400 font-extrabold text-sm">
                    <Award className="w-4 h-4 shrink-0 text-amber-400" />
                    <span>{t.advisorLabel}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-tight font-medium">{t.advisorDesc}</p>
                </div>

                <div className="p-3 bg-slate-900/80 rounded-2xl border border-slate-800/80 hover:border-slate-700 transition-colors">
                  <div className="flex items-center space-x-1.5 text-cyan-400 font-extrabold text-sm">
                    <FileText className="w-4 h-4 shrink-0 text-cyan-400" />
                    <span>{t.docsLabel}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 leading-tight font-medium">{t.docsDesc}</p>
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Paper Preview */}
            <div className="lg:col-span-5 relative">
              <div className="bg-slate-900/90 rounded-3xl p-5 border border-slate-800 shadow-2xl relative">
                
                {/* Header Controls */}
                <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-slate-800 text-xs">
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1.5">
                      <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                      <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                    </div>
                    <span className="font-mono text-[11px] text-slate-400 font-semibold pl-2">
                      A4 Canvas • {heroPreviewNorm}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1 bg-slate-950 px-2.5 py-1 rounded-full border border-slate-800 text-[10px] font-bold text-emerald-400">
                    <Ruler className="w-3 h-3 text-emerald-400" />
                    <span>{t.marginsValidated}</span>
                  </div>
                </div>

                {/* Sub-tabs for switching preview mode */}
                <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1.5 rounded-xl text-[11px] font-extrabold mb-3.5">
                  <button
                    onClick={() => setHeroPreviewChapter('cover')}
                    className={`py-1.5 rounded-lg transition-all cursor-pointer ${
                      heroPreviewChapter === 'cover'
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {t.coverOfficial}
                  </button>
                  <button
                    onClick={() => setHeroPreviewChapter('intro')}
                    className={`py-1.5 rounded-lg transition-all cursor-pointer ${
                      heroPreviewChapter === 'intro'
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {t.marginsAndIndent}
                  </button>
                  <button
                    onClick={() => setHeroPreviewChapter('katex')}
                    className={`py-1.5 rounded-lg transition-all cursor-pointer ${
                      heroPreviewChapter === 'katex'
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {t.katexAndFormulas}
                  </button>
                </div>

                {/* Simulated A4 Paper Canvas Sheet */}
                <div className="bg-white text-slate-900 rounded-xl p-6 sm:p-7 shadow-2xl min-h-[360px] font-serif text-[11px] relative flex flex-col justify-between border border-slate-200 select-none">
                  
                  {/* Paper Ruler Overlay Labels */}
                  <div className="absolute top-1.5 left-2.5 text-[8px] font-mono text-slate-400">
                    3cm Sup | 3cm Esq
                  </div>
                  <div className="absolute bottom-1.5 right-2.5 text-[8px] font-mono text-slate-400">
                    2cm Inf | 2cm Dir
                  </div>

                  {/* PREVIEW 1: COVER */}
                  {heroPreviewChapter === 'cover' && (
                    <div className="space-y-6 text-center my-auto">
                      <div className="uppercase font-extrabold tracking-wider text-[10px] text-slate-800 space-y-0.5">
                        <p>{currentConfig.name.toUpperCase()} ACADEMIC INSTITUTION</p>
                        <p className="text-[9px] text-emerald-700 font-sans capitalize font-bold">
                          Norma {heroPreviewNorm}
                        </p>
                        <p className="text-[9px] text-slate-600">FACULTAD DE CIENCIAS Y TECNOLOGÍA</p>
                      </div>

                      <div className="py-4 border-y border-slate-200 my-2">
                        <h4 className="font-black text-xs sm:text-sm text-slate-900 uppercase tracking-wide leading-snug">
                          THÈSE / MEMOIRE / TRABAJO FORMATADO ({heroPreviewNorm})
                        </h4>
                      </div>

                      <div className="space-y-1 text-[9px] font-sans text-slate-700">
                        <p className="font-bold uppercase tracking-wider">AUTOR: JEAN-PAUL / MARIA SILVA</p>
                        <p className="text-slate-500">2026</p>
                      </div>
                    </div>
                  )}

                  {/* PREVIEW 2: INTRO & MARGINS */}
                  {heroPreviewChapter === 'intro' && (
                    <div className="space-y-3 leading-relaxed text-justify">
                      <div className="border-b pb-1 mb-2 flex items-center justify-between text-[8px] font-sans text-slate-500">
                        <span>CHAPITRE 1 / CAPÍTULO 1</span>
                        <span className="font-mono font-bold bg-slate-100 px-1.5 py-0.5 rounded">Pág. 1</span>
                      </div>

                      <h3 className="font-black text-xs uppercase text-slate-900 tracking-wide font-serif">
                        1. INTRODUCTION & OBJECTIFS
                      </h3>

                      <p className="indent-6 text-slate-800 text-[10.5px]">
                        {t.appliedNorm}: <strong className="text-emerald-700">{heroPreviewNorm}</strong>. Worconsince automatise le respect de toutes les règles typographiques de votre université.
                      </p>

                      <div className="pl-10 pr-2 py-1.5 my-2 text-[9.5px] border-l-2 border-emerald-600 bg-slate-50 text-slate-700 font-serif leading-snug">
                        "Citação longa formatada com recuo institucional exato da margem e fonte ajustada." (2026).
                      </div>
                    </div>
                  )}

                  {/* PREVIEW 3: KATEX & CITATIONS */}
                  {heroPreviewChapter === 'katex' && (
                    <div className="space-y-3 leading-relaxed">
                      <div className="border-b pb-1 mb-2 flex items-center justify-between text-[8px] font-sans text-slate-500">
                        <span>MODELAGEM MATEMÁTICA & KATEX</span>
                        <span className="font-mono font-bold bg-slate-100 px-1.5 py-0.5 rounded">Pág. 12</span>
                      </div>

                      <p className="text-[10px] text-slate-800 font-serif">
                        {t.katexEngineDesc}
                      </p>

                      <div className="bg-emerald-50/80 p-3 rounded-lg border border-emerald-200 text-center font-mono font-bold text-emerald-950 text-xs my-2 shadow-xs">
                        E = mc² &nbsp;&nbsp;|&nbsp;&nbsp; f(x) = ∫₀^∞ e^(-x²) dx
                      </div>
                    </div>
                  )}

                  {/* Paper Footer Marker */}
                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[8px] font-sans text-slate-400 font-medium">
                    <span>worconsince — Academic Advisor</span>
                    <span>{heroPreviewNorm}</span>
                  </div>
                </div>

                {/* Hero Mockup Bottom Bar */}
                <div className="mt-3.5 flex items-center justify-between">
                  <span className="text-[11px] text-slate-400 font-medium flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{t.regionalApproved}</span>
                  </span>

                  <button
                    onClick={() => onStartNewDocument()}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-slate-950 rounded-xl text-xs font-black flex items-center space-x-1.5 shadow-md transition-all hover:scale-105 cursor-pointer"
                  >
                    <span>{t.openInEditor}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* RECENT SAVED DOCUMENTS CAROUSEL */}
      {userDocuments.length > 0 && (
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-slate-900">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="inline-flex items-center space-x-1.5 bg-emerald-950 text-emerald-300 border border-emerald-800 px-3 py-1 rounded-full text-xs font-extrabold mb-1.5">
                <FolderOpen className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.yourSavedDocs}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                {t.continueWriting}
              </h2>
            </div>

            <button
              onClick={onGoToMyDocs}
              className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center space-x-1 cursor-pointer"
            >
              <span>{t.viewAll} ({userDocuments.length})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {userDocuments.slice(0, 3).map((doc) => (
              <div
                key={doc.id}
                onClick={() => onOpenDocument && onOpenDocument(doc.id)}
                className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-lg hover:border-emerald-500/80 cursor-pointer transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3 text-xs">
                    <span className="font-mono text-emerald-400 font-bold bg-emerald-950 px-2.5 py-1 rounded-full border border-emerald-800/80 text-[10px]">
                      {doc.norm}
                    </span>
                    <span className="text-slate-400 text-[11px] font-mono">{doc.updatedAt}</span>
                  </div>
                  <h3 className="font-bold text-white text-base group-hover:text-emerald-400 transition-colors line-clamp-2 leading-snug">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 font-medium">{doc.institution || t.anyInstitutionText}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono text-[11px]">{doc.wordCount} {t.wordsCount}</span>
                  <span className="font-extrabold text-emerald-400 flex items-center space-x-1 group-hover:translate-x-1 transition-transform">
                    <span>{t.openDocument}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* INSTITUTIONS EXPLORER HIGHLIGHT */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 bg-blue-950 text-blue-300 border border-blue-800 px-4 py-1.5 rounded-full text-xs font-extrabold mb-3">
            <Building2 className="w-4 h-4 text-blue-400" />
            <span>{t.supportedInstitutions}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            {t.findOfficialModel}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            {t.findOfficialModelDesc}
          </p>
        </div>

        {/* Grid of Institution Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOP_INSTITUTIONS.map((inst) => (
            <div
              key={inst.acronym}
              onClick={() => onExploreTemplates(inst.acronym)}
              className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl hover:border-blue-500/80 transition-all duration-300 cursor-pointer flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl">{inst.flag}</span>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-slate-950 text-slate-300 border border-slate-800 px-3 py-1 rounded-full">
                    {inst.acronym}
                  </span>
                </div>

                <h3 className="font-extrabold text-white text-base group-hover:text-blue-400 transition-colors leading-snug">
                  {inst.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1.5 font-medium">
                  {inst.desc}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-extrabold text-blue-400">
                <span>{t.viewModels} {inst.acronym}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Universal Banner Notice */}
        <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-linear-to-r from-blue-950 via-slate-900 to-indigo-950 border border-blue-800/80 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-2 text-center md:text-left">
              <div className="inline-flex items-center space-x-2 bg-emerald-950 text-emerald-300 border border-emerald-800 px-3 py-1 rounded-full text-xs font-bold">
                <Globe className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.universalInstitutionBadge}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                {t.universalCoverageTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
                {t.universalCoverageDesc}
              </p>
            </div>

            <button
              onClick={() => onStartNewDocument()}
              className="px-6 py-3.5 bg-blue-500 hover:bg-blue-400 text-slate-950 font-black text-xs sm:text-sm rounded-2xl shadow-lg transition-all shrink-0 flex items-center space-x-2 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <span>{t.heroCtaStart}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* CORE INNOVATIONS GRID */}
      <section className="py-20 bg-slate-900/60 border-y border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center space-x-2 bg-emerald-950 text-emerald-300 border border-emerald-800 px-4 py-1.5 rounded-full text-xs font-extrabold mb-3">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span>{t.exclusiveTechBadge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {t.exclusiveTechTitle}
            </h2>
            <p className="text-slate-400 text-base mt-2">
              {t.exclusiveTechSub}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Card 1: OCR de Livros Físicos */}
            <div className="bg-slate-900 p-7 rounded-3xl border border-slate-800 shadow-xl hover:border-emerald-500/60 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-blue-950 text-blue-400 border border-blue-800 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Camera className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-white">{t.feature1Title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed font-normal">
                {t.feature1Desc}
              </p>
            </div>

            {/* Card 2: Worconsince Advisor */}
            <div className="bg-slate-900 p-7 rounded-3xl border border-slate-800 shadow-xl hover:border-emerald-500/60 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-amber-950 text-amber-400 border border-amber-800 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-white">{t.feature2Title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed font-normal">
                {t.feature2Desc}
              </p>
            </div>

            {/* Card 3: Simulador de Banca de Tese */}
            <div className="bg-slate-900 p-7 rounded-3xl border border-slate-800 shadow-xl hover:border-emerald-500/60 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-indigo-950 text-indigo-400 border border-indigo-800 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-white">{t.feature3Title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed font-normal">
                {t.feature3Desc}
              </p>
            </div>

            {/* Card 4: Botão Pânico */}
            <div className="bg-slate-900 p-7 rounded-3xl border border-slate-800 shadow-xl hover:border-emerald-500/60 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-rose-950 text-rose-400 border border-rose-800 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-white">{t.panicButton} (Named Ranges)</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed font-normal">
                {t.feature4Desc}
              </p>
            </div>

            {/* Card 5: Equações KaTeX */}
            <div className="bg-slate-900 p-7 rounded-3xl border border-slate-800 shadow-xl hover:border-emerald-500/60 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-emerald-950 text-emerald-400 border border-emerald-800 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-white">{t.katexEngineTitle}</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed font-normal">
                {t.katexEngineDesc}
              </p>
            </div>

            {/* Card 6: Fila Assíncrona Google Docs */}
            <div className="bg-slate-900 p-7 rounded-3xl border border-slate-800 shadow-xl hover:border-emerald-500/60 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-purple-950 text-purple-400 border border-purple-800 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-white">{t.errorFreeExportTitle}</h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed font-normal">
                {t.errorFreeExportDesc}
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* NORMS COMPARISON MATRIX */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 bg-indigo-950 text-indigo-300 border border-indigo-800 px-4 py-1.5 rounded-full text-xs font-extrabold mb-3">
            <Ruler className="w-4 h-4 text-indigo-400" />
            <span>{t.normsMatrixTitle}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            {t.normsMatrixSub}
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            {t.normsMatrixDesc}
          </p>
        </div>

        {/* Norm Table */}
        <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-x-auto shadow-2xl">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-950 text-slate-300 font-extrabold border-b border-slate-800">
                <th className="p-4 uppercase tracking-wider">Norma / Região</th>
                <th className="p-4">Margens (Sup/Esq/Inf/Dir)</th>
                <th className="p-4">Espaçamento & Fonte</th>
                <th className="p-4">Citação Indentada</th>
                <th className="p-4">Formatação de Capa</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300">
              <tr className="hover:bg-slate-800/50 transition-colors">
                <td className="p-4 font-bold flex items-center space-x-2">
                  <span>🇧🇷 ABNT (Brasil)</span>
                </td>
                <td className="p-4 font-mono text-emerald-400">3cm / 3cm / 2cm / 2cm</td>
                <td className="p-4">1,5 entrelinhas • Arial/Times 12pt</td>
                <td className="p-4">Recuo 4,0cm • Fonte 10pt</td>
                <td className="p-4">Centralizada, caixa alta</td>
              </tr>
              <tr className="hover:bg-slate-800/50 transition-colors">
                <td className="p-4 font-bold flex items-center space-x-2">
                  <span>🇨🇩 UNIKIN / UNILU (RDC)</span>
                </td>
                <td className="p-4 font-mono text-emerald-400">2,5cm / 3cm / 2,5cm / 2,5cm</td>
                <td className="p-4">1,5 entrelinhas • Times 12pt</td>
                <td className="p-4">Recuo 3,0cm • Aspas francesas</td>
                <td className="p-4">Com brasão institucional</td>
              </tr>
              <tr className="hover:bg-slate-800/50 transition-colors">
                <td className="p-4 font-bold flex items-center space-x-2">
                  <span>🇨🇬 UMNG / CAMES (Congo)</span>
                </td>
                <td className="p-4 font-mono text-emerald-400">2,5cm / 3cm / 2,5cm / 2,5cm</td>
                <td className="p-4">1,5 entrelinhas • Garamond/Times</td>
                <td className="p-4">Recuo 3,5cm • Fonte 11pt</td>
                <td className="p-4">Logotipo centrado + menção júri</td>
              </tr>
              <tr className="hover:bg-slate-800/50 transition-colors">
                <td className="p-4 font-bold flex items-center space-x-2">
                  <span>🇲ℤ UEM / UP (Moçambique)</span>
                </td>
                <td className="p-4 font-mono text-emerald-400">3cm / 3cm / 2cm / 2cm</td>
                <td className="p-4">1,5 entrelinhas • Arial/Times 12pt</td>
                <td className="p-4">Recuo 4,0cm • Fonte 10pt</td>
                <td className="p-4">Nome autor, título e ano</td>
              </tr>
              <tr className="hover:bg-slate-800/50 transition-colors bg-emerald-950/20">
                <td className="p-4 font-bold flex items-center space-x-2 text-emerald-400">
                  <span>🏥 Norma Vancouver / ICMJE</span>
                </td>
                <td className="p-4 font-mono text-emerald-400">2,5cm / 2,5cm / 2,5cm / 2,5cm</td>
                <td className="p-4">1,5 entrelinhas • Times 12pt</td>
                <td className="p-4">Citação numérica [1] sequencial</td>
                <td className="p-4">Título, Autores, Resumo IMRaD</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <ReviewsSection
        selectedCountry={selectedCountry}
        reviews={reviews}
        onAddReview={onAddReview}
      />

      {/* LOCAL PAYMENT METHODS BANNER */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-emerald-950/80 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 border border-slate-800">
          <div className="max-w-2xl text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-emerald-950 border border-emerald-800 px-4 py-1.5 rounded-full text-xs font-bold text-emerald-300 mb-3">
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>{t.paymentAccessible}</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">
              {t.paymentBannerTitle} ({currentConfig.flag} {currentConfig.currencySymbol})
            </h3>
            <p className="text-slate-300 text-sm mt-2.5 leading-relaxed font-normal">
              {t.paymentBannerDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <div className="bg-slate-950/90 border border-slate-800 px-4 py-3 rounded-2xl text-xs font-bold flex items-center space-x-2 shadow-md">
              <span>⚡</span>
              <span>PIX Instantâneo</span>
            </div>
            <div className="bg-slate-950/90 border border-slate-800 px-4 py-3 rounded-2xl text-xs font-bold flex items-center space-x-2 shadow-md">
              <span>📲</span>
              <span>MTN MoMo</span>
            </div>
            <div className="bg-slate-950/90 border border-slate-800 px-4 py-3 rounded-2xl text-xs font-bold flex items-center space-x-2 shadow-md">
              <span>📲</span>
              <span>Airtel Money</span>
            </div>
            <div className="bg-slate-950/90 border border-slate-800 px-4 py-3 rounded-2xl text-xs font-bold flex items-center space-x-2 shadow-md">
              <span>🇲🇿</span>
              <span>M-Pesa / e-Mola</span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
