import React, { useState } from 'react';
import {
  X,
  Building2,
  Palette,
  Layout,
  UserCheck,
  Check,
  Sparkles,
  Info,
  ChevronRight,
  Sliders,
  SlidersHorizontal,
  Compass,
  FileText,
  Bookmark,
  Printer,
  Aperture,
} from 'lucide-react';
import { InstitutionalConfig, CountryCode } from '../types';

interface InstitutionalConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentTitle: string;
  country: CountryCode;
  norm: string;
  initialConfig?: InstitutionalConfig;
  onSaveConfig: (config: InstitutionalConfig, newCoverHtml?: string) => void;
}

// Default University & Area Presets
export const UNIVERSITY_PRESETS: Array<{
  id: string;
  country: CountryCode;
  universityName: string;
  faculty: string;
  department: string;
  course: string;
  badge: string;
  config: Partial<InstitutionalConfig>;
}> = [
  {
    id: 'auk_kinshasa_rdc',
    country: 'CD',
    universityName: 'AMERICAN UNIVERSITY OF KINSHASA (AUK)',
    faculty: 'FACULTÉ DES SCIENCES INFORMATIQUES',
    department: 'DEPARTEMENT D\'ALGORITHMIQUE ET SOFTWARE',
    course: 'L1 INFORMATIQUE',
    badge: '🇨🇩 AUK Kinshasa (Moldura & Caixa)',
    config: {
      coverTheme: 'classic_white',
      coverTextColor: '#1E3A8A',
      ministryHeader: 'RÉPUBLIQUE DÉMOCRATIQUE DU CONGO\nMINISTÈRE DE L\'ENSEIGNEMENT SUPÉRIEUR ET UNIVERSITAIRE',
      borderStyle: 'ornamental_border',
      titleBoxStyle: 'rounded_box',
      academicYearRibbon: true,
      logoPosition: 'top_center',
      workTypeLabel: 'TRAVAIL PRATIQUE DE : ALGORITHMIQUE',
      authorName: 'NOM DU PRÉSENTATEUR',
      periodAndShift: 'Classe : L1 INFORMATIQUE | Professeur : Prof. Dr. MBALA',
      city: 'KINSHASA / GOMBE',
      year: '2024 - 2025',
      fieldArea: 'exactas',
      fontFamily: 'Arial',
    },
  },
  {
    id: 'upc_droit_rdc',
    country: 'CD',
    universityName: 'UNIVERSITÉ PROTESTANTE AU CONGO (U.P.C)',
    faculty: 'FACULTÉ DE DROIT',
    department: 'DEPARTEMENT DE DROIT PUBLIC ET SOCIOLOGIE',
    course: 'L1 LMD DROIT',
    badge: '🇨🇩 UPC Droit (Pergaminho & Fita)',
    config: {
      coverTheme: 'classic_white',
      coverTextColor: '#991B1B',
      ministryHeader: 'RÉPUBLIQUE DÉMOCRATIQUE DU CONGO\nMINISTÈRE DE L\'ENSEIGNEMENT SUPÉRIEUR ET UNIVERSITAIRE',
      borderStyle: 'tribal_border',
      titleBoxStyle: 'scroll_banner',
      academicYearRibbon: true,
      logoPosition: 'top_left',
      workTypeLabel: 'TRAVAIL PRATIQUE DE L\'INTRODUCTION À LA SOCIOLOGIE DU DROIT',
      authorName: 'DANIELA MUSIMBWA DANIELA',
      periodAndShift: 'L1 LMD DROIT',
      city: 'BP 4745 KINSHASA - LINGWALA',
      year: '2024 - 2025',
      fieldArea: 'sociais',
      fontFamily: 'Times New Roman',
    },
  },
  {
    id: 'upc_economie_rdc',
    country: 'CD',
    universityName: 'UNIVERSITÉ PROTESTANTE AU CONGO',
    faculty: 'FACULTÉ D\'ADMINISTRATION DES AFFAIRES ET SCIENCES ÉCONOMIQUES',
    department: 'DÉPARTEMENT D\'ADMINISTRATION DES AFFAIRES',
    course: 'LICENCE EN ADMINISTRATION DES AFFAIRES',
    badge: '🇨🇩 UPC Économie (Cartão Sombreado)',
    config: {
      coverTheme: 'classic_white',
      coverTextColor: '#0F172A',
      borderStyle: 'tribal_border',
      titleBoxStyle: 'shaded_card',
      academicYearRibbon: true,
      logoPosition: 'top_center',
      workTypeLabel: 'Mémoire présenté et défendu en vue de l\'obtention du titre de Licencié en Administration des Affaires',
      authorName: 'KAZADI KITENGE FRANCK',
      tutorRole: 'Directeur',
      tutorName: 'EMILE NGOIE KASONGO (Professeur)',
      city: 'B.P. 4745 KINSHASA/LINGWALA',
      year: '2017 - 2018',
      fieldArea: 'sociais',
      fontFamily: 'Times New Roman',
    },
  },
  {
    id: 'uan_economia_angola',
    country: 'AO',
    universityName: 'UNIVERSIDADE AGOSTINHO NETO',
    faculty: 'FACULDADE DE ECONOMIA',
    department: 'DEPARTAMENTO DE ECONOMIA',
    course: 'LICENCIATURA EM ECONOMIA',
    badge: '🇦🇴 UAN Economia (Moldura)',
    config: {
      coverTheme: 'classic_white',
      coverTextColor: '#0F172A',
      borderStyle: 'double_frame',
      logoPosition: 'top_center',
      authorPosition: 'top_below_logo',
      authorName: 'Martins Paulo Afonso',
      tutorPosition: 'right_box_middle',
      tutorRole: 'Orientador',
      tutorName: 'Kiombo Jean Marie; PhD',
      titleStyle: 'uppercase_bold',
      city: 'LUANDA-ANGOLA',
      year: 'Maio, 2016',
      fieldArea: 'sociais',
      fontFamily: 'Times New Roman',
      lineSpacing: '1.5',
      paragraphIndent: '1.25cm',
    },
  },
  {
    id: 'isced_huila_angola',
    country: 'AO',
    universityName: 'UNIVERSIDADE AGOSTINHO NETO',
    faculty: 'CENTRO UNIVERSITÁRIO DA HUÍLA',
    department: 'INSTITUTO SUPERIOR DE CIÊNCIAS DA EDUCAÇÃO',
    course: 'DISCIPLINA DE HISTOLOGIA GERAL HUMANA',
    badge: '🇦🇴 ISCED Huíla (Linhas Lateral)',
    config: {
      coverTheme: 'classic_white',
      coverTextColor: '#0F172A',
      borderStyle: 'vertical_left_line',
      logoPosition: 'top_left',
      authorPosition: 'below_title',
      authorName: 'Lic. Maria Antonieta Josefina Sabina Baptista',
      tutorRole: 'Orientador',
      tutorName: 'Corpo Docente ISCED',
      titleStyle: 'uppercase_bold',
      city: 'LUBANGO',
      year: '2006',
      fieldArea: 'saude',
      fontFamily: 'Times New Roman',
      lineSpacing: '1.5',
    },
  },
  {
    id: 'ujes_direito_huambo',
    country: 'AO',
    universityName: 'UNIVERSIDADE JOSÉ EDUARDO DOS SANTOS',
    faculty: 'UJES-HUAMBO / FACULDADE DE DIREITO',
    department: 'DEPARTAMENTO DE DIREITO PÚBLICO',
    course: 'LICENCIATURA EM DIREITO',
    badge: '🇦🇴 UJES Direito (Alinhado)',
    config: {
      coverTheme: 'classic_white',
      coverTextColor: '#0F172A',
      borderStyle: 'none',
      logoPosition: 'top_center',
      workTypeLabel: 'Trabalho Individual de Metodologia de Investigação Científica',
      authorName: 'David Filipe G. Canga',
      periodAndShift: 'Período: Pós-Laboral | Curso: Direito | Turma: 2024-2025 | 1º Ano',
      tutorRole: 'Docente da cadeira',
      tutorName: 'Dr. Ismael Silva',
      signatureLine: true,
      tutorPosition: 'bottom_right',
      titleStyle: 'uppercase_bold',
      city: 'HUAMBO - ANGOLA',
      year: '2025',
      fieldArea: 'sociais',
      fontFamily: 'Times New Roman',
    },
  },
  {
    id: 'ujes_isph_huambo',
    country: 'AO',
    universityName: 'UNIVERSIDADE JOSÉ EDUARDO DOS SANTOS',
    faculty: 'INSTITUTO SUPERIOR POLITÉCNICO DO HUAMBO',
    department: 'DEPARTAMENTO DAS TECNOLOGIAS DE INFORMAÇÃO E COMUNICAÇÃO',
    course: 'ENGENHARIA INFORMÁTICA E COMPUTADORES',
    badge: '🇦🇴 ISPH Huambo (Registo & Regras)',
    config: {
      coverTheme: 'classic_white',
      coverTextColor: '#0F172A',
      borderStyle: 'top_bottom_rules',
      logoPosition: 'top_center',
      registrationNumber: 'No. Registo: _________',
      workTypeLabel: 'Trabalho de Conclusão do Curso de Engenharia Informática e Computadores',
      authorName: 'Justino Chicomo Tchivangulula Mário',
      tutorRole: 'Orientado pelo prof.',
      tutorName: 'Mestre Em Ciências Raimundo Dias Chimba',
      coTutorName: 'Engº Eduardo João Fernando Kilundica',
      titleStyle: 'uppercase_bold',
      city: 'HUAMBO',
      year: '2016',
      fieldArea: 'exactas',
      fontFamily: 'Arial',
    },
  },
  {
    id: 'uma_ambiente_angola',
    country: 'AO',
    universityName: 'UNIVERSIDADE METODISTA DE ANGOLA',
    faculty: 'FACULDADE DE CIÊNCIA DA VIDA E DO AMBIENTE',
    department: 'CURSO DE ENGENHARIA DO AMBIENTE',
    course: 'ENGENHARIA DO AMBIENTE',
    badge: '🇦🇴 UMA Grupo (Matrículas)',
    config: {
      coverTheme: 'classic_white',
      coverTextColor: '#0F172A',
      borderStyle: 'none',
      logoPosition: 'top_center',
      workTypeLabel: 'Trabalho de Ecologia',
      groupMembers: '- Joelson Fernandes Nº 31386\n- Ulisses Vanda Nº 31233',
      tutorRole: 'Docente',
      tutorName: 'Prof. Regente da Cadeira',
      signatureLine: true,
      tutorPosition: 'bottom_right',
      titleStyle: 'title_case',
      city: 'LUANDA - ANGOLA',
      year: '2026',
      fieldArea: 'exactas',
      fontFamily: 'Times New Roman',
    },
  },
  {
    id: 'uma_gestao_angola',
    country: 'AO',
    universityName: 'UNIVERSIDADE METODISTA DE ANGOLA',
    faculty: 'FACULDADE DE CIÊNCIAS ECONÓMICA E EMPRESARIAIS',
    department: 'LICENCIATURA EM GESTÃO E ADMINISTRAÇÃO DE EMPRESAS',
    course: 'GESTÃO E ADMINISTRAÇÃO DE EMPRESAS',
    badge: '🇦🇴 UMA Moldura (N° Estudante)',
    config: {
      coverTheme: 'classic_white',
      coverTextColor: '#0F172A',
      borderStyle: 'full_frame',
      logoPosition: 'top_center',
      studentIdNumber: '24313 - NILDO DA PIEDADE CAMASSA',
      authorName: 'NILDO DA PIEDADE CAMASSA',
      titleStyle: 'uppercase_bold',
      subtitleStyle: 'italic_below',
      city: 'LUANDA',
      year: '2021',
      fieldArea: 'sociais',
      fontFamily: 'Times New Roman',
    },
  },
  {
    id: 'unikin_rdc',
    country: 'CD',
    universityName: 'UNIVERSITÉ DE KINSHASA (UNIKIN)',
    faculty: 'FACULTÉ DES SCIENCES ET TECHNOLOGIES',
    department: 'DÉPARTEMENT DE MATHÉMATIQUES ET INFORMATIQUE',
    course: 'LICENCE EN GENIE INFORMATIQUE',
    badge: '🇨🇩 UNIKIN Kinshasa',
    config: {
      coverTheme: 'royal_silver',
      coverTextColor: '#FFFFFF',
      logoPosition: 'top_center',
      authorPosition: 'center_above_title',
      tutorPosition: 'bottom_right',
      tutorRole: 'Directeur : Prof. Dr.',
      titleStyle: 'uppercase_bold',
      city: 'KINSHASA - RDC',
      year: '2026',
      fieldArea: 'exactas',
      fontFamily: 'Times New Roman',
      lineSpacing: '1.5',
    },
  },
  {
    id: 'uem_mozambique',
    country: 'MZ',
    universityName: 'UNIVERSIDADE EDUARDO MONDLANE (UEM)',
    faculty: 'FACULDADE DE ENGENHARIA E CIÊNCIAS',
    department: 'DEPARTAMENTO DE ENGENHARIA ELECTRÓNICA',
    course: 'LICENCIATURA EM ENGENHARIA INFORMÁTICA',
    badge: '🇲🇿 UEM Maputo',
    config: {
      coverTheme: 'emerald_gold',
      coverTextColor: '#FFD700',
      logoPosition: 'top_center',
      authorPosition: 'top_below_logo',
      tutorPosition: 'right_box_middle',
      tutorRole: 'Supervisor: Prof. Doutor',
      titleStyle: 'uppercase_bold',
      city: 'MAPUTO - MOÇAMBIQUE',
      year: '2026',
      fieldArea: 'exactas',
      fontFamily: 'Times New Roman',
    },
  },
  {
    id: 'usp_abnt_br',
    country: 'BR',
    universityName: 'UNIVERSIDADE DE SÃO PAULO (USP)',
    faculty: 'ESCOLA POLITÉCNICA / FACULDADE DE EDUCAÇÃO',
    department: 'DEPARTAMENTO DE ENGENHARIA DE COMPUTAÇÃO',
    course: 'MESTRADO / TCC EM ENGENHARIA DE SOFTWARE',
    badge: '🇧🇷 USP / ABNT BR',
    config: {
      coverTheme: 'classic_white',
      coverTextColor: '#1E293B',
      borderStyle: 'none',
      logoPosition: 'top_center',
      authorPosition: 'top_below_logo',
      tutorPosition: 'right_box_middle',
      tutorRole: 'Orientador: Prof. Dr.',
      titleStyle: 'uppercase_bold',
      city: 'SÃO PAULO',
      year: '2026',
      fieldArea: 'exactas',
      fontFamily: 'Arial',
    },
  },
];

export const InstitutionalConfigModal: React.FC<InstitutionalConfigModalProps> = ({
  isOpen,
  onClose,
  documentTitle,
  country,
  norm,
  initialConfig,
  onSaveConfig,
}) => {
  const defaultConf: InstitutionalConfig = {
    institutionName: initialConfig?.institutionName || 'UNIVERSIDADE AGOSTINHO NETO',
    facultyName: initialConfig?.facultyName || 'FACULDADE DE ENGENHARIA E CIÊNCIAS',
    departmentName: initialConfig?.departmentName || 'DEPARTAMENTO DE ENGENHARIA DE COMPUTAÇÃO',
    courseName: initialConfig?.courseName || 'LICENCIATURA EM ENGENHARIA INFORMÁTICA',
    fieldArea: initialConfig?.fieldArea || 'exactas',
    coverTheme: initialConfig?.coverTheme || 'classic_white',
    coverTextColor: initialConfig?.coverTextColor || '#0F172A',
    borderStyle: initialConfig?.borderStyle || 'none',
    logoPosition: initialConfig?.logoPosition || 'top_center',
    logoUrl: initialConfig?.logoUrl || '',
    authorPosition: initialConfig?.authorPosition || 'top_below_logo',
    authorName: initialConfig?.authorName || 'KANGA MUKENDI JEAN',
    tutorPosition: initialConfig?.tutorPosition || 'right_box_middle',
    tutorName: initialConfig?.tutorName || 'PROF. DR. MANUEL KIALA',
    tutorRole: initialConfig?.tutorRole || 'Orientador',
    coTutorName: initialConfig?.coTutorName || '',
    titleStyle: initialConfig?.titleStyle || 'uppercase_bold',
    subtitleStyle: initialConfig?.subtitleStyle || 'italic_below',
    city: initialConfig?.city || 'LUANDA - ANGOLA',
    countryName: initialConfig?.countryName || 'ANGOLA',
    year: initialConfig?.year || '2026',
    fontFamily: initialConfig?.fontFamily || 'Times New Roman',
    lineSpacing: initialConfig?.lineSpacing || '1.5',
    paragraphIndent: initialConfig?.paragraphIndent || '1.25cm',
    pageNumberPosition: initialConfig?.pageNumberPosition || 'top_right',
    registrationNumber: initialConfig?.registrationNumber || '',
    studentIdNumber: initialConfig?.studentIdNumber || '',
    workTypeLabel: initialConfig?.workTypeLabel || '',
    groupMembers: initialConfig?.groupMembers || '',
    periodAndShift: initialConfig?.periodAndShift || '',
    signatureLine: initialConfig?.signatureLine || false,
    ministryHeader: initialConfig?.ministryHeader || '',
    titleBoxStyle: initialConfig?.titleBoxStyle || 'none',
    academicYearRibbon: initialConfig?.academicYearRibbon || false,
  };

  const [config, setConfig] = useState<InstitutionalConfig>(defaultConf);
  const [activeTab, setActiveTab] = useState<'presets' | 'cover' | 'author_tutor' | 'layout'>('presets');

  if (!isOpen) return null;

  const handleApplyPreset = (preset: typeof UNIVERSITY_PRESETS[0]) => {
    setConfig({
      ...config,
      institutionName: preset.universityName,
      facultyName: preset.faculty,
      departmentName: preset.department,
      courseName: preset.course,
      ...preset.config,
    });
  };

  const generateCoverHtml = (cfg: InstitutionalConfig): string => {
    let bgStyle = 'bg-white text-slate-900 border border-slate-200';
    let textColor = cfg.coverTextColor || '#0F172A';

    if (cfg.coverTheme === 'navy_gold') {
      bgStyle = 'bg-slate-950 text-amber-300 border-2 border-amber-500/50 shadow-2xl';
    } else if (cfg.coverTheme === 'maroon_gold') {
      bgStyle = 'bg-red-950 text-amber-200 border-2 border-amber-500/50 shadow-2xl';
    } else if (cfg.coverTheme === 'emerald_gold') {
      bgStyle = 'bg-emerald-950 text-yellow-300 border-2 border-yellow-500/50 shadow-2xl';
    } else if (cfg.coverTheme === 'black_gold') {
      bgStyle = 'bg-black text-amber-400 border-2 border-amber-400 shadow-2xl';
    } else if (cfg.coverTheme === 'royal_silver') {
      bgStyle = 'bg-blue-950 text-slate-100 border-2 border-slate-300 shadow-2xl';
    }

    let frameClass = 'p-8 sm:p-12 rounded-2xl relative overflow-hidden';
    if (cfg.borderStyle === 'full_frame') {
      frameClass = 'p-8 sm:p-12 rounded-none border-2 border-slate-900 dark:border-slate-300 m-2';
    } else if (cfg.borderStyle === 'double_frame') {
      frameClass = 'p-8 sm:p-12 rounded-none border-4 border-double border-slate-900 dark:border-slate-300 m-2';
    } else if (cfg.borderStyle === 'vertical_left_line') {
      frameClass = 'py-8 pr-6 pl-10 sm:pl-14 rounded-none border-l-4 border-l-blue-900 dark:border-l-blue-400';
    } else if (cfg.borderStyle === 'top_bottom_rules') {
      frameClass = 'py-8 px-6 sm:px-10 rounded-none border-t-4 border-b-4 border-slate-900 dark:border-slate-300';
    } else if (cfg.borderStyle === 'ornamental_border') {
      frameClass = 'p-8 sm:p-12 rounded-none border-8 border-double border-slate-900 dark:border-slate-300 ring-4 ring-slate-800 dark:ring-slate-400 m-2 shadow-2xl';
    } else if (cfg.borderStyle === 'tribal_border') {
      frameClass = 'p-8 sm:p-12 rounded-none border-x-[10px] border-y-4 border-slate-900 dark:border-slate-300 m-2';
    }

    const titleDisplay = cfg.titleStyle === 'uppercase_bold' 
      ? documentTitle.toUpperCase() 
      : documentTitle;

    let titleBoxWrapper = '<div class="my-6 py-6 px-4 border-y border-amber-400/30 bg-black/5 dark:bg-white/5 rounded-xl">';
    let titleBoxEnd = '</div>';

    if (cfg.titleBoxStyle === 'rounded_box') {
      titleBoxWrapper = '<div class="my-6 py-6 px-6 border-2 border-slate-900 dark:border-slate-200 rounded-3xl bg-white/90 dark:bg-slate-900/90 shadow-lg">';
    } else if (cfg.titleBoxStyle === 'scroll_banner') {
      titleBoxWrapper = '<div class="my-6 py-6 px-8 border-2 border-slate-800 dark:border-slate-300 bg-amber-50/90 dark:bg-slate-900/90 rounded-xl relative shadow-xl"><div class="absolute -left-3 top-0 bottom-0 w-3 bg-slate-800 dark:bg-slate-300 rounded-l-md"></div><div class="absolute -right-3 top-0 bottom-0 w-3 bg-slate-800 dark:bg-slate-300 rounded-r-md"></div>';
    } else if (cfg.titleBoxStyle === 'shaded_card') {
      titleBoxWrapper = '<div class="my-6 py-6 px-6 border border-slate-400/60 dark:border-slate-600 bg-amber-100/40 dark:bg-slate-800/80 rounded-2xl shadow-inner">';
    }

    return `<div class="${frameClass} ${bgStyle} font-${cfg.fontFamily === 'Arial' ? 'sans' : 'serif'} flex flex-col justify-between min-h-[660px] text-center my-4 shadow-xl">
  
  {/* Header Institution */}
  <div class="space-y-1.5 relative">
    ${cfg.registrationNumber ? `
      <div class="text-right text-[10px] font-mono font-bold tracking-widest text-slate-600 dark:text-slate-400 mb-2">
        ${cfg.registrationNumber}
      </div>
    ` : ''}

    ${cfg.ministryHeader ? `
      <p class="font-black text-[10px] sm:text-xs tracking-widest text-red-700 dark:text-red-400 uppercase leading-snug mb-2 whitespace-pre-line">
        ${cfg.ministryHeader}
      </p>
    ` : ''}

    ${cfg.logoPosition !== 'none' ? `
      <div class="flex justify-${cfg.logoPosition === 'top_left' ? 'start' : cfg.logoPosition === 'top_right' ? 'end' : 'center'} mb-3">
        <div class="w-14 h-14 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-amber-300 font-bold text-xl shadow-inner">
          🏛️
        </div>
      </div>
    ` : ''}

    <p class="font-black text-sm sm:text-base tracking-widest uppercase leading-snug" style="color: ${textColor}">
      ${cfg.institutionName}
    </p>
    <p class="text-xs font-bold tracking-wider uppercase opacity-90">
      ${cfg.facultyName}
    </p>
    ${cfg.departmentName ? `<p class="text-[11px] font-semibold tracking-tight opacity-80 uppercase">${cfg.departmentName}</p>` : ''}
    ${cfg.courseName ? `<p class="text-[11px] italic font-semibold opacity-85 mt-0.5">${cfg.courseName}</p>` : ''}
  </div>

  {/* Student ID / Group / Metadata */}
  ${cfg.studentIdNumber ? `
    <div class="my-4">
      <p class="font-extrabold text-sm sm:text-base tracking-widest uppercase" style="color: ${textColor}">${cfg.studentIdNumber}</p>
    </div>
  ` : ''}

  ${cfg.workTypeLabel ? `
    <div class="my-4">
      <p class="font-serif italic text-xs font-bold text-slate-700 dark:text-slate-300">${cfg.workTypeLabel}</p>
    </div>
  ` : ''}

  {/* Author if Top */}
  ${cfg.authorPosition === 'top_below_logo' && !cfg.studentIdNumber ? `
    <div class="my-4">
      <p class="text-[10px] uppercase tracking-widest opacity-75 font-mono">Por / Autor:</p>
      <p class="font-bold text-sm tracking-wider uppercase mt-0.5" style="color: ${textColor}">${cfg.authorName}</p>
    </div>
  ` : ''}

  {/* Main Work Title */}
  ${titleBoxWrapper}
    <h1 class="font-black text-lg sm:text-xl md:text-2xl tracking-wide uppercase leading-snug" style="color: ${textColor}">
      ${titleDisplay}
    </h1>
  ${titleBoxEnd}

  {/* Group Members or Period Shift metadata */}
  ${cfg.groupMembers ? `
    <div class="my-4 text-left max-w-md mx-auto p-3 bg-black/5 dark:bg-white/5 rounded-xl text-xs space-y-1">
      <p class="font-bold uppercase text-[10px] opacity-75">Elementos do grupo:</p>
      <div class="font-semibold text-xs leading-relaxed whitespace-pre-line">${cfg.groupMembers}</div>
    </div>
  ` : ''}

  ${cfg.periodAndShift ? `
    <div class="my-4 text-left max-w-md mx-auto p-3 bg-black/5 dark:bg-white/5 rounded-xl text-xs space-y-1">
      <p class="font-bold text-xs uppercase" style="color: ${textColor}">Estudante: ${cfg.authorName}</p>
      <p class="text-[11px] opacity-85 leading-snug">${cfg.periodAndShift}</p>
    </div>
  ` : ''}

  {/* Tutor / Orientador Box */}
  <div class="my-4 flex flex-col items-${cfg.tutorPosition.includes('right') ? 'end text-right' : cfg.tutorPosition.includes('left') ? 'start text-left' : 'center text-center'}">
    <div class="max-w-md p-3 rounded-xl bg-black/10 dark:bg-white/10 border border-amber-400/30 text-xs space-y-1">
      <p class="font-mono text-[10px] uppercase font-bold opacity-75">${cfg.tutorRole || 'Orientador'}:</p>
      <p class="font-bold text-xs uppercase" style="color: ${textColor}">${cfg.tutorName}</p>
      ${cfg.coTutorName ? `<p class="text-[10px] opacity-80">Co-Orientador: ${cfg.coTutorName}</p>` : ''}
      ${cfg.signatureLine ? `
        <div class="pt-4 mt-2 border-t border-slate-400/40 text-[10px] font-mono text-center">
          ______________________________________<br/>
          Assinatura do Docente
        </div>
      ` : ''}
    </div>
  </div>

  {/* Footer Location & Year / Academic Year Ribbon */}
  ${cfg.academicYearRibbon ? `
    <div class="mt-4 pt-3 flex flex-col items-center space-y-2">
      <div class="w-full py-2 px-6 bg-slate-900 dark:bg-slate-200 text-white dark:text-slate-950 font-black text-xs uppercase tracking-widest rounded shadow border-x-8 border-amber-500 flex justify-between items-center">
        <span>◄◄</span>
        <span>ANNÉE ACADÉMIQUE : ${cfg.year}</span>
        <span>►►</span>
      </div>
      <p class="text-[11px] font-bold tracking-widest uppercase opacity-80">${cfg.city}</p>
    </div>
  ` : `
    <div class="pt-4 border-t border-amber-400/20 font-bold text-xs tracking-widest uppercase flex justify-between items-center opacity-90">
      <span>${cfg.city}</span>
      <span>${cfg.year}</span>
    </div>
  `}

</div>`;
  };

  const handleSave = () => {
    const coverHtml = generateCoverHtml(config);
    onSaveConfig(config, coverHtml);
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-5xl w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-auto animate-in zoom-in-95 duration-200 cursor-default"
      >
        
        {/* Top Header */}
        <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-slate-950 text-white p-6 relative border-b border-slate-800 flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 text-amber-300 text-xs font-bold uppercase tracking-wider mb-1">
              <Building2 className="w-4 h-4 text-amber-400" />
              <span>Ajustes Finos e Normas da Instituição</span>
            </div>
            <h2 className="text-xl font-black text-white flex items-center space-x-2">
              <span>Configurador de Capa e Regras Universitárias</span>
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              Adaptação exata para universidades de Angola, RDC, Moçambique, Brasil e Área de Ciências Exatas/Humanas.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-850 px-6 gap-2 pt-2">
          <button
            onClick={() => setActiveTab('presets')}
            className={`py-3 px-4 text-xs font-bold rounded-t-xl transition-all border-b-2 flex items-center space-x-2 ${
              activeTab === 'presets'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>1. Modelos Prontos das Universidades</span>
          </button>

          <button
            onClick={() => setActiveTab('cover')}
            className={`py-3 px-4 text-xs font-bold rounded-t-xl transition-all border-b-2 flex items-center space-x-2 ${
              activeTab === 'cover'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Palette className="w-4 h-4 text-purple-500" />
            <span>2. Capa, Cores e Logótipos</span>
          </button>

          <button
            onClick={() => setActiveTab('author_tutor')}
            className={`py-3 px-4 text-xs font-bold rounded-t-xl transition-all border-b-2 flex items-center space-x-2 ${
              activeTab === 'author_tutor'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <UserCheck className="w-4 h-4 text-emerald-500" />
            <span>3. Autor, Orientador e Posições</span>
          </button>

          <button
            onClick={() => setActiveTab('layout')}
            className={`py-3 px-4 text-xs font-bold rounded-t-xl transition-all border-b-2 flex items-center space-x-2 ${
              activeTab === 'layout'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4 text-blue-500" />
            <span>4. Tipografia, Recuos e Páginas</span>
          </button>
        </div>

        {/* Content Body: Left Form + Right Live Cover Preview */}
        <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
          
          {/* Left Form Panel */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Tab 1: University Presets */}
            {activeTab === 'presets' && (
              <div className="space-y-4">
                <div className="p-4 bg-linear-to-r from-blue-600 to-indigo-700 text-white rounded-2xl shadow-md space-y-2">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />
                    <span className="font-bold text-xs uppercase tracking-wider text-amber-200">
                      SISTEMA CIENTÍFICO UNIVERSAL
                    </span>
                  </div>
                  <h4 className="font-bold text-sm">
                    Suporta 100% das Universidades e Institutos Públicos & Privados
                  </h4>
                  <p className="text-xs text-blue-100 leading-relaxed">
                    Escolha um modelo de referência abaixo ou digite o nome exato da sua faculdade/instituto (Público ou Privado). O worconsince aplica as regras técnicas oficiais de formatação instantaneamente.
                  </p>
                </div>

                {/* Custom Institution Fast Input */}
                <div className="p-4 bg-white dark:bg-slate-800 rounded-2xl border-2 border-dashed border-blue-400/60 dark:border-blue-500/40 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="font-bold text-xs text-slate-900 dark:text-white flex items-center space-x-2">
                      <Building2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      <span>Digite sua Universidade ou Instituto (Público / Privado):</span>
                    </label>
                    <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full font-bold">
                      Qualquer Faculdade
                    </span>
                  </div>
                  <input
                    type="text"
                    value={config.institutionName}
                    onChange={(e) => setConfig({ ...config, institutionName: e.target.value.toUpperCase() })}
                    placeholder="Ex: UNIVERSIDADE NACIONAL, INSTITUTO SUPERIOR PRIVADO, FACULDADE X..."
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-bold text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 uppercase"
                  />
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    💡 O worconsince gera a capa oficial, folha de rosto e cabeçalhos formatados para o nome informado.
                  </p>
                </div>

                <div className="text-xs font-bold text-slate-700 dark:text-slate-300 pt-1">
                  Ou escolha uma configuração pré-definida de referência:
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {UNIVERSITY_PRESETS.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => handleApplyPreset(p)}
                      className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-400 bg-slate-50/80 dark:bg-slate-800/60 hover:bg-white dark:hover:bg-slate-800 text-left transition-all space-y-2 group shadow-xs active:scale-95"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                          {p.badge}
                        </span>
                        <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-transform group-hover:translate-x-1" />
                      </div>
                      <div>
                        <p className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">
                          {p.universityName}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                          {p.faculty}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 2: Cover Colors, Frame & Logo */}
            {activeTab === 'cover' && (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Cabeçalho Governamental / Ministério (Opcional - Ex: RDC / França / LatAm):
                  </label>
                  <textarea
                    rows={2}
                    value={config.ministryHeader || ''}
                    onChange={(e) => setConfig({ ...config, ministryHeader: e.target.value })}
                    placeholder="Ex: RÉPUBLIQUE DÉMOCRATIQUE DU CONGO&#10;MINISTÈRE DE L'ENSEIGNEMENT SUPÉRIEUR ET UNIVERSITAIRE"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold uppercase text-[11px]"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-900 dark:text-white mb-1">
                    Universidade / Instituição de Ensino Superior:
                  </label>
                  <input
                    type="text"
                    value={config.institutionName}
                    onChange={(e) => setConfig({ ...config, institutionName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold uppercase"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Faculdade / Escola:
                    </label>
                    <input
                      type="text"
                      value={config.facultyName}
                      onChange={(e) => setConfig({ ...config, facultyName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Departamento / Curso:
                    </label>
                    <input
                      type="text"
                      value={config.departmentName}
                      onChange={(e) => setConfig({ ...config, departmentName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>
                </div>

                {/* Regional Border Style & Title Box Selector */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-900 dark:text-white mb-1">
                      Estilo de Moldura / Bordo Regional:
                    </label>
                    <select
                      value={config.borderStyle || 'none'}
                      onChange={(e) => setConfig({ ...config, borderStyle: e.target.value as any })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold"
                    >
                      <option value="none">Sem Moldura (Padrão Simples)</option>
                      <option value="ornamental_border">📜 Moldura Ornamental Clássica (AUK / Greca)</option>
                      <option value="tribal_border">🏛️ Moldura com Colunas Laterais (UPC Droit)</option>
                      <option value="full_frame">🖼️ Moldura Borda Externa Completa (UAN / UMA)</option>
                      <option value="double_frame">🖼️ Moldura Dupla Paralela (UAN Economia)</option>
                      <option value="vertical_left_line">▎ Linha Vertical à Esquerda (ISCED Huíla)</option>
                      <option value="top_bottom_rules">═ Regras Horizontais no Topo e Base (ISPH)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-900 dark:text-white mb-1">
                      Caixa do Título do Trabalho:
                    </label>
                    <select
                      value={config.titleBoxStyle || 'none'}
                      onChange={(e) => setConfig({ ...config, titleBoxStyle: e.target.value as any })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold"
                    >
                      <option value="none">Linha / Texto Livre Padrão</option>
                      <option value="rounded_box">🔲 Caixa Retangular Arredondada (AUK Kinshasa)</option>
                      <option value="scroll_banner">📜 Pergaminho Enrolado (UPC Droit)</option>
                      <option value="shaded_card">📜 Cartão Sombreado Texturizado (UPC Économie)</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-center space-x-2 pt-1">
                  <input
                    type="checkbox"
                    id="academicYearRibbon"
                    checked={config.academicYearRibbon || false}
                    onChange={(e) => setConfig({ ...config, academicYearRibbon: e.target.checked })}
                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="academicYearRibbon" className="font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                    Exibir Fita / Banner Destacado para Ano Académico (Estilo RDC / África Central)
                  </label>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Nº de Registo (Opcional):
                    </label>
                    <input
                      type="text"
                      value={config.registrationNumber || ''}
                      onChange={(e) => setConfig({ ...config, registrationNumber: e.target.value })}
                      placeholder="Ex: No. Registo: ________"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Tipo / Subtítulo do Trabalho:
                    </label>
                    <input
                      type="text"
                      value={config.workTypeLabel || ''}
                      onChange={(e) => setConfig({ ...config, workTypeLabel: e.target.value })}
                      placeholder="Ex: Trabalho de Conclusão do Curso"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-900 dark:text-white mb-1">
                    Estilo / Cor da Capa (Encadernação Acadêmica):
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1">
                    {[
                      { id: 'classic_white', label: '⚪ Branca Clássica (ABNT)', colorBg: 'bg-white text-slate-900 border-slate-300' },
                      { id: 'navy_gold', label: '🔵 Azul Marinho Dourado', colorBg: 'bg-slate-900 text-amber-300' },
                      { id: 'maroon_gold', label: '🔴 Vinho / Bordô Dourado', colorBg: 'bg-red-950 text-amber-300' },
                      { id: 'emerald_gold', label: '🟢 Verde Escuro Nobre', colorBg: 'bg-emerald-950 text-yellow-300' },
                      { id: 'black_gold', label: '⚫ Preto Dourado Luxo', colorBg: 'bg-black text-amber-400' },
                      { id: 'royal_silver', label: '🔷 Azul Royal Prateado', colorBg: 'bg-blue-950 text-slate-100' },
                    ].map((thm) => (
                      <button
                        key={thm.id}
                        onClick={() => setConfig({ ...config, coverTheme: thm.id as any })}
                        className={`p-3 rounded-xl border text-left text-[11px] font-bold transition-all ${thm.colorBg} ${
                          config.coverTheme === thm.id ? 'ring-2 ring-blue-500 scale-105 shadow-md' : 'opacity-80 hover:opacity-100'
                        }`}
                      >
                        {thm.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Posição do Logótipo / Emblema:
                  </label>
                  <select
                    value={config.logoPosition}
                    onChange={(e) => setConfig({ ...config, logoPosition: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  >
                    <option value="top_center">Topo ao Centro (Padrão Universitário)</option>
                    <option value="top_left">Topo à Esquerda (Exatas / ISUTIC / Engenharia)</option>
                    <option value="top_right">Topo à Direita</option>
                    <option value="none">Sem Logótipo na Capa</option>
                  </select>
                </div>
              </div>
            )}

            {/* Tab 3: Author & Tutor Positions */}
            {activeTab === 'author_tutor' && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-900 dark:text-white mb-1">
                      Nome do Autor / Estudante:
                    </label>
                    <input
                      type="text"
                      value={config.authorName}
                      onChange={(e) => setConfig({ ...config, authorName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold uppercase"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-900 dark:text-white mb-1">
                      ID / Matrícula do Aluno (Ex: UMA):
                    </label>
                    <input
                      type="text"
                      value={config.studentIdNumber || ''}
                      onChange={(e) => setConfig({ ...config, studentIdNumber: e.target.value })}
                      placeholder="Ex: 24313 - NILDO DA PIEDADE"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold uppercase"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Elementos do Grupo (Para Trabalhos em Grupo):
                  </label>
                  <textarea
                    rows={2}
                    value={config.groupMembers || ''}
                    onChange={(e) => setConfig({ ...config, groupMembers: e.target.value })}
                    placeholder="- Joelson Fernandes Nº 31386&#10;- Ulisses Vanda Nº 31233"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Período / Turma / Ano Lectivo (Ex: UJES Direito):
                  </label>
                  <input
                    type="text"
                    value={config.periodAndShift || ''}
                    onChange={(e) => setConfig({ ...config, periodAndShift: e.target.value })}
                    placeholder="Ex: Período: Pós-Laboral | Curso: Direito | Turma: 2024-2025"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Posição do Nome do Autor na Capa:
                  </label>
                  <select
                    value={config.authorPosition}
                    onChange={(e) => setConfig({ ...config, authorPosition: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  >
                    <option value="top_below_logo">Abaixo do Logótipo (Topo)</option>
                    <option value="center_above_title">Ao Centro (Acima do Título do Trabalho)</option>
                    <option value="below_title">Abaixo do Título</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Cargo / Título do Tutor:
                    </label>
                    <input
                      type="text"
                      value={config.tutorRole}
                      onChange={(e) => setConfig({ ...config, tutorRole: e.target.value })}
                      placeholder="Orientador / Docente"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Nome do Tutor / Docente:
                    </label>
                    <input
                      type="text"
                      value={config.tutorName}
                      onChange={(e) => setConfig({ ...config, tutorName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold uppercase"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2 pt-1">
                  <input
                    type="checkbox"
                    id="signatureLine"
                    checked={config.signatureLine || false}
                    onChange={(e) => setConfig({ ...config, signatureLine: e.target.checked })}
                    className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="signatureLine" className="font-bold text-slate-700 dark:text-slate-300 cursor-pointer">
                    Exibir Linha de Assinatura do Docente na Capa
                  </label>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Posição do Bloco do Orientador:
                  </label>
                  <select
                    value={config.tutorPosition}
                    onChange={(e) => setConfig({ ...config, tutorPosition: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  >
                    <option value="right_box_middle">Caixa Alinhada à Direita (Meio da Capa)</option>
                    <option value="bottom_left">Rodapé à Esquerda</option>
                    <option value="bottom_right">Rodapé à Direita (UNIKIN / CAMES)</option>
                    <option value="below_author">Abaixo do Autor</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Cidade / Província:
                    </label>
                    <input
                      type="text"
                      value={config.city}
                      onChange={(e) => setConfig({ ...config, city: e.target.value })}
                      placeholder="LUANDA - ANGOLA"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 uppercase font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Ano de Entrega:
                    </label>
                    <input
                      type="text"
                      value={config.year}
                      onChange={(e) => setConfig({ ...config, year: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Tab 4: Typography & Rules */}
            {activeTab === 'layout' && (
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-900 dark:text-white mb-1">
                    Área do Conhecimento:
                  </label>
                  <select
                    value={config.fieldArea}
                    onChange={(e) => setConfig({ ...config, fieldArea: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 font-bold"
                  >
                    <option value="exactas">📐 Ciências Exatas e Engenharia (Arial, Fórmulas KaTeX, Tabelas Exatas)</option>
                    <option value="sociais">⚖️ Ciências Sociais e Direito (Times New Roman, Citações Recuadas)</option>
                    <option value="humanas">📖 Ciências Humanas e Letras (Merriweather / Serif)</option>
                    <option value="saude">🩺 Ciências da Saúde e Medicina (Norma Vancouver / APA)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Fonte Exigida:
                    </label>
                    <select
                      value={config.fontFamily}
                      onChange={(e) => setConfig({ ...config, fontFamily: e.target.value as any })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    >
                      <option value="Times New Roman">Times New Roman (Clássica)</option>
                      <option value="Arial">Arial (Moderna / Exatas)</option>
                      <option value="Merriweather">Merriweather (Elegante)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Espaçamento entre Linhas:
                    </label>
                    <select
                      value={config.lineSpacing}
                      onChange={(e) => setConfig({ ...config, lineSpacing: e.target.value as any })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    >
                      <option value="1.5">1.5 Linhas (Padrão ABNT/CAMES/UAN)</option>
                      <option value="2.0">Duplo 2.0 (Norma APA 7th)</option>
                      <option value="1.15">Compacto 1.15</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Recuo da 1ª Linha do Parágrafo:
                    </label>
                    <select
                      value={config.paragraphIndent}
                      onChange={(e) => setConfig({ ...config, paragraphIndent: e.target.value as any })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    >
                      <option value="1.25cm">1.25 cm (Padrão Universal)</option>
                      <option value="1.5cm">1.5 cm</option>
                      <option value="2.0cm">2.0 cm</option>
                      <option value="0cm">Sem Recuo (Bloco)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Posição do Número de Página:
                    </label>
                    <select
                      value={config.pageNumberPosition}
                      onChange={(e) => setConfig({ ...config, pageNumberPosition: e.target.value as any })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    >
                      <option value="top_right">Topo à Direita (Apenas nos elementos textuais)</option>
                      <option value="bottom_center">Rodapé ao Centro</option>
                      <option value="bottom_right">Rodapé à Direita</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Right Live Preview Panel */}
          <div className="lg:col-span-5 bg-slate-100 dark:bg-slate-950 p-4 rounded-3xl border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1">
                  <Aperture className="w-4 h-4 text-blue-500" />
                  <span>Pré-visualização em Tempo Real da Capa:</span>
                </span>
                <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-100 dark:bg-emerald-950 px-2 py-0.5 rounded">
                  Fiel à Norma
                </span>
              </div>

              <div
                dangerouslySetInnerHTML={{ __html: generateCoverHtml(config) }}
                className="transform scale-95 origin-top transition-all"
              />
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
              <button
                onClick={handleSave}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-extrabold text-xs shadow-lg flex items-center justify-center space-x-2 transition-all active:scale-95"
              >
                <Check className="w-4 h-4" />
                <span>Aplicar Norma Institucional ao Trabalho</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
