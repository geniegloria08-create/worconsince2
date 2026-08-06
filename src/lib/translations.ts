import { CountryCode } from '../types';

export type SupportedLanguage = 'pt' | 'fr' | 'es';

export interface TranslationDict {
  appName: string;
  tagline: string;
  navHome: string;
  navMyDocs: string;
  navTemplates: string;
  navEditor: string;
  navLogin: string;
  navAccount: string;
  
  // Hero / Home
  heroTitle: string;
  heroSubtitle: string;
  heroCtaStart: string;
  heroCtaTemplates: string;
  feature1Title: string;
  feature1Desc: string;
  feature2Title: string;
  feature2Desc: string;
  feature3Title: string;
  feature3Desc: string;
  feature4Title: string;
  feature4Desc: string;
  
  // Selector
  searchCountryPlaceholder: string;
  selectedNorm: string;
  appliedNorm: string;
  
  // Editor & Tools
  editorHeaderTitle: string;
  auditButton: string;
  panicButton: string;
  exportButton: string;
  focusMode: string;
  quickSearchInEditor: string;
  searchInDocumentPlaceholder: string;
  uploadFileContent: string;
  uploadFileDesc: string;
  scanBookOcr: string;
  simulateDefense: string;
  generateSlides: string;
  structureTitle: string;
  preTextualSection: string;
  textualSection: string;
  postTextualSection: string;
  addSection: string;
  importDocxPdf: string;
  advisorGreeting: string;
  
  // Catalog
  templateCatalogTitle: string;
  templateCatalogSubtitle: string;
  filterAllCategories: string;
  filterAllInstitutions: string;
  
  // Reviews
  reviewsTitle: string;
  reviewsSubtitle: string;
  leaveReview: string;
  ratingAverage: string;
  
  // Auth
  loginTitle: string;
  registerTitle: string;
  emailLabel: string;
  passwordLabel: string;
  fullNameLabel: string;
  universityLabel: string;
  googleLogin: string;
  authAcademicPortal: string;
  authCreateAccount: string;
  authAccessAccount: string;
  authRegisterSub: string;
  authLoginSub: string;
  authEmailInst: string;
  authCountryNormLabel: string;
  authSuccessRegister: string;
  authSuccessLogin: string;
  authAlreadyAccount: string;
  authDontAccount: string;
  authDoLogin: string;
  authRegisterFree: string;
  authProcessing: string;

  // Home Specific & Features
  catalogTitle: string;
  offlineLabel: string;
  offlineDesc: string;
  reformatLabel: string;
  reformatDesc: string;
  advisorLabel: string;
  advisorDesc: string;
  docsLabel: string;
  docsDesc: string;
  marginsValidated: string;
  coverOfficial: string;
  marginsAndIndent: string;
  katexAndFormulas: string;
  regionalApproved: string;
  openInEditor: string;
  yourSavedDocs: string;
  continueWriting: string;
  viewAll: string;
  openDocument: string;
  supportedInstitutions: string;
  findOfficialModel: string;
  findOfficialModelDesc: string;
  viewModels: string;
  exclusiveTechTitle: string;
  exclusiveTechBadge: string;
  exclusiveTechSub: string;
  katexEngineTitle: string;
  katexEngineDesc: string;
  errorFreeExportTitle: string;
  errorFreeExportDesc: string;
  normsMatrixTitle: string;
  normsMatrixSub: string;
  normsMatrixDesc: string;
  paymentBannerTitle: string;
  paymentBannerDesc: string;
  paymentAccessible: string;
  
  // Common
  cancel: string;
  confirm: string;
  close: string;
  useTemplate: string;
  previewTemplate: string;

  // Editor specific
  wordsCount: string;
  charsCount: string;
  normCompliance: string;
  panicRestoration: string;
  bold: string;
  italic: string;
  indentQuote: string;
  katexFormulaShort: string;
  uploadShort: string;
  ocrShort: string;
  plagiarismTitle: string;
  plagiarismTab: string;
  advisorTab: string;
  aiAssistantTab: string;

  // Images, Logo & Headers/Footers
  insertImageLogo: string;
  insertLogoTitle: string;
  insertFigureTitle: string;
  headerFooterConfig: string;
  pageNumbering: string;
  autoNormEnforcer: string;
  captionLabel: string;
  sourceLabel: string;
  positionLabel: string;
  coverPageLabel: string;
  activeSectionLabel: string;

  // Country Lock & Vancouver
  countryLockedNotice: string;
  vancouverNormLabel: string;
  vancouverCitationFormat: string;

  // Strict Format Guard
  strictFormatLock: string;
  strictFormatNotice: string;
  restoreStrictFormatting: string;

  // Universal & High-Converting Copy
  universalInstitutionBadge: string;
  universalCountryNotice: string;
  customInstitutionPlaceholder: string;
  universalCoverageTitle: string;
  universalCoverageDesc: string;
  anyInstitutionText: string;
}

export const TRANSLATIONS: Record<SupportedLanguage, TranslationDict> = {
  pt: {
    appName: 'worconsince',
    tagline: 'Mentoria Pedagógica & Formatação Automática Universal',
    navHome: 'Início',
    navMyDocs: 'Meus Trabalhos',
    navTemplates: 'Modelos & Instituições',
    navEditor: 'Editor Inteligente A4',
    navLogin: 'Entrar / Cadastrar',
    navAccount: 'Minha Conta',
    
    heroTitle: 'Sua Trajetória Acadêmica Merece o Topo. O Seu Trabalho Impecável na Norma da Sua Instituição.',
    heroSubtitle: 'Seja em universidades públicas estaduais, federais ou instituições privadas e comunitárias: elabore TCCs, teses, dissertações e artigos com mentoria inteligente, formatação automática (ABNT, CAMES, UNIKIN, UMNG, UEM, UAN, UNGE, Vancouver, APA) e aprovação garantida.',
    heroCtaStart: 'Começar Meu Trabalho Agora',
    heroCtaTemplates: 'Explorar Modelos Universitários',
    feature1Title: 'OCR de Livros & Fichas Físicas',
    feature1Desc: 'Fotografe livros da biblioteca ou fichas catalográficas e gere a citação bibliográfica perfeita sem digitação manual.',
    feature2Title: 'Worconsince Advisor IA',
    feature2Desc: 'Auditoria de rigor científico em tempo real que previne afirmações sem fontes e fortalece sua argumentação.',
    feature3Title: 'Simulador de Banca & Defesa',
    feature3Desc: 'Treine sua defesa de tese respondendo às perguntas mais prováveis do júri com feedback pedagógico personalizado.',
    feature4Title: 'Sincronização Anti-Break Drive',
    feature4Desc: 'Exportação assíncrona e segura para Google Docs com Named Ranges que preservam suas formatações contra falhas.',
    
    searchCountryPlaceholder: 'Buscar seu país (ex: Brasil, RDC, Congo, Angola, Moçambique, Gabão)...',
    selectedNorm: 'Norma Técnica Selecionada',
    appliedNorm: 'Padrão Técnico Nacional & Institucional',
    
    editorHeaderTitle: 'Editor Científico Inteligente A4',
    auditButton: 'Auditar Rigor do Capítulo',
    panicButton: 'Botão Pânico (Restaurar Estilos)',
    exportButton: 'Exportar para Google Docs',
    focusMode: 'Modo Foco Sem Distrações',
    quickSearchInEditor: 'Pesquisa Rápida no Documento',
    searchInDocumentPlaceholder: 'Pesquisar termo, citação, autor ou capítulo no trabalho...',
    uploadFileContent: 'Anexar Documento / Imagem',
    uploadFileDesc: 'Envie foto de anotações ou arquivo para extração direta de texto no editor',
    scanBookOcr: 'Escanear Livro (OCR)',
    simulateDefense: 'Simular Defesa de Tesis',
    generateSlides: 'Gerar Google Slides',
    structureTitle: 'Estrutura Completa do Trabalho',
    preTextualSection: 'Elementos Pré-Textuais',
    textualSection: 'Elementos Textuais (Capítulos)',
    postTextualSection: 'Elementos Pós-Textuais',
    addSection: 'Adicionar Novo Capítulo / Seção',
    importDocxPdf: 'Importar DOCX / PDF',
    advisorGreeting: 'Olá! Sou o seu Mentor Pedagógico Worconsince IA. Como posso impulsionar a escrita e o rigor científico do seu capítulo hoje?',
    
    templateCatalogTitle: 'Modelos Universitários Universais',
    templateCatalogSubtitle: 'Folhas de estilo oficiais e estruturas adaptáveis para 100% das universidades públicas e privadas da sua região.',
    filterAllCategories: 'Todos os Tipos de Trabalho',
    filterAllInstitutions: 'Todas as Instituições (Públicas e Privadas)',
    
    reviewsTitle: 'Aprovados em Dezenas de Universidades',
    reviewsSubtitle: 'Veja como estudantes, pesquisadores e professores de universidades públicas e privadas alcançaram nota máxima com o worconsince.',
    leaveReview: 'Deixar Minha Avaliação',
    ratingAverage: 'Taxa de Satisfação e Aprovação',
    
    loginTitle: 'Acessar Sua Conta Científica',
    registerTitle: 'Criar Conta Gratuita',
    emailLabel: 'Endereço de E-mail Acadêmico ou Pessoal',
    passwordLabel: 'Senha de Acesso Segura',
    fullNameLabel: 'Seu Nome Completo (Como na Capa)',
    universityLabel: 'Sua Universidade / Instituto (Pública ou Privada)',
    googleLogin: 'Entrar com Google Workspace',
    authAcademicPortal: 'Portal Acadêmico Worconsince',
    authCreateAccount: 'Criar Conta Acadêmica',
    authAccessAccount: 'Acessar Minha Conta',
    authRegisterSub: 'Sincronize trabalhos no Google Drive e ative o Worconsince Advisor IA.',
    authLoginSub: 'Entre para acessar seus trabalhos salvos e histórico de auditoria.',
    authEmailInst: 'E-mail Institucional ou Pessoal:',
    authCountryNormLabel: 'País & Norma Padrão:',
    authSuccessRegister: 'Conta acadêmica criada com sucesso! Acesso completo ao Worconsince Advisor ativado.',
    authSuccessLogin: 'Login efetuado com sucesso!',
    authAlreadyAccount: 'Já possui uma conta?',
    authDontAccount: 'Ainda não tem conta?',
    authDoLogin: 'Fazer Login',
    authRegisterFree: 'Cadastrar-se Gratuitamente',
    authProcessing: 'Processando...',

    catalogTitle: 'Catálogo de Modelos',
    offlineLabel: '100% Offline',
    offlineDesc: 'PWA para redes 3G/4G instáveis',
    reformatLabel: '0% Reformatar',
    reformatDesc: 'Botão Pânico com Named Ranges',
    advisorLabel: 'Advisor IA',
    advisorDesc: 'Mentoria científica rigorosa',
    docsLabel: 'Google Docs',
    docsDesc: 'Sincronização limpa sem falhas',
    marginsValidated: 'Margens Validadas',
    coverOfficial: 'Capa Oficial',
    marginsAndIndent: 'Margens & Recuo',
    katexAndFormulas: 'KaTeX & Fórmulas',
    regionalApproved: 'Aprovado por conselhos regionais',
    openInEditor: 'Abrir no Editor',
    yourSavedDocs: 'Seus Trabalhos Salvos',
    continueWriting: 'Continuar Escrevendo',
    viewAll: 'Ver todos',
    openDocument: 'Abrir Trabalho',
    supportedInstitutions: 'Instituições Universitárias Suportadas',
    findOfficialModel: 'Encontre o Modelo Oficial da Sua Universidade',
    findOfficialModelDesc: 'Modelos oficiais com capas formatadas, regras dos conselhos pedagógicos e requisitos acadêmicos da África Central e América Latina.',
    viewModels: 'Ver Modelos',
    exclusiveTechTitle: 'Tecnologia Científica Desenvolvida para a Sua Aprovação',
    exclusiveTechBadge: 'Diferenciais Exclusivos do worconsince',
    exclusiveTechSub: 'Tudo o que você precisa para pesquisar, escrever e defender seu trabalho acadêmico sem estresse.',
    katexEngineTitle: 'Motor KaTeX para Fórmulas',
    katexEngineDesc: 'Renderização de equações matemáticas em tempo real com conversão automática para vetores SVG de alta resolução.',
    errorFreeExportTitle: 'Exportação Sem Erros 429',
    errorFreeExportDesc: 'Sincronização com o Google Drive usando escopo restrito drive.file e fila com Exponential Backoff.',
    normsMatrixTitle: 'Matriz de Normas Técnicas Regionalizadas',
    normsMatrixSub: 'Adequação 100% Garantida à sua Universidade',
    normsMatrixDesc: 'Compare como o worconsince formata automaticamente para cada norma oficial.',
    paymentBannerTitle: 'Suporte Nativo a PIX e Mobile Money',
    paymentBannerDesc: 'Na RDC, Congo-Brazzaville, Gabão, Angola e Moçambique, assine via MTN MoMo, Airtel Money, Orange Money, M-Pesa e Multicaixa. No Brasil, ativação instantânea via PIX.',
    paymentAccessible: 'Pagamento Acessível em Moeda Local',
    
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    close: 'Fechar',
    useTemplate: 'Usar Este Modelo Agora',
    previewTemplate: 'Ver Prévia Interativa',

    wordsCount: 'palavras',
    charsCount: 'caracteres',
    normCompliance: 'Conformidade com a Norma',
    panicRestoration: 'Restaurar Estilos do Documento',
    bold: 'Negrito',
    italic: 'Itálico',
    indentQuote: 'Recuo 4cm (Citação Longa)',
    katexFormulaShort: 'Fórmula KaTeX',
    uploadShort: 'Upload Arquivo',
    ocrShort: 'OCR Livro',
    plagiarismTitle: 'Auditoria de Rigor e Integridade',
    plagiarismTab: 'Integridade & Citações',
    advisorTab: 'Mentor de Rigor IA',
    aiAssistantTab: 'Assistente Académico',

    insertImageLogo: 'Inserir Imagem / Logotipo',
    insertLogoTitle: 'Logotipo da Sua Instituição',
    insertFigureTitle: 'Figura / Ilustração Científica',
    headerFooterConfig: 'Configurar Cabeçalho & Rodapé',
    pageNumbering: 'Numeração Automática de Páginas',
    autoNormEnforcer: 'Auto-Ajustar Norma Institucional',
    captionLabel: 'Legenda / Título da Figura',
    sourceLabel: 'Fonte da Ilustração / Pesquisa',
    positionLabel: 'Posição no Documento',
    coverPageLabel: 'Capa Oficial / Folha de Rosto',
    activeSectionLabel: 'Capítulo Ativo Atual',

    countryLockedNotice: '🔒 País fixado durante a edição do trabalho para garantir a integridade absoluta da norma técnica selecionada',
    vancouverNormLabel: 'Norma Vancouver (Saúde e Medicina)',
    vancouverCitationFormat: 'Citações Numéricas Sequenciais [1]',

    strictFormatLock: '🔒 Proteção Rígida de Formatação Ativa',
    strictFormatNotice: 'O sistema padroniza automaticamente margens, recuos e tipografia segundo as exigências da sua instituição para evitar rejeição na banca.',
    restoreStrictFormatting: 'Sanitizar & Reaplicar Formatação Institucional',

    universalInstitutionBadge: 'Suporta 100% das Universidades Públicas & Privadas',
    universalCountryNotice: 'Adaptable a Qualquer Faculdade ou Instituto Superior do País',
    customInstitutionPlaceholder: 'Digite o nome da sua faculdade, universidade ou instituto (Público ou Privado)...',
    universalCoverageTitle: 'Um Sistema Científico Universal Feito Para Você',
    universalCoverageDesc: 'Não importa se você estuda em uma grande universidade pública ou em um instituto superior privado especializado: o worconsince reconhece suas regras técnicas, personaliza sua capa com o nome e logo da sua faculdade e garante aprovação total perante a banca.',
    anyInstitutionText: 'Sua Instituição (Pública ou Privada)',
  },
  fr: {
    appName: 'worconsince',
    tagline: 'Mentorat Pédagogique & Mise en Page Automatique Universelle',
    navHome: 'Accueil',
    navMyDocs: 'Mes Travaux',
    navTemplates: 'Modèles & Établissements',
    navEditor: 'Éditeur Intelligent A4',
    navLogin: 'Connexion / Inscription',
    navAccount: 'Mon Compte',
    
    heroTitle: 'Votre Parcours Académique Mérite l\'Excellence. Votre Travail Impeccable aux Normes de Votre Établissement.',
    heroSubtitle: 'Toutes universités publiques ou privées : rédigez mémoires, thèses et articles avec mentorat intelligent, mise en page automatique (CAMES, UNIKIN, UMNG, UOB, Yaoundé, Vancouver, APA) et succès garanti.',
    heroCtaStart: 'Commencer Mon Travail Maintenant',
    heroCtaTemplates: 'Explorer les Modèles Universitaires',
    feature1Title: 'OCR de Livres Physiques',
    feature1Desc: 'Photographiez la fiche catalogique et générez la citation bibliographique parfaitement formatée sans saisie manuelle.',
    feature2Title: 'Worconsince Advisor IA',
    feature2Desc: 'Audite la rigueur scientifique en temps réel pour prévenir les affirmations sans sources et renforcer vos arguments.',
    feature3Title: 'Simulateur de Soutenance de Thèse',
    feature3Desc: 'Entraînez-vous à la soutenance de thèse en répondant aux questions du jury avec un retour pédagogique sur mesure.',
    feature4Title: 'Synchronisation Anti-Break Drive',
    feature4Desc: 'Exportation sécurisée vers Google Docs avec Named Ranges préservant votre mise en page contre tout problème.',
    
    searchCountryPlaceholder: 'Rechercher votre pays (ex: RDC, Congo, Gabon, Cameroun, Sénégal)...',
    selectedNorm: 'Norme Technique Sélectionnée',
    appliedNorm: 'Standard Technique National & Institutionnel',
    
    editorHeaderTitle: 'Éditeur Scientifique Intelligent A4',
    auditButton: 'Auditer le Chapitre',
    panicButton: 'Bouton Panique (Restaurer le Style)',
    exportButton: 'Exporter vers Google Docs',
    focusMode: 'Mode Focus Sans Distraction',
    quickSearchInEditor: 'Recherche Rapide dans le Document',
    searchInDocumentPlaceholder: 'Rechercher un terme, une citation, un auteur ou un chapitre...',
    uploadFileContent: 'Joindre Contenu / Image',
    uploadFileDesc: 'Envoyez une photo de notes ou un fichier pour extraction directe de texte dans l\'éditeur',
    scanBookOcr: 'Scanner Livre (OCR)',
    simulateDefense: 'Simuler Soutenance de Thèse',
    generateSlides: 'Générer Google Slides',
    structureTitle: 'Structure Complète du Travail',
    preTextualSection: 'Éléments Préliminaires',
    textualSection: 'Éléments Textuels (Chapitres)',
    postTextualSection: 'Éléments Postérieurs',
    addSection: 'Ajouter un Nouveau Chapitre',
    importDocxPdf: 'Importer DOCX / PDF',
    advisorGreeting: 'Bonjour ! Je suis votre Mentor Pédagogique Worconsince IA. Comment puis-je vous aider à structurer votre chapitre avec rigueur ?',
    
    templateCatalogTitle: 'Modèles Universitaires Universels',
    templateCatalogSubtitle: 'Feuilles de style officielles adaptables à 100% des universités publiques et privées de votre région.',
    filterAllCategories: 'Tous les Types de Travaux',
    filterAllInstitutions: 'Toutes les Institutions (Publiques et Privées)',
    
    reviewsTitle: 'Approuvé dans des Dizaines d\'Universités',
    reviewsSubtitle: 'Découvrez comment étudiants et chercheurs d\'universités publiques et privées réussissent leur soutenance avec la plus haute mention.',
    leaveReview: 'Laisser un Avis',
    ratingAverage: 'Taux de Satisfaction & Réussite',
    
    loginTitle: 'Accéder à Votre Espace Scientifique',
    registerTitle: 'Créer un Compte Gratuit',
    emailLabel: 'Adresse E-mail Académique ou Personnelle',
    passwordLabel: 'Mot de Passe Sécurisé',
    fullNameLabel: 'Nom Complet (Comme sur la Page de Garde)',
    universityLabel: 'Votre Université / Institut (Public ou Privé)',
    googleLogin: 'Connexion avec Google Workspace',
    authAcademicPortal: 'Portail Académique Worconsince',
    authCreateAccount: 'Créer un Compte Académique',
    authAccessAccount: 'Accéder à Mon Compte',
    authRegisterSub: 'Synchronisez vos travaux sur Google Drive et activez Worconsince Advisor IA.',
    authLoginSub: 'Connectez-vous pour accéder à vos travaux sauvegardés et à l\'historique d\'audit.',
    authEmailInst: 'E-mail Institutionnel ou Personnel :',
    authCountryNormLabel: 'Pays & Norme Standard :',
    authSuccessRegister: 'Compte académique créé avec succès ! Accès complet à Worconsince Advisor activé.',
    authSuccessLogin: 'Connexion réussie !',
    authAlreadyAccount: 'Vous avez déjà un compte ?',
    authDontAccount: 'Vous n\'avez pas encore de compte ?',
    authDoLogin: 'Se Connecter',
    authRegisterFree: 'S\'inscrire Gratuitement',
    authProcessing: 'Traitement...',

    catalogTitle: 'Catalogue de Modèles',
    offlineLabel: '100% Offline',
    offlineDesc: 'PWA pour réseaux 3G/4G instables',
    reformatLabel: '0% Reformatage',
    reformatDesc: 'Bouton Panique avec Named Ranges',
    advisorLabel: 'Advisor IA',
    advisorDesc: 'Mentorat scientifique rigoureux',
    docsLabel: 'Google Docs',
    docsDesc: 'Synchronisation fluide sans erreur',
    marginsValidated: 'Marges Validées',
    coverOfficial: 'Page de Garde Officielle',
    marginsAndIndent: 'Marges & Retrait',
    katexAndFormulas: 'KaTeX & Formules',
    regionalApproved: 'Approuvé par les conseils régionaux',
    openInEditor: 'Ouvrir dans l\'Éditeur',
    yourSavedDocs: 'Vos Travaux Sauvegardés',
    continueWriting: 'Continuer à Rédiger',
    viewAll: 'Voir tout',
    openDocument: 'Ouvrir le Travail',
    supportedInstitutions: 'Établissements Universitaires Supportés',
    findOfficialModel: 'Trouvez le Modèle Officiel de Votre Université',
    findOfficialModelDesc: 'Modèles officiels avec pages de garde formatées, règles des conseils pédagogiques et exigences académiques.',
    viewModels: 'Voir les Modèles',
    exclusiveTechTitle: 'Technologie Scientifique Conçue pour Votre Réussite',
    exclusiveTechBadge: 'Avantages Exclusifs de worconsince',
    exclusiveTechSub: 'Tout ce dont vous avez besoin pour chercher, rédiger et soutenir votre travail sans stress.',
    katexEngineTitle: 'Moteur KaTeX pour Formules',
    katexEngineDesc: 'Rendu d\'équations mathématiques en temps réel avec conversion automatique en vecteurs SVG haute résolution.',
    errorFreeExportTitle: 'Exportation Sans Erreur 429',
    errorFreeExportDesc: 'Synchronisation avec Google Drive via le périmètre restreint drive.file et file d\'attente avec Exponential Backoff.',
    normsMatrixTitle: 'Matrice des Normes Techniques Régionalisées',
    normsMatrixSub: 'Conformité 100% Garantie à Votre Université',
    normsMatrixDesc: 'Comparez la façon dont worconsince formate automatiquement pour chaque norme officielle.',
    paymentBannerTitle: 'Support Natif PIX & Mobile Money',
    paymentBannerDesc: 'En RDC, Congo-Brazzaville, Gabon, Angola et Mozambique, abonnez-vous via MTN MoMo, Airtel Money, Orange Money, M-Pesa. Au Brésil, activation via PIX.',
    paymentAccessible: 'Paiement Accessible en Monnaie Locale',
    
    cancel: 'Annuler',
    confirm: 'Confirmer',
    close: 'Fermer',
    useTemplate: 'Utiliser ce Modèle Maintenant',
    previewTemplate: 'Voir l\'Aperçu Interactif',

    wordsCount: 'mots',
    charsCount: 'caractères',
    normCompliance: 'Conformité aux Normes',
    panicRestoration: 'Restaurer Styles du Document',
    bold: 'Gras',
    italic: 'Italique',
    indentQuote: 'Retrait 4cm (Citation Longue)',
    katexFormulaShort: 'Formule KaTeX',
    uploadShort: 'Téléverser Fichier',
    ocrShort: 'OCR Livre',
    plagiarismTitle: 'Audit de Rigueur & Intégrité',
    plagiarismTab: 'Intégrité & Citations',
    advisorTab: 'Auditeur de Rigueur IA',
    aiAssistantTab: 'Assistant Académique',

    insertImageLogo: 'Insérer Image / Logo',
    insertLogoTitle: 'Logo de Votre Établissement',
    insertFigureTitle: 'Figure / Illustration Scientifique',
    headerFooterConfig: 'Configurer En-tête & Pied de Page',
    pageNumbering: 'Numérotation Automatique',
    autoNormEnforcer: 'Ajuster Norme Institutionnelle',
    captionLabel: 'Légende / Titre de la Figure',
    sourceLabel: 'Source de l\'Illustration',
    positionLabel: 'Emplacement dans le Document',
    coverPageLabel: 'Page de Garde Officielle',
    activeSectionLabel: 'Chapitre Actif Actuel',

    countryLockedNotice: '🔒 Pays verrouillé pendant l\'édition pour préserver la cohérence normative stricte',
    vancouverNormLabel: 'Norme Vancouver (Santé & Médecine)',
    vancouverCitationFormat: 'Citations Numériques Séquentielles [1]',

    strictFormatLock: '🔒 Protection Stricte de Formatage Active',
    strictFormatNotice: 'Le système standardise automatiquement les marges, retraits et typographies selon les règles de votre établissement.',
    restoreStrictFormatting: 'Sanitiser & Réappliquer Formatage Strict',

    universalInstitutionBadge: 'Supporte 100% des Universités Publiques & Privées',
    universalCountryNotice: 'Adaptable à Tout Établissement Supérieur du Pays',
    customInstitutionPlaceholder: 'Saisissez le nom officiel de votre université ou institut (Public ou Privé)...',
    universalCoverageTitle: 'Un Système Scientifique Universel Conçu Pour Vous',
    universalCoverageDesc: 'Que vous étudiiez dans une grande université publique ou dans un institut privé spécialisé : worconsince reconnaît vos normes techniques, personnalise votre page de garde avec le nom et le logo de votre établissement et garantit votre succès.',
    anyInstitutionText: 'Votre Établissement (Public ou Privé)',
  },
  es: {
    appName: 'worconsince',
    tagline: 'Mentoría Pedagógica y Formato Automático Universal',
    navHome: 'Inicio',
    navMyDocs: 'Mis Trabajos',
    navTemplates: 'Plantillas e Instituciones',
    navEditor: 'Editor Inteligente A4',
    navLogin: 'Iniciar Sesión / Registro',
    navAccount: 'Mi Cuenta',
    
    heroTitle: 'Tu Trayectoria Académica Merece la Excelencia. Tu Trabajo Impecable en la Norma de Tu Institución.',
    heroSubtitle: 'Todas las universidades públicas o privadas: elabora tesis, artículos y proyectos con mentoría inteligente, formato automático (UNGE, Vancouver, APA, ABNT, CAMES) y éxito garantizado.',
    heroCtaStart: 'Comenzar Mi Trabajo Ahora',
    heroCtaTemplates: 'Explorar Plantillas Universitarias',
    feature1Title: 'OCR de Libros y Fichas Físicas',
    feature1Desc: 'Fotografía libros o fichas catalográficas y genera la cita bibliográfica perfecta sin teclear manualmente.',
    feature2Title: 'Worconsince Advisor IA',
    feature2Desc: 'Auditoría de rigor científico en tiempo real que previene afirmaciones sin fuentes y fortalece tus argumentos.',
    feature3Title: 'Simulador de Defensa de Tesis',
    feature3Desc: 'Entrena tu defensa de tesis respondiendo a las preguntas más probables del jurado con retroalimentación personalizada.',
    feature4Title: 'Sincronización Anti-Break Drive',
    feature4Desc: 'Exportación segura a Google Docs con Named Ranges que preservan el formato contra cualquier falla.',
    
    searchCountryPlaceholder: 'Buscar tu país (ej: Guinea Ecuatorial, Brasil, Colombia, España)...',
    selectedNorm: 'Norma Técnica Seleccionada',
    appliedNorm: 'Estándar Técnico Nacional e Institucional',
    
    editorHeaderTitle: 'Editor Científico Inteligente A4',
    auditButton: 'Auditar Capítulo',
    panicButton: 'Botón de Pánico (Restaurar Estilos)',
    exportButton: 'Exportar a Google Docs',
    focusMode: 'Modo Foco Sin Distracciones',
    quickSearchInEditor: 'Búsqueda Rápida en el Documento',
    searchInDocumentPlaceholder: 'Buscar término, cita, autor o capítulo en el trabajo...',
    uploadFileContent: 'Adjuntar Contenido / Imagen',
    uploadFileDesc: 'Sube foto de apunte o archivo para extracción directa de texto en el editor',
    scanBookOcr: 'Escanear Libro (OCR)',
    simulateDefense: 'Simular Defensa de Tesis',
    generateSlides: 'Generar Google Slides',
    structureTitle: 'Estructura Completa del Trabajo',
    preTextualSection: 'Elementos Preliminares',
    textualSection: 'Elementos Textuales (Capítulos)',
    postTextualSection: 'Elementos Posteriores',
    addSection: 'Agregar Nuevo Capítulo',
    importDocxPdf: 'Importar DOCX / PDF',
    advisorGreeting: '¡Hola! Soy tu Mentor Pedagógico Worconsince IA. ¿Cómo puedo ayudarte hoy con la estructura y rigor de tu capítulo?',
    
    templateCatalogTitle: 'Plantillas Universitarias Universales',
    templateCatalogSubtitle: 'Hojas de estilo oficiales adaptables al 100% de las universidades públicas y privadas de tu región.',
    filterAllCategories: 'Todos los Tipos de Trabajos',
    filterAllInstitutions: 'Todas las Instituciones (Públicas y Privadas)',
    
    reviewsTitle: 'Aprobados en Decenas de Universidades',
    reviewsSubtitle: 'Descubre cómo estudiantes e investigadores de universidades públicas y privadas logran su aprobación con la máxima calificación.',
    leaveReview: 'Dejar Mi Evaluación',
    ratingAverage: 'Tasa de Satisfacción y Aprobación',
    
    loginTitle: 'Acceder a Tu Espacio Científico',
    registerTitle: 'Crear Cuenta Gratuita',
    emailLabel: 'Correo Electrónico Académico o Personal',
    passwordLabel: 'Contraseña Segura',
    fullNameLabel: 'Nombre Completo (Como en la Portada)',
    universityLabel: 'Tu Universidad / Instituto (Pública o Privada)',
    googleLogin: 'Iniciar sesión con Google Workspace',
    authAcademicPortal: 'Portal Académico Worconsince',
    authCreateAccount: 'Crear Cuenta Académica',
    authAccessAccount: 'Acceder a Mi Cuenta',
    authRegisterSub: 'Sincroniza trabajos en Google Drive y activa Worconsince Advisor IA.',
    authLoginSub: 'Inicia sesión para acceder a tus trabajos guardados e historial de auditoría.',
    authEmailInst: 'Correo Institucional o Personal:',
    authCountryNormLabel: 'País y Norma Estándar:',
    authSuccessRegister: '¡Cuenta académica creada con éxito! Acceso completo a Worconsince Advisor activado.',
    authSuccessLogin: '¡Inicio de sesión exitoso!',
    authAlreadyAccount: '¿Ya tienes una cuenta?',
    authDontAccount: '¿Aún no tienes cuenta?',
    authDoLogin: 'Iniciar Sesión',
    authRegisterFree: 'Registrarse Gratis',
    authProcessing: 'Procesando...',

    catalogTitle: 'Catálogo de Plantillas',
    offlineLabel: '100% Offline',
    offlineDesc: 'PWA para redes 3G/4G inestables',
    reformatLabel: '0% Reformatatear',
    reformatDesc: 'Botón Pánico con Named Ranges',
    advisorLabel: 'Advisor IA',
    advisorDesc: 'Mentoría científica rigurosa',
    docsLabel: 'Google Docs',
    docsDesc: 'Sincronización limpia sin fallas',
    marginsValidated: 'Márgenes Validados',
    coverOfficial: 'Portada Oficial',
    marginsAndIndent: 'Márgenes y Sangría',
    katexAndFormulas: 'KaTeX y Fórmulas',
    regionalApproved: 'Aprobado por consejos regionales',
    openInEditor: 'Abrir en el Editor',
    yourSavedDocs: 'Tus Trabajos Guardados',
    continueWriting: 'Continuar Escribiendo',
    viewAll: 'Ver todos',
    openDocument: 'Abrir Trabajo',
    supportedInstitutions: 'Instituciones Universitarias Soportadas',
    findOfficialModel: 'Encuentra el Modelo Oficial de Tu Universidad',
    findOfficialModelDesc: 'Plantillas oficiales con portadas formateadas, reglas de los consejos pedagógicos y requisitos académicos.',
    viewModels: 'Ver Plantillas',
    exclusiveTechTitle: 'Tecnología Científica Desarrollada para Tu Aprobación',
    exclusiveTechBadge: 'Ventajas Exclusivas de worconsince',
    exclusiveTechSub: 'Todo lo que necesitas para investigar, escribir y defender tu trabajo sin estrés.',
    katexEngineTitle: 'Motor KaTeX para Fórmulas',
    katexEngineDesc: 'Renderizado de ecuaciones matemáticas en tiempo real con conversión automática a vectores SVG de alta resolución.',
    errorFreeExportTitle: 'Exportación Sin Errores 429',
    errorFreeExportDesc: 'Sincronización con Google Drive usando alcance restringido drive.file y cola con Exponential Backoff.',
    normsMatrixTitle: 'Matriz de Normas Técnicas Regionalizadas',
    normsMatrixSub: 'Adecuación 100% Garantizada a tu Universidad',
    normsMatrixDesc: 'Compara cómo worconsince formatea automáticamente para cada norma oficial.',
    paymentBannerTitle: 'Soporte Nativo para PIX y Mobile Money',
    paymentBannerDesc: 'En RDC, Congo-Brazzaville, Gabón, Angola y Mozambique, suscríbete mediante MTN MoMo, Airtel Money, Orange Money, M-Pesa. En Brasil, activación vía PIX.',
    paymentAccessible: 'Pago Accesible en Moneda Local',
    
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    close: 'Cerrar',
    useTemplate: 'Usar Esta Plantilla Ahora',
    previewTemplate: 'Ver Vista Previa Interactiva',

    wordsCount: 'palabras',
    charsCount: 'caracteres',
    normCompliance: 'Conformidad con la Norma',
    panicRestoration: 'Restaurar Estilos del Documento',
    bold: 'Negrita',
    italic: 'Cursiva',
    indentQuote: 'Sangría 4cm (Cita Larga)',
    katexFormulaShort: 'Fórmula KaTeX',
    uploadShort: 'Subir Archivo',
    ocrShort: 'OCR Libro',
    plagiarismTitle: 'Auditoría de Rigor e Integridad',
    plagiarismTab: 'Integridad y Citas',
    advisorTab: 'Auditor de Rigor IA',
    aiAssistantTab: 'Asistente Académico',

    insertImageLogo: 'Insertar Imagen / Logotipo',
    insertLogoTitle: 'Logotipo de Tu Institución',
    insertFigureTitle: 'Figura / Ilustración Científica',
    headerFooterConfig: 'Configurar Encabezado y Pie de Página',
    pageNumbering: 'Numeración Automática',
    autoNormEnforcer: 'Ajustar Norma Institucional',
    captionLabel: 'Leyenda / Título de la Figura',
    sourceLabel: 'Fuente de la Ilustración',
    positionLabel: 'Posición en el Documento',
    coverPageLabel: 'Portada Oficial / Hoja de Título',
    activeSectionLabel: 'Capítulo Activo Actual',

    countryLockedNotice: '🔒 País fijado durante la edición para preservar la coherencia normativa estricta',
    vancouverNormLabel: 'Norma Vancouver (Salud y Medicina)',
    vancouverCitationFormat: 'Citas Numéricas Secuenciales [1]',

    strictFormatLock: '🔒 Protección Rígida de Formato Activa',
    strictFormatNotice: 'El sistema estandariza automáticamente márgenes, sangrías y tipografía según la norma de tu institución para evitar rechazos.',
    restoreStrictFormatting: 'Sanitizar y Reaplicar Formato Rígido',

    universalInstitutionBadge: 'Soporta 100% de Universidades Públicas y Privadas',
    universalCountryNotice: 'Adaptable a Cualquier Centro Superior del País',
    customInstitutionPlaceholder: 'Escribe el nombre oficial de tu universidad o instituto (Público o Privado)...',
    universalCoverageTitle: 'Un Sistema Científico Universal Hecho Para Ti',
    universalCoverageDesc: 'No importa si estudias en una gran universidad pública o en un instituto privado especializado: worconsince reconoce tus reglas técnicas, personaliza tu portada con el nombre y logo de tu centro y garantiza el éxito de tu trabajo.',
    anyInstitutionText: 'Tu Institución (Pública o Privada)',
  },
};

export function getLanguageForCountry(countryCode: CountryCode): SupportedLanguage {
  switch (countryCode) {
    case 'BR':
    case 'AO':
    case 'MZ':
      return 'pt';
    case 'CD':
    case 'CG':
    case 'GA':
    case 'CM':
      return 'fr';
    case 'GQ':
      return 'es';
    default:
      return 'pt';
  }
}

export function getTranslation(countryCode: CountryCode): TranslationDict {
  const lang = getLanguageForCountry(countryCode);
  return TRANSLATIONS[lang] || TRANSLATIONS.pt;
}
