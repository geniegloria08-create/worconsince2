import { RegionalConfig, AcademicTemplate, ChapterItem, UserReview } from '../types';

export const REGIONAL_CONFIGS: Record<string, RegionalConfig> = {
  BR: {
    code: 'BR',
    name: 'Brasil',
    flag: '🇧🇷',
    currency: 'BRL',
    currencySymbol: 'R$',
    pricePerMonth: '29,90',
    defaultNorm: 'Diretrizes do Brasil (Todas as Universidades Públicas & Privadas)',
    officialLanguage: 'Português',
    norms: ['ABNT NBR 14724 (Todas as Universidades BR)', 'ABNT NBR 6023 (Referências)', 'ABNT NBR 10520 (Citações)', 'Norma Vancouver (Saúde)', 'APA 7th'],
    paymentMethods: [
      { id: 'pix', name: 'PIX Instantâneo', type: 'pix', icon: '⚡', providerName: 'Open Finance Banco Central' },
      { id: 'card', name: 'Cartão de Crédito / Débito', type: 'pix', icon: '💳', providerName: 'Gateway Nacional' },
    ],
  },
  AO: {
    code: 'AO',
    name: 'Angola',
    flag: '🇦🇴',
    currency: 'AOA',
    currencySymbol: 'Kz',
    pricePerMonth: '5.500',
    defaultNorm: 'Regulamento de Angola (Todas as Universidades Públicas & Privadas)',
    officialLanguage: 'Português',
    norms: ['Diretrizes Universais de Angola (UAN, UCAN, ISPTEC, ISUTIC, etc.)', 'Regulamento de Faculdades Privadas', 'Norma Vancouver', 'APA 7th'],
    paymentMethods: [
      { id: 'multicaixa_ao', name: 'Multicaixa Express', type: 'mobile_money', icon: '🇦🇴', providerName: 'EMIS Multicaixa' },
      { id: 'transfer_ao', name: 'Transferência Imediata Bai / BFA', type: 'bank_transfer', icon: '🏦', providerName: 'Banco BAI' },
    ],
  },
  CD: {
    code: 'CD',
    name: 'RDC (Congo-Kinshasa)',
    flag: '🇨🇩',
    currency: 'CDF',
    currencySymbol: 'FC',
    pricePerMonth: '15.000',
    defaultNorm: 'Normes de RDC (Toutes Universités Publiques & Privées)',
    officialLanguage: 'Français',
    norms: ['Normes Universelles de RDC (UNIKIN, UNILU, UMN, ULK, Instituts)', 'Norme CAMES Afrique', 'Norme Vancouver (Santé)', 'APA 7th'],
    paymentMethods: [
      { id: 'mtn_cd', name: 'MTN Mobile Money', type: 'mobile_money', icon: '📲', providerName: 'Flutterwave USSD Push' },
      { id: 'airtel_cd', name: 'Airtel Money', type: 'mobile_money', icon: '📲', providerName: 'Flutterwave USSD Push' },
      { id: 'orange_cd', name: 'Orange Money', type: 'mobile_money', icon: '📲', providerName: 'Flutterwave Push' },
    ],
  },
  CG: {
    code: 'CG',
    name: 'Congo-Brazzaville',
    flag: '🇨🇬',
    currency: 'XAF',
    currencySymbol: 'FCFA',
    pricePerMonth: '3.500',
    defaultNorm: 'Normes du Congo (Toutes Universités Publics & Privés)',
    officialLanguage: 'Français',
    norms: ['Normes Universelles du Congo (UMNG & Établissements Privés)', 'CAMES Afrique Centrale', 'Norme ISO 690', 'Norme Vancouver'],
    paymentMethods: [
      { id: 'mtn_cg', name: 'MTN MoMo Congo', type: 'mobile_money', icon: '📲', providerName: 'Flutterwave MoMo' },
      { id: 'airtel_cg', name: 'Airtel Money Congo', type: 'mobile_money', icon: '📲', providerName: 'Flutterwave MoMo' },
    ],
  },
  GA: {
    code: 'GA',
    name: 'Gabão',
    flag: '🇬🇦',
    currency: 'XAF',
    currencySymbol: 'FCFA',
    pricePerMonth: '3.500',
    defaultNorm: 'Normes du Gabon (Toutes Universités Publics & Privés)',
    officialLanguage: 'Français',
    norms: ['Normes Universelles du Gabon (UOB & Instituts Supérieurs)', 'CAMES Francophone', 'Norme Vancouver', 'APA 7th'],
    paymentMethods: [
      { id: 'airtel_ga', name: 'Airtel Money Gabon', type: 'mobile_money', icon: '📲', providerName: 'Flutterwave Gabon' },
      { id: 'moov_ga', name: 'Moov Africa Gabon', type: 'mobile_money', icon: '📲', providerName: 'Flutterwave Push' },
    ],
  },
  MZ: {
    code: 'MZ',
    name: 'Moçambique',
    flag: '🇲🇿',
    currency: 'MZN',
    currencySymbol: 'MT',
    pricePerMonth: '450',
    defaultNorm: 'Diretrizes de Moçambique (Todas as Universidades e Institutos)',
    officialLanguage: 'Português',
    norms: ['Normas Universais de Moçambique (UEM, UP, ISCTEM, APU, etc.)', 'Norma Vancouver', 'APA 7th'],
    paymentMethods: [
      { id: 'mpesa_mz', name: 'M-Pesa Moçambique', type: 'mobile_money', icon: '🇲🇿', providerName: 'Vodacom M-Pesa' },
      { id: 'emola_mz', name: 'e-Mola Movitel', type: 'mobile_money', icon: '📲', providerName: 'e-Mola Direct' },
    ],
  },
  GQ: {
    code: 'GQ',
    name: 'Guiné Equatorial',
    flag: '🇬🇶',
    currency: 'XAF',
    currencySymbol: 'FCFA',
    pricePerMonth: '3.500',
    defaultNorm: 'Normas de Guinea Ecuatorial (Todas las Universidades)',
    officialLanguage: 'Español',
    norms: ['Normas Universales de Guinea Ecuatorial (UNGE y Centros Privados)', 'Norma Vancouver (Salud)', 'CAMES / APA 7th'],
    paymentMethods: [
      { id: 'mobile_gq', name: 'Mobile Pay Equatorial', type: 'mobile_money', icon: '📲', providerName: 'BGE Direct' },
    ],
  },
  CM: {
    code: 'CM',
    name: 'Camarões',
    flag: '🇨🇲',
    currency: 'XAF',
    currencySymbol: 'FCFA',
    pricePerMonth: '3.500',
    defaultNorm: 'Normes du Cameroun (Toutes Universités Publics & Privées)',
    officialLanguage: 'Français',
    norms: ['Normes Universelles du Cameroun (Yaoundé, Douala, Instituts Privés)', 'CAMES Cameroun', 'Norme Vancouver'],
    paymentMethods: [
      { id: 'momo_cm', name: 'MTN Mobile Money CM', type: 'mobile_money', icon: '📲', providerName: 'MTN Cameroun' },
      { id: 'om_cm', name: 'Orange Money CM', type: 'mobile_money', icon: '📲', providerName: 'Orange Cameroun' },
    ],
  },
};

export const INITIAL_REVIEWS: UserReview[] = [
  {
    id: 'rev-1',
    authorName: 'Jean-Paul Mabiala',
    role: 'Estudante de Mestrado',
    institution: 'UNIKIN (Kinshasa)',
    countryCode: 'CD',
    rating: 5,
    comment: 'Une révolution pour notre université! La mise en page aux normes UNIKIN et le bouton panique m\'ont sauvé pour mon dépôt de mémoire.',
    date: '2026-07-20',
    verifiedStudent: true,
  },
  {
    id: 'rev-2',
    authorName: 'Beatriz Vasconcelos',
    role: 'Doutoranda em Educação',
    institution: 'Universidade de São Paulo (USP)',
    countryCode: 'BR',
    rating: 5,
    comment: 'Excelente! A integração com as normas ABNT e o escaneamento OCR de fichas catalográficas economizou semanas de trabalho nas referências.',
    date: '2026-07-22',
    verifiedStudent: true,
  },
  {
    id: 'rev-3',
    authorName: 'Celso Fernando Nhavoto',
    role: 'Licenciando em Engenharia',
    institution: 'UEM (Maputo)',
    countryCode: 'MZ',
    rating: 5,
    comment: 'Funciona perfeitamente mesmo com a internet lenta do M-Pesa. O simulador de defesa de tese preparou-me muito bem para a banca.',
    date: '2026-07-18',
    verifiedStudent: true,
  },
  {
    id: 'rev-4',
    authorName: 'Grace Nsenga',
    role: 'Étudiante en Droit',
    institution: 'Université Marien Ngouabi',
    countryCode: 'CG',
    rating: 5,
    comment: 'L\'adaptation automatique à la norme UMNG et au CAMES est exceptionnelle. L\'IA advisor donne des conseils très pertinents.',
    date: '2026-07-15',
    verifiedStudent: true,
  },
];

export const SAMPLE_TEMPLATES: AcademicTemplate[] = [
  {
    id: 'tpl-tcc-monografia',
    title: 'Monografia / TCC de Graduação (Universal)',
    category: 'monografia',
    institution: 'Todas as Instituições Públicas & Privadas',
    institutionName: 'Todas as Universidades e Institutos Públicos e Privados',
    description: 'Estrutura universal adaptável a qualquer universidade pública ou privada. Gera automaticamente capas, sumários dinâmicos, metodologia e referências exatas para a sua faculdade.',
    applicableNorms: ['ABNT NBR 14724', 'ABNT NBR 6023', 'APA 7th'],
    supportedCountries: ['BR', 'CD', 'CG', 'GA', 'MZ', 'AO', 'GQ', 'CM'],
    pageEstimate: '30 - 60 páginas',
    badge: 'Universal & Flexível',
    sections: [
      { title: 'Capa & Elementos Pré-textuais', type: 'pre', previewSnippet: 'SUA UNIVERSIDADE / INSTITUTO SUPERIOR DE ENSINO\nFaculdade / Departamento de Ensino' },
      { title: 'Resumo & Abstract', type: 'pre', previewSnippet: 'Este trabalho aborda a transformação digital na educação superior...' },
      { title: '1. Introdução e Contextualização', type: 'text', previewSnippet: 'A problemática central reside na necessidade de metodologias ágeis de escrita científica...' },
      { title: '2. Fundamentação Teórica', type: 'text', previewSnippet: 'Segundo Silva (2023, p. 45), "a autonomia do estudante depende de ferramentas intuitivas".' },
      { title: '3. Metodologia de Pesquisa', type: 'text', previewSnippet: 'Pesquisa descritiva de natureza qualiquantitativa com amostragem intencional...' },
      { title: '4. Resultados e Discussão', type: 'text', previewSnippet: 'Os dados obtidos demonstraram um ganho de 65% na velocidade de formatação...' },
      { title: '5. Conclusões e Recomendações', type: 'text', previewSnippet: 'Em vista dos resultados apresentados, conclui-se que o rigor acadêmico pode ser automatizado...' },
      { title: 'Referências Bibliográficas', type: 'post', previewSnippet: 'ABNT NBR 6023: Ordenação alfabética autor-data com recuo e alinhamento à esquerda.' },
    ],
  },
  {
    id: 'tpl-unikin-memoire',
    title: 'Mémoire de Licence / Master (RDC - Universal)',
    category: 'monografia',
    institution: 'Toutes Universités (RDC & Afrique)',
    institutionName: 'Toutes les Universités et Instituts Supérieurs Publics & Privés de RDC',
    description: 'Modèle officiel universel adapté aux exigences de toutes les universités publiques et privées (UNIKIN, UNILU, UMN, ULK, ISTM, ISS, etc.) avec Épigraphe, Dédicace et Références.',
    applicableNorms: ['Normes RDC (UNIKIN/UNILU/Établissements)', 'Norme CAMES'],
    supportedCountries: ['CD', 'CG', 'GA', 'CM'],
    pageEstimate: '40 - 80 pages',
    badge: 'Universel RDC',
    sections: [
      { title: 'Page de Garde & Épigraphe', type: 'pre', previewSnippet: 'VOTRE UNIVERSITÉ / INSTITUT SUPÉRIEUR\nFaculté ou Département d\'Études' },
      { title: 'Dédicace & Remerciements', type: 'pre', previewSnippet: 'À mes parents pour leur soutien inconditionnel tout au long de mon parcours académique...' },
      { title: 'Introduction Générale', type: 'text', previewSnippet: '1. État de la question, 2. Problématique, 3. Hypothèses, 4. Choix et intérêt du sujet.' },
      { title: 'Chapitre I: Considérations Théoriques', type: 'text', previewSnippet: 'Définition des concepts clés et revue critique de la littérature contemporaine.' },
      { title: 'Chapitre II: Cadre Méthodologique', type: 'text', previewSnippet: 'Présentation du champ d\'étude, techniques de collecte et de traitement des données.' },
      { title: 'Chapitre III: Présentation et Analyse des Résultats', type: 'text', previewSnippet: 'Interprétation critique des données empiriques recueillies auprès de l\'échantillon.' },
      { title: 'Conclusion Générale & Bibliographie', type: 'post', previewSnippet: 'Synthèse des résultats, vérification des hypothèses et perspectives de recherche.' },
    ],
  },
  {
    id: 'tpl-umng-these',
    title: 'Thèse de Doctorat / Mémoire CAMES (Universal)',
    category: 'tese',
    institution: 'Toutes Universités & CAMES',
    institutionName: 'Toutes les Universités Publiques et Privées (Guide CAMES)',
    description: 'Gabarit universel conforme aux directives du CAMES et aux règlements de toutes les universités publiques et privées d\'Afrique Centrale.',
    applicableNorms: ['Normes Congo/CAMES (UMNG & Privées)', 'Guide CAMES Afrique'],
    supportedCountries: ['CG', 'CD', 'GA', 'CM', 'GQ'],
    pageEstimate: '100 - 250 pages',
    badge: 'Standard CAMES',
    sections: [
      { title: 'Page de Titre Officielle', type: 'pre', previewSnippet: 'VOTRE UNIVERSITÉ / ÉCOLE DOCTORALE\nÉtablissement d\'Enseignement Supérieur' },
      { title: 'Résumé en Français et English Abstract', type: 'pre', previewSnippet: 'Mots-clés: Recherche scientifique, Afrique Centrale, RAG Vectoriel, Modèle CAMES.' },
      { title: 'Introduction Générale', type: 'text', previewSnippet: 'Contexte de recherche, justification du thème et articulation des axes de la thèse.' },
      { title: 'Chapitre 1: Fondements Théoriques', type: 'text', previewSnippet: 'Analyse approfondie des théories de référence et cadre conceptuel.' },
      { title: 'Chapitre 2: Approche Expérimentale', type: 'text', previewSnippet: 'Dispositif expérimental, matériel d\'étude et protocole de mesure.' },
      { title: 'Chapitre 3: Discussion des Apports', type: 'text', previewSnippet: 'Confrontation des résultats avec les travaux antérieurs de la sous-région.' },
      { title: 'Conclusion et Recommandations', type: 'post', previewSnippet: 'Portée scientifique des résultats et recommandations aux décideurs.' },
    ],
  },
  {
    id: 'tpl-uem-trabalho-fim-curso',
    title: 'Trabalho de Fim de Curso / Licenciatura (Moçambique)',
    category: 'monografia',
    institution: 'Todas as Universidades de Moçambique',
    institutionName: 'Todas as Universidades e Institutos Supérieurs (Públicos e Privados)',
    description: 'Ajustado às diretrizes pedagógicas de todas as universidades (UEM, UP, UCM, Apolitécnica, ISCTEM, etc.) e institutos superiores públicos e privados.',
    applicableNorms: ['Normas Moçambique (UEM/UP/Institutos)', 'ABNT Adaptada MZ'],
    supportedCountries: ['MZ', 'AO', 'BR'],
    pageEstimate: '35 - 70 páginas',
    badge: 'Universal Moçambique',
    sections: [
      { title: 'Capa & Folha de Rosto', type: 'pre', previewSnippet: 'SUA UNIVERSIDADE / INSTITUTO SUPERIOR\nFaculdade de Engenharia / Economia / Humanidades' },
      { title: 'Declaração de Honra & Resumo', type: 'pre', previewSnippet: 'Declaro por minha honra que este trabalho de fim de curso é de minha autoria...' },
      { title: '1. Introdução e Problematização', type: 'text', previewSnippet: 'Contextualização no meio nacional moçambicano e delimitação do tema de estudo.' },
      { title: '2. Revisão da Literatura', type: 'text', previewSnippet: 'Mapeamento de autores nacionais e internacionais de referência na área.' },
      { title: '3. Metodologia de Estudo', type: 'text', previewSnippet: 'Métodos empíricos, tamanho da amostra e técnicas estatísticas aplicadas.' },
      { title: '4. Apresentação e Análise dos Dados', type: 'text', previewSnippet: 'Tabelas e gráficos informativos no formato padronizado da instituição.' },
      { title: '5. Conclusões e Referências', type: 'post', previewSnippet: 'Citações autor-data em conformidade com as normas institucionais moçambicanas.' },
    ],
  },
  {
    id: 'tpl-uan-monografia',
    title: 'Monografia de Licenciatura & Mestrado (Angola)',
    category: 'monografia',
    institution: 'Todas as Universidades de Angola',
    institutionName: 'Todas as Universidades e Institutos Públicos e Privados de Angola',
    description: 'Modelo universal adaptado a todas as universidades públicas e privadas de Angola (UAN, UCAN, ISPTEC, ISUTIC, Universidade Jean Piaget, Gregório Semedo, etc.).',
    applicableNorms: ['Normas Angola (UAN/UCAN/ISPTEC/Privadas)', 'APA 7th'],
    supportedCountries: ['AO', 'BR', 'MZ'],
    pageEstimate: '40 - 75 páginas',
    badge: 'Universal Angola',
    sections: [
      { title: 'Capa e Elementos Iniciais', type: 'pre', previewSnippet: 'SUA UNIVERSIDADE / INSTITUTO SUPERIOR DE ANGOLA\nFaculdade / Departamento de Ensino' },
      { title: 'Resumo e Palavras-chave', type: 'pre', previewSnippet: 'Resumo analítico com problematização, métodos e resultados principais.' },
      { title: '1. Introdução Geral', type: 'text', previewSnippet: 'Objeto de estudo, justificativa sócio-acadêmica em Angola e hipóteses.' },
      { title: '2. Marco Teórico e Concetual', type: 'text', previewSnippet: 'Discussão doutrinária e enquadramento jurídico/acadêmico.' },
      { title: '3. Trabalho de Campo / Análise', type: 'text', previewSnippet: 'Coleta de dados na província e interpretação crítica.' },
      { title: '4. Conclusões e Recomendações', type: 'post', previewSnippet: 'Propostas de melhoria institucional e bibliografia fundamentada.' },
    ],
  },
  {
    id: 'tpl-artigo-cientifico',
    title: 'Artigo Científico Acadêmico Universal',
    category: 'artigo',
    institution: 'Todas as Instituições & Revistas',
    institutionName: 'Revistas, Congressos e Periódicos Científicos',
    description: 'Formato compacto para publicação em revistas e congressos internacionais com título bilíngue, resumo estruturado e equações KaTeX.',
    applicableNorms: ['ABNT NBR 6022', 'CAMES Afrique', 'APA 7th'],
    supportedCountries: ['BR', 'CD', 'CG', 'GA', 'MZ', 'AO', 'GQ', 'CM'],
    pageEstimate: '10 - 20 páginas',
    badge: 'Formato Rápido',
    sections: [
      { title: 'Cabeçalho e Autoria', type: 'pre', previewSnippet: 'TÍTULO DO ARTIGO EM PORTUGUÊS / FRANCÊS\nNome do Autor, Orientador e Filiação Institucional' },
      { title: 'Resumo / Abstract / Key-words', type: 'pre', previewSnippet: 'Palavras-chave: Mentoria IA, Formatação Acadêmica, Rigor Científico.' },
      { title: '1. Introdução', type: 'text', previewSnippet: 'O presente artigo investiga os impactos do suporte inteligente no desempenho de pesquisadores.' },
      { title: '2. Referencial e Formulação Matemática', type: 'text', previewSnippet: 'A equação de convergência do índice $I_c = \\sum_{i=1}^n \\frac{w_i x_i}{\\sigma}$ demonstra estabilidade.' },
      { title: '3. Procedimentos Experimentais', type: 'text', previewSnippet: 'A coleta de dados foi efetuada através de formulários estruturados em 5 instituições.' },
      { title: '4. Conclusão e Trabalhos Futuros', type: 'text', previewSnippet: 'Evidencia-se a viabilidade do modelo em conexões de baixa largura de banda.' },
      { title: 'Referências Bibliográficas', type: 'post', previewSnippet: 'Citações no formato Autor (Ano) ordenadas conforme norma da revista.' },
    ],
  },
  {
    id: 'tpl-uob-relatorio',
    title: 'Rapport de Stage / Relatório de Estágio (Gabão)',
    category: 'relatorio',
    institution: 'Toutes les Universités du Gabon',
    institutionName: 'Toutes les Universités et Instituts Supérieurs (Publics et Privés)',
    description: 'Gabarit universel pour la présentation des rapports de stage académique et professionnel dans tous les établissements publics et privés du Gabon.',
    applicableNorms: ['Normes Gabon (UOB & Instituts Privés)', 'Norme CAMES'],
    supportedCountries: ['GA', 'CG', 'CM', 'CD'],
    pageEstimate: '25 - 45 pages',
    badge: 'Rapport Universel',
    sections: [
      { title: 'Page de Garde & Attestation de Stage', type: 'pre', previewSnippet: 'VOTRE ÉTABLISSEMENT / INSTITUT SUPÉRIEUR\nFaculté ou Département d\'Études' },
      { title: 'Remerciements & Avant-Propos', type: 'pre', previewSnippet: 'Nos remerciements s\'adressent à la direction de l\'entreprise d\'accueil et aux encadreurs...' },
      { title: '1. Présentation de la Structure d\'Accueil', type: 'text', previewSnippet: 'Historique, missions, organisation administrative et secteur d\'activité.' },
      { title: '2. Deroulement du Stage et Tâches Effectuées', type: 'text', previewSnippet: 'Description détaillée des activités menées et compétences acquises.' },
      { title: '3. Bilan, Difficultés et Suggestions', type: 'text', previewSnippet: 'Analyse critique de l\'expérience professionnelle et propositions d\'amélioration.' },
      { title: 'Conclusion et Annexes', type: 'post', previewSnippet: 'Fiches de poste, organigramme et attestation de fin de stage.' },
    ],
  },
  {
    id: 'tpl-projeto-pesquisa',
    title: 'Projeto de Pesquisa / Anteprojecto de Tese',
    category: 'projeto',
    institution: 'Geral',
    institutionName: 'Qualificação e Editais de Pesquisa',
    description: 'Documento inicial obrigatório para qualificação com Justificativa, Objetivos (Gerais e Específicos), Cronograma de Execução e Orçamento.',
    applicableNorms: ['ABNT NBR 15287', 'UNILU Projet', 'UEM Projecto'],
    supportedCountries: ['BR', 'CD', 'CG', 'GA', 'MZ', 'AO', 'GQ', 'CM'],
    pageEstimate: '15 - 30 páginas',
    badge: 'Início de Trabalho',
    sections: [
      { title: 'Capa do Anteprojecto', type: 'pre', previewSnippet: 'PROJETO DE PESQUISA APRESENTADO AO PROGRAMA DE PÓS-GRADUAÇÃO' },
      { title: '1. Tema e Problematização', type: 'text', previewSnippet: 'Qual a contribuição da mentoria automatizada na redução da taxa de evasão escolar?' },
      { title: '2. Objetivos Geral e Específicos', type: 'text', previewSnippet: 'Geral: Desenvolver um protótipo PWA inteligente. Específicos: 1. Mapear exigências locais...' },
      { title: '3. Cronograma e Plano de Ação', type: 'text', previewSnippet: 'Mês 1 a 3: Revisão bibliográfica. Mês 4 a 6: Desenvolvimento do protótipo.' },
      { title: 'Referências Preliminares', type: 'post', previewSnippet: 'Fontes primárias e secundárias consultadas para a elaboração da proposta.' },
    ],
  },
  {
    id: 'tpl-vancouver-saude',
    title: 'Artigo & Trabalho Científico (Norma Vancouver / ICMJE)',
    category: 'artigo',
    institution: 'Saúde / Medicina / Enfermagem',
    institutionName: 'Faculdades de Medicina e Ciências da Saúde (Estilo Vancouver)',
    description: 'Estrutura internacional padronizada conforme as diretrizes do ICMJE (Norma Vancouver). Citações numéricas em ordem de aparição e bibliografia numérica.',
    applicableNorms: ['Norma Vancouver', 'Vancouver Style (ICMJE)', 'APA 7th'],
    supportedCountries: ['BR', 'CD', 'CG', 'GA', 'MZ', 'AO', 'GQ', 'CM'],
    pageEstimate: '8 - 20 páginas',
    badge: 'Norma Vancouver',
    sections: [
      { title: 'Título, Autores & Afiliações', type: 'pre', previewSnippet: 'TÍTULO DO ARTIGO CIENTÍFICO EM SAÚDE\nAutores, Instituições e Centro de Pesquisa' },
      { title: 'Resumo Estruturado (IMRaD)', type: 'pre', previewSnippet: 'Objetivo: Avaliar a eficácia... Métodos: Estudo prospectivo em 350 pacientes...' },
      { title: '1. Introdução & Justificativa', type: 'text', previewSnippet: 'As patologias prevalentes na região demandam estratégias integradas de intervenção [1,2]...' },
      { title: '2. Métodos e Desenho Experimental', type: 'text', previewSnippet: 'Estudo transversal conduzido no ambiente clínico. A amostragem incluiu indivíduos com critérios estritos [3]...' },
      { title: '3. Resultados e Análise Estatística', type: 'text', previewSnippet: 'A taxa de resposta favorável atingiu 88,4% (IC 95%: 84,1 - 91,8; p < 0,001)...' },
      { title: '4. Discussão e Relevância Clínica', type: 'text', previewSnippet: 'Os dados corroboram a literatura internacional recente [4,5], demonstrando ganho estatístico significativo...' },
      { title: '5. Conclusões', type: 'text', previewSnippet: 'Recomenda-se a implementação do protocolo nos serviços primários de atenção à saúde...' },
      { title: 'Referências Bibliográficas (Estilo Vancouver)', type: 'post', previewSnippet: '1. Silva AP, Santos MB. Diagnóstico e tratamento em saúde comunitária. Rev Saude Publica. 2025;59:102-110.' },
    ],
  },
];

export const INITIAL_CHAPTERS_DATA: ChapterItem[] = [
  {
    id: 'sec-1',
    title: 'Capa & Elementos Pré-Textuais',
    type: 'pre',
    content: `<div class="text-center py-6 font-serif uppercase tracking-wider text-slate-800">
  <p class="font-bold text-lg">UNIVERSIDADE FEDERAL / UNIVERSITÉ DE KINSHASA</p>
  <p class="text-sm text-slate-600">FACULDADE DE CIÊNCIAS HUMANAS E DA EDUCAÇÃO</p>
  <div class="my-12">
    <p class="font-bold text-xl text-blue-900 uppercase">A INFLUÊNCIA DA MENTORIA INTELIGENTE NA QUALIDADE DE TRABALHOS ACADÊMICOS</p>
    <p class="text-sm italic text-slate-500 capitalize font-sans my-2">Estudo comparativo regional entre África Central e América Latina</p>
  </div>
  <p class="mt-16 text-sm font-semibold text-slate-700">AUTOR: KANGA MUKENDI JEAN</p>
  <p class="text-xs text-slate-500 mt-2">ORIENTADOR: PROF. DR. ARNALDO SILVA</p>
</div>`,
  },
  {
    id: 'sec-2',
    title: 'Resumo e Abstract',
    type: 'pre',
    content: `<p class="font-bold text-center uppercase text-slate-800 mb-4">RESUMO</p>
<p class="text-justify leading-relaxed text-slate-800 text-sm mb-4">
O presente estudo analisa os desafios enfrentados por estudantes universitários na elaboração de trabalhos acadêmicos sob exigências de rigor científico e formatação de normas vigentes (ABNT, CAMES, UNIKIN, UMNG, UEM). A partir de uma abordagem quanti-qualitativa, investigou-se como ferramentas integradas de auxílio metodológico e auditoria argumentativa reduzem os erros mais frequentes de referenciação e ampliam a coesão textual. Os resultados apontam que a automação das regras de formatação aliada à mentoria pedagógica preventiva proporciona um ganho expressivo de produtividade e reduz o estresse da banca avaliadora.
</p>
<p class="text-xs text-slate-700 font-semibold mb-6"><strong>Palavras-chave:</strong> Mentoria Pedagógica. Formatação Acadêmica. Rigor Científico. PWA Offline-First.</p>`,
  },
  {
    id: 'sec-3',
    title: '1. INTRODUÇÃO',
    type: 'text',
    content: `<h2 class="text-xl font-bold font-serif text-slate-900 mb-4">1. INTRODUÇÃO</h2>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
A elaboração de um trabalho de conclusão de curso ou tese de pós-graduação representa um marco decisivo na trajetória de pesquisadores no ensino superior. Contudo, em regiões da África Central e América Latina, estudantes enfrentam obstáculos recorrentes que vão desde a instabilidade na conexão de internet até a complexidade de adaptação às normas locais de formatação acadêmica.
</p>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
A tecnologia revolucionou o aprendizado sem margem para dúvidas nos últimos anos. No entanto, muitos softwares de edição demandam instalações pesadas e conexões contínuas de alta velocidade, tornando inacessível a experiência fluida para estudantes em áreas com conectividade móvel limitada.
</p>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
Diante deste cenário, propõe-se uma plataforma inteligente focada na mentoria ativa de rigor científico e na automação transparente das folhas de estilo sem comprometer a autoria humana do estudante.
</p>`,
  },
  {
    id: 'sec-4',
    title: '2. FUNDAMENTAÇÃO TEÓRICA E FÓRMULAS',
    type: 'text',
    content: `<h2 class="text-xl font-bold font-serif text-slate-900 mb-4">2. FUNDAMENTAÇÃO TEÓRICA</h2>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
O rigor metodológico fundamenta-se nos princípios de clareza, verificabilidade e reprodutibilidade científica. Conforme ressalta a literatura especializada:
</p>
<blockquote class="my-4 pl-12 text-xs italic leading-snug text-slate-700 border-l-2 border-blue-800 py-1">
"A escrita acadêmica não consiste apenas em transmitir dados empíricos, mas em encadear argumentos logicamente sustentados por fontes bibliográficas de autoridade reconhecida." (SANTOS, 2023, p. 88).
</blockquote>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
A mensuração do índice de conformidade técnica do documento $I_c$ pode ser expressa através do modelo matemático a seguir:
</p>
<div class="my-6 p-4 bg-slate-50 rounded text-center font-mono border border-slate-200">
  $$\\displaystyle I_c = \\sum_{i=1}^{n} \\frac{w_i \\cdot S_i}{\\sigma_{norma}}$$
</div>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
Onde $w_i$ representa o peso atribuído a cada requisito da norma técnica e $S_i$ indica a pontuação obtida na auditoria do capítulo.
</p>`,
  },
  {
    id: 'sec-5',
    title: '3. METODOLOGIA',
    type: 'text',
    content: `<h2 class="text-xl font-bold font-serif text-slate-900 mb-4">3. METODOLOGIA</h2>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
O presente estudo adotou uma metodologia de desenvolvimento guiada por testes de usabilidade com 150 estudantes universitários das cidades de Kinshasa, Brazzaville, Libreville, Maputo e São Paulo.
</p>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
A coleta de dados compreendeu o registro de tempo gasto na formatação manual de citações em contraste com a injeção automática e verificação via OCR de fichas catalográficas de livros físicos.
</p>`,
  },
  {
    id: 'sec-6',
    title: '4. REFERÊNCIAS BIBLIOGRÁFICAS',
    type: 'post',
    content: `<h2 class="text-xl font-bold font-serif text-slate-900 mb-4">4. REFERÊNCIAS BIBLIOGRÁFICAS</h2>
<div class="space-y-3 text-xs text-slate-800 font-sans">
  <p class="text-justify">ABNT – Associação Brasileira de Normas Técnicas. <strong>NBR 14724: Informação e documentação – Trabalhos acadêmicos – Apresentação</strong>. Rio de Janeiro: ABNT, 2011.</p>
  <p class="text-justify">CAMES – Conseil Africain et Malgache pour l’Enseignement Supérieur. <strong>Guide d’harmonisation des rédactions de thèses et mémoires en Afrique Centrale</strong>. Ouagadougou: CAMES, 2022.</p>
  <p class="text-justify">MUKENDI, Jean-Pierre. <strong>L'écriture scientifique à l'ère du numérique en Afrique Centrale</strong>. Kinshasa: Presses Universitaires de Kinshasa (UNIKIN), 2023.</p>
  <p class="text-justify">SANTOS, Maria Clara. <strong>Metodologia da Pesquisa Acadêmica na Central África</strong>. 2. ed. São Paulo & Luanda: Editora Acadêmica Central, 2024.</p>
</div>`,
  },
];

export function getLocalizedInitialChapters(countryCode: string): ChapterItem[] {
  if (['CD', 'CG', 'GA', 'CM'].includes(countryCode)) {
    return [
      {
        id: 'sec-1',
        title: 'Page de Garde & Épigraphe',
        type: 'pre',
        content: `<div class="text-center py-6 font-serif uppercase tracking-wider text-slate-800">
  <p class="font-bold text-lg">UNIVERSITÉ DE KINSHASA (UNIKIN) / UMNG</p>
  <p class="text-sm text-slate-600">FACULTÉ DES SCIENCES SOCIALES ET ADMINISTRATIVES</p>
  <div class="my-12">
    <p class="font-bold text-xl text-blue-900 uppercase">L'IMPACT DU MENTORAT INTELLIGENT SUR LA QUALITÉ DES TRAVAUX ACADÉMIQUES</p>
    <p class="text-sm italic text-slate-500 capitalize font-sans my-2">Étude comparative régionale en Afrique Centrale</p>
  </div>
  <p class="mt-16 text-sm font-semibold text-slate-700">AUTEUR : KANGA MUKENDI JEAN</p>
  <p class="text-xs text-slate-500 mt-2">DIRECTEUR : PROF. DR. MUKENDI JEAN-PIERRE</p>
</div>`,
      },
      {
        id: 'sec-2',
        title: 'Résumé & Abstract',
        type: 'pre',
        content: `<p class="font-bold text-center uppercase text-slate-800 mb-4">RÉSUMÉ</p>
<p class="text-justify leading-relaxed text-slate-800 text-sm mb-4">
Cette étude analyse les défis auxquels sont confrontés les étudiants universitaires dans la rédaction de mémoires selon les normes académiques (UNIKIN, UMNG, CAMES). L'automatisation du formatage associée à un mentorat pédagogique préventif garantit une rédaction rigoureuse et conforme.
</p>
<p class="text-xs text-slate-700 font-semibold mb-6"><strong>Mots-clés :</strong> Mentorat Pédagogique. Mise en Page. Rigueur Scientifique. Norme CAMES.</p>`,
      },
      {
        id: 'sec-3',
        title: '1. INTRODUCTION GÉNÉRALE',
        type: 'text',
        content: `<h2 class="text-xl font-bold font-serif text-slate-900 mb-4">1. INTRODUCTION GÉNÉRALE</h2>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
La rédaction d'un mémoire ou d'une thèse constitue une étape décisive du parcours universitaire en Afrique Centrale. Cependant, la rareté des outils adaptés aux connexions instables constitue un frein majeur.
</p>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
L'objectif de ce travail est de présenter une plateforme intelligente respectant la norme institutionnelle en vigueur.
</p>`,
      },
      {
        id: 'sec-4',
        title: '2. CONSIDÉRATIONS THÉORIQUES & FORMULES',
        type: 'text',
        content: `<h2 class="text-xl font-bold font-serif text-slate-900 mb-4">2. CONSIDÉRATIONS THÉORIQUES</h2>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
La rigueur académique repose sur la clarté conceptuelle et la vérifiabilité des citations bibliographiques.
</p>
<div class="my-6 p-4 bg-slate-50 rounded text-center font-mono border border-slate-200">
  $$\\displaystyle I_c = \\sum_{i=1}^{n} \\frac{w_i \\cdot S_i}{\\sigma_{CAMES}}$$
</div>`,
      },
      {
        id: 'sec-5',
        title: '3. CADRE MÉTHODOLOGIQUE',
        type: 'text',
        content: `<h2 class="text-xl font-bold font-serif text-slate-900 mb-4">3. CADRE MÉTHODOLOGIQUE</h2>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
Notre approche empirique s'appuie sur un échantillon représentatif d'étudiants de Kinshasa, Brazzaville et Libreville.
</p>`,
      },
      {
        id: 'sec-6',
        title: '4. CONCLUSION GÉNÉRALE & BIBLIOGRAPHIE',
        type: 'post',
        content: `<h2 class="text-xl font-bold font-serif text-slate-900 mb-4">4. CONCLUSION & BIBLIOGRAPHIE</h2>
<div class="space-y-3 text-xs text-slate-800 font-sans">
  <p class="text-justify">CAMES. <strong>Guide d'harmonisation des rédactions de thèses et mémoires en Afrique Centrale</strong>. Ouagadougou : CAMES, 2022.</p>
  <p class="text-justify">MUKENDI, Jean-Pierre. <strong>L'écriture scientifique à l'ère du numérique en Afrique Centrale</strong>. Kinshasa : Presses Universitaires de Kinshasa (UNIKIN), 2023.</p>
</div>`,
      },
    ];
  } else if (countryCode === 'GQ') {
    return [
      {
        id: 'sec-1',
        title: 'Portada y Elementos Preliminares',
        type: 'pre',
        content: `<div class="text-center py-6 font-serif uppercase tracking-wider text-slate-800">
  <p class="font-bold text-lg">UNIVERSIDAD NACIONAL DE GUINEA ECUATORIAL (UNGE)</p>
  <p class="text-sm text-slate-600">FACULTAD DE CIENCIAS HUMANAS Y EDUCACIÓN</p>
  <div class="my-12">
    <p class="font-bold text-xl text-blue-900 uppercase">LA INFLUENCIA DE LA MENTORÍA INTELIGENTE EN TRABAJOS ACADÉMICOS</p>
  </div>
  <p class="mt-16 text-sm font-semibold text-slate-700">AUTOR: OBIANG NGUEMA CARLOS</p>
</div>`,
      },
      {
        id: 'sec-2',
        title: 'Resumen y Abstract',
        type: 'pre',
        content: `<p class="font-bold text-center uppercase text-slate-800 mb-4">RESUMEN</p>
<p class="text-justify leading-relaxed text-slate-800 text-sm mb-4">
El presente estudio analiza los desafíos de estudiantes universitarios en la redacción de tesis según las normas UNGE y APA 7th.
</p>`,
      },
      {
        id: 'sec-3',
        title: '1. INTRODUCCIÓN GENERAL',
        type: 'text',
        content: `<h2 class="text-xl font-bold font-serif text-slate-900 mb-4">1. INTRODUCCIÓN GENERAL</h2>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
La redacción académica en la educación superior requiere un estricto rigor metodológico.
</p>`,
      },
      {
        id: 'sec-4',
        title: '2. MARCO TEÓRICO Y FÓRMULAS',
        type: 'text',
        content: `<h2 class="text-xl font-bold font-serif text-slate-900 mb-4">2. MARCO TEÓRICO</h2>
<div class="my-6 p-4 bg-slate-50 rounded text-center font-mono border border-slate-200">
  $$\\displaystyle I_c = \\sum_{i=1}^{n} \\frac{w_i \\cdot S_i}{\\sigma}$$
</div>`,
      },
      {
        id: 'sec-5',
        title: '3. METODOLOGÍA DE INVESTIGACIÓN',
        type: 'text',
        content: `<h2 class="text-xl font-bold font-serif text-slate-900 mb-4">3. METODOLOGÍA</h2>
<p class="text-justify leading-relaxed text-slate-800 mb-4 indent-8">
Metodología mixta aplicada a estudiantes de Malabo y Bata.
</p>`,
      },
      {
        id: 'sec-6',
        title: '4. CONCLUSIONES Y BIBLIOGRAFÍA',
        type: 'post',
        content: `<h2 class="text-xl font-bold font-serif text-slate-900 mb-4">4. CONCLUSIONES Y BIBLIOGRAFÍA</h2>
<p class="text-justify">UNGE. <strong>Guía de redacción de trabajos de fin de grado</strong>. Malabo: Ediciones UNGE, 2023.</p>`,
      },
    ];
  }
  return INITIAL_CHAPTERS_DATA;
}
