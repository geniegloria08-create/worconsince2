import React, { useState, useEffect } from 'react';
import { CountryCode, UserReview, UserDocument, UserProfile, AcademicTemplate } from './types';
import { REGIONAL_CONFIGS, INITIAL_REVIEWS, SAMPLE_TEMPLATES } from './data/normsAndTemplates';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { MyDocumentsView } from './components/MyDocumentsView';
import { TemplateCatalogView } from './components/TemplateCatalogView';
import { EditorView } from './components/EditorView';
import { AdminDashboard } from './components/AdminDashboard';
import { OcrCameraModal } from './components/OcrCameraModal';
import { ThesisDefenseModal } from './components/ThesisDefenseModal';
import { ExportModal } from './components/ExportModal';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { Footer } from './components/Footer';
import { AlertTriangle, X } from 'lucide-react';

const INITIAL_PAYMENT_PROOFS = [
  {
    id: 'prf-8801',
    userId: 'usr-202',
    userName: 'Kabuya Tshisekedi',
    userEmail: 'kabuya.tsh@student.unikin.ac.cd',
    userPhone: '+243819001122',
    deviceFingerprint: 'fp-chrome-linux-cd-991',
    ipAddress: '197.234.221.14',
    countryCode: 'CD',
    paymentMethod: 'MTN Mobile Money',
    proofType: 'file',
    proofUrlOrContent: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500',
    proofFileName: 'recibo_mtn_momo_25000fc.jpg',
    amount: 25000,
    currency: 'FC',
    submittedAt: 'Há 5 minutos',
    status: 'pending',
    confidenceLevel: 'green',
    trustScore: 92,
    grantLevel: 'pro_full',
    ocrExtracted: {
      transactionCode: 'MTN2026072788',
      date: '2026-07-27 10:14',
      amountExtracted: 25000,
      currency: 'FC',
      payerName: 'Kabuya Tshisekedi',
      provider: 'MTN MoMo',
      destinationIbanOrNumber: '+243810009900',
      isDuplicateHash: false,
      isTamperedDetected: false,
      aiNotes: '✅ Comprovante autêntico. Hash do arquivo único.',
    },
  },
  {
    id: 'prf-8802',
    userId: 'usr-305',
    userName: 'Marcello Silva',
    userEmail: 'marcello.silva@usp.br',
    userPhone: '+5511988776655',
    deviceFingerprint: 'fp-firefox-win-br-442',
    ipAddress: '201.86.192.10',
    countryCode: 'BR',
    paymentMethod: 'PIX Copia e Cola',
    proofType: 'sms_code',
    proofUrlOrContent: 'E2607270900PIX98827110A',
    proofFileName: 'código_pix.txt',
    amount: 29.90,
    currency: 'BRL',
    submittedAt: 'Há 18 minutos',
    status: 'approved',
    confidenceLevel: 'green',
    trustScore: 98,
    grantLevel: 'pro_full',
    ocrExtracted: {
      transactionCode: 'E2607270900PIX98827110A',
      date: '2026-07-27 09:00',
      amountExtracted: 29.90,
      currency: 'BRL',
      payerName: 'Marcello Silva',
      provider: 'PIX / Itaú',
      destinationIbanOrNumber: 'worconsince@pix',
      isDuplicateHash: false,
      isTamperedDetected: false,
      aiNotes: '✅ Transação auditada e conciliada via Webhook Open Finance.',
    },
  },
  {
    id: 'prf-8803',
    userId: 'usr-412',
    userName: 'Antoine Bongo',
    userEmail: 'bongo.antoine@uob.ga',
    userPhone: '+24107123456',
    deviceFingerprint: 'fp-android-chrome-ga-110',
    ipAddress: '197.230.12.8',
    countryCode: 'GA',
    paymentMethod: 'Airtel Money',
    proofType: 'file',
    proofUrlOrContent: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=500',
    proofFileName: 'comprovante_adulterado_exemplo.png',
    amount: 12500,
    currency: 'XAF',
    submittedAt: 'Há 35 minutos',
    status: 'flagged_fraud',
    confidenceLevel: 'red',
    trustScore: 12,
    grantLevel: 'held',
    ocrExtracted: {
      transactionCode: 'AIR99102910',
      date: '2026-07-27 08:30',
      amountExtracted: 12500,
      currency: 'XAF',
      payerName: 'Antoine Bongo',
      provider: 'Airtel Money',
      destinationIbanOrNumber: '+2410700000',
      isDuplicateHash: true,
      isTamperedDetected: true,
      aiNotes: '⚠️ ALERTA ANTIFRAUDE: Hash do recibo idêntico a transação prf-7102. Detecção de manipulação de fonte no valor.',
    },
  },
];

const INITIAL_DOCUMENTS: UserDocument[] = [
  {
    id: 'doc-1',
    title: 'Mémoire de Licence: Impact des Technologies Mobile Money sur le Commerce à Kinshasa',
    institution: 'Université de Kinshasa (UNIKIN)',
    norm: 'UNIKIN (RDC)',
    countryCode: 'CD',
    category: 'monografia',
    updatedAt: 'Hoje, 14:32',
    status: 'review',
    wordCount: 4850,
    complianceScore: 92,
    chapters: [
      {
        id: 'ch-1',
        title: 'Résumé & Mots-Clés',
        type: 'pre',
        content: '<p>Ce travail analyse la transformation numérique des paiements à Kinshasa...</p>',
      },
      {
        id: 'ch-2',
        title: 'Chapitre 1: Introduction Générale & Problématique',
        type: 'text',
        content: '<h3>1.1. Contexte de l\'Étude</h3><p>L\'avènement des services de paiement mobile money (MTN, Airtel, Orange) a profondément restructuré l\'économie informelle en République Démocratique du Congo...</p>',
      },
      {
        id: 'ch-3',
        title: 'Chapitre 2: Cadre Théorique & Revue de la Littérature',
        type: 'text',
        content: '<p>Selon les travaux de KABAMBA (2024), la pénétration du réseau 4G a réduit les coûts de transaction...</p>',
      },
    ],
  },
  {
    id: 'doc-2',
    title: 'Monografia: Inteligência Artificial e Rigor Metodológico na Pesquisa Acadêmica',
    institution: 'Universidade de São Paulo (USP)',
    norm: 'ABNT NBR 14724:2011',
    countryCode: 'BR',
    category: 'artigo',
    updatedAt: 'Ontem, 18:15',
    status: 'draft',
    wordCount: 3200,
    complianceScore: 88,
    chapters: [
      {
        id: 'ch-a1',
        title: 'Resumo & Palavras-Chave',
        type: 'pre',
        content: '<p>Este trabalho examina a aplicação de mentores baseados em inteligência artificial na construção de trabalhos científicos...</p>',
      },
      {
        id: 'ch-a2',
        title: '1. INTRODUÇÃO E OBJETIVOS',
        type: 'text',
        content: '<p>A conformidade com as normas ABNT NBR 10520 e NBR 6023 garante a rastreabilidade e a transparência do conhecimento acadêmico...</p>',
      },
    ],
  },
  {
    id: 'doc-3',
    title: 'Rapport de Stage: Analyse des Systèmes d\'Information Hospitaliers à Brazzaville',
    institution: 'Université Marien Ngouabi (UMNG)',
    norm: 'UMNG / CAMES (Congo)',
    countryCode: 'CG',
    category: 'relatorio',
    updatedAt: '24 Julho, 09:10',
    status: 'done',
    wordCount: 6100,
    complianceScore: 98,
    chapters: [
      {
        id: 'ch-r1',
        title: 'Introduction & Remerciements',
        type: 'pre',
        content: '<p>Nous tenons à exprimer notre gratitude au corps professoral de l\'UMNG...</p>',
      },
      {
        id: 'ch-r2',
        title: 'Chapitre I: Présentation de l\'Organisme d\'Accueil',
        type: 'text',
        content: '<p>L\'infrastucture réseau du CHU de Brazzaville intègre des protocoles de sauvegarde régulière...</p>',
      },
    ],
  },
];

export default function App() {
  const [currentView, setCurrentView] = useState<'home' | 'my-docs' | 'templates' | 'editor' | 'admin'>('home');
  const [selectedCountry, setSelectedCountry] = useState<CountryCode>('CD');
  const [selectedNorm, setSelectedNorm] = useState<string>('UNIKIN (Université de Kinshasa)');
  const [isFocusMode, setIsFocusMode] = useState<boolean>(false);

  // Admin Ecosystem State
  const [paymentProofs, setPaymentProofs] = useState<any[]>(INITIAL_PAYMENT_PROOFS);
  const [registeredUsers, setRegisteredUsers] = useState<any[]>([
    { id: 'usr-101', name: 'Jean-Luc Kabongo', email: 'jeanluc.kabongo@student.unikin.ac.cd', phone: '+243810001122', countryCode: 'CD', accessStatus: 'active_pro', trustScore: 95, deviceCount: 2, totalDocs: 4, isBanned: false },
    { id: 'usr-202', name: 'Kabuya Tshisekedi', email: 'kabuya.tsh@student.unikin.ac.cd', phone: '+243819001122', countryCode: 'CD', accessStatus: 'pending_boa_fe', trustScore: 92, deviceCount: 1, totalDocs: 2, isBanned: false },
    { id: 'usr-412', name: 'Antoine Bongo', email: 'bongo.antoine@uob.ga', phone: '+24107123456', countryCode: 'GA', accessStatus: 'suspended_fraud', trustScore: 12, deviceCount: 4, totalDocs: 1, isBanned: true, banReason: 'Comprovante falso detectado por hash duplicado' },
  ]);

  const [blacklistedEntries, setBlacklistedEntries] = useState<any[]>([
    { id: 'blk-1', type: 'ip', value: '197.230.12.8', reason: 'Ataque de submissão de recibos clonados', addedAt: '2026-07-27 08:35' },
    { id: 'blk-2', type: 'phone', value: '+24107123456', reason: 'Fraude recorrente em comprovativos Mobile Money', addedAt: '2026-07-27 08:40' },
  ]);

  const [liveSystemAlerts, setLiveSystemAlerts] = useState<any[]>([
    { id: 'alt-1', type: 'warning', message: 'Fila de Webhooks Cloudflare Queue em 12 req/sec (Normal)', timestamp: 'Há 2 min' },
    { id: 'alt-2', type: 'success', message: 'Google Docs API Named Ranges 100% integrados sem HTTP 429', timestamp: 'Há 10 min' },
    { id: 'alt-3', type: 'danger', message: 'Tentativa de reutilização de Hash de comprovante bloqueada em Gabão 🇬🇦', timestamp: 'Há 35 min' },
  ]);

  const [ecosystemMetrics, setEcosystemMetrics] = useState<any>({
    activeUsersCount: 18420,
    totalBoaFeGrants: 1420,
    verifiedPayments: 1380,
    fraudAttemptsBlocked: 40,
    averageResolutionTimeMinutes: 4.2,
    conversionRate: 97.2,
    edgeWorkerLatencyMs: 14,
    databaseStatus: 'online',
  });

  const [globalConfigs, setGlobalConfigs] = useState<any>({
    instantBoaFeEnabled: true,
    fraudDetectionSensivity: 'high',
    autoBanOnDuplicateHash: true,
    maxPendingHoursForAutoApprove: 24,
  });

  // Public Academic Templates State
  const [academicTemplates, setAcademicTemplates] = useState<AcademicTemplate[]>(SAMPLE_TEMPLATES);

  const handleAddTemplate = (newTemplate: AcademicTemplate) => {
    setAcademicTemplates((prev) => [newTemplate, ...prev]);
  };

  const handleDeleteTemplate = (templateId: string) => {
    setAcademicTemplates((prev) => prev.filter((t) => t.id !== templateId));
  };

  // User documents state
  const [documents, setDocuments] = useState<UserDocument[]>(() => {
    try {
      const saved = localStorage.getItem('worconsince_docs');
      return saved ? JSON.parse(saved) : INITIAL_DOCUMENTS;
    } catch (e) {
      return INITIAL_DOCUMENTS;
    }
  });

  const [activeDocumentId, setActiveDocumentId] = useState<string>(INITIAL_DOCUMENTS[0].id);

  // Institution Search term for Templates view
  const [templateInstitutionFilter, setTemplateInstitutionFilter] = useState<string>('');

  // User Profile
  const [currentUser, setCurrentUser] = useState<UserProfile | null>({
    id: 'usr-101',
    name: 'Jean-Luc Kabongo',
    email: 'jeanluc.kabongo@student.unikin.ac.cd',
    institution: 'Université de Kinshasa (UNIKIN)',
    countryCode: 'CD',
    isPro: true,
    savedDocsCount: documents.length,
  });

  // Reviews State
  const [reviews, setReviews] = useState<UserReview[]>(INITIAL_REVIEWS);

  // Modals state
  const [isOcrOpen, setIsOcrOpen] = useState(false);
  const [isThesisDefenseOpen, setIsThesisDefenseOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [panicToast, setPanicToast] = useState<string | null>(null);

  // Mobile Drawers
  const [leftSidebarMobileOpen, setLeftSidebarMobileOpen] = useState(false);
  const [rightSidebarMobileOpen, setRightSidebarMobileOpen] = useState(false);

  // Persist documents in localStorage
  useEffect(() => {
    try {
      localStorage.setItem('worconsince_docs', JSON.stringify(documents));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }, [documents]);

  const activeDoc = documents.find((d) => d.id === activeDocumentId) || documents[0];

  // Document actions
  const handleCreateNewDocument = (title: string, norm: string, category: UserDocument['category']) => {
    const newDoc: UserDocument = {
      id: `doc-${Date.now()}`,
      title,
      institution: REGIONAL_CONFIGS[selectedCountry]?.name || 'Universidade Geral',
      norm,
      countryCode: selectedCountry,
      category,
      updatedAt: 'Agora mesmo',
      status: 'draft',
      wordCount: 0,
      complianceScore: 100,
      chapters: [
        { id: `ch-${Date.now()}-1`, title: 'Capa & Elementos Pré-Textuais', type: 'pre', content: `<h1 style="text-align:center">${title.toUpperCase()}</h1><p style="text-align:center">${REGIONAL_CONFIGS[selectedCountry]?.name}</p>` },
        { id: `ch-${Date.now()}-2`, title: 'Capítulo 1 — Introdução & Objetivos', type: 'text', content: '<h3>1. Introdução</h3><p>Digite seu texto aqui...</p>' },
        { id: `ch-${Date.now()}-3`, title: 'Referências Bibliográficas', type: 'post', content: '<h3>Referências</h3>' },
      ],
    };

    setDocuments((prev) => [newDoc, ...prev]);
    setActiveDocumentId(newDoc.id);
    setSelectedNorm(norm);
    setCurrentView('editor');
  };

  const handleOpenDocument = (docId: string) => {
    const doc = documents.find((d) => d.id === docId);
    if (doc) {
      setActiveDocumentId(doc.id);
      setSelectedNorm(doc.norm);
      setSelectedCountry(doc.countryCode);
      setCurrentView('editor');
    }
  };

  const handleDuplicateDocument = (docId: string) => {
    const doc = documents.find((d) => d.id === docId);
    if (!doc) return;

    const dupDoc: UserDocument = {
      ...doc,
      id: `doc-${Date.now()}`,
      title: `${doc.title} (Cópia)`,
      updatedAt: 'Agora mesmo',
    };

    setDocuments((prev) => [dupDoc, ...prev]);
  };

  const handleDeleteDocument = (docId: string) => {
    setDocuments((prev) => prev.filter((d) => d.id !== docId));
  };

  const handleRenameDocument = (docId: string, newTitle: string) => {
    setDocuments((prev) =>
      prev.map((d) => (d.id === docId ? { ...d, title: newTitle, updatedAt: 'Agora mesmo' } : d))
    );
  };

  const handleSelectTemplate = (templateId?: string) => {
    const template = SAMPLE_TEMPLATES.find((t) => t.id === templateId);
    if (template) {
      handleCreateNewDocument(template.title, template.applicableNorms[0], template.category);
    } else {
      handleCreateNewDocument('Novo Trabalho Acadêmico', selectedNorm, 'monografia');
    }
  };

  const handleExploreTemplates = (institutionFilter?: string) => {
    if (institutionFilter) {
      setTemplateInstitutionFilter(institutionFilter);
    } else {
      setTemplateInstitutionFilter('');
    }
    setCurrentView('templates');
  };

  // Handle adding new user reviews
  const handleAddReview = (newRev: Omit<UserReview, 'id' | 'date'>) => {
    const reviewToAdd: UserReview = {
      ...newRev,
      id: `rev-${Date.now()}`,
      date: 'Agora mesmo',
    };
    setReviews((prev) => [reviewToAdd, ...prev]);
  };

  // Handle panic button (Restauro de Estilos)
  const handlePanicButton = () => {
    setPanicToast(
      `🆘 Botão Pânico Ativado! Folha de estilos re-aplicada segundo as regras oficiais da norma ${selectedNorm}. Named Ranges verificados. Seus textos novos foram preservados.`
    );
    setTimeout(() => {
      setPanicToast(null);
    }, 6000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 flex flex-col w-full max-w-full overflow-x-hidden">
      
      {/* Global Navigation Header */}
      <Header
        currentView={currentView}
        setCurrentView={setCurrentView}
        selectedCountry={selectedCountry}
        setSelectedCountry={(c) => {
          setSelectedCountry(c);
          setSelectedNorm(REGIONAL_CONFIGS[c].defaultNorm);
        }}
        selectedNorm={selectedNorm}
        setSelectedNorm={setSelectedNorm}
        isFocusMode={isFocusMode}
        setIsFocusMode={setIsFocusMode}
        onOpenExportModal={() => setIsExportOpen(true)}
        onOpenPanicButton={handlePanicButton}
        onToggleLeftSidebarMobile={() => setLeftSidebarMobileOpen((prev) => !prev)}
        onToggleRightSidebarMobile={() => setRightSidebarMobileOpen((prev) => !prev)}
        onOpenAuthModal={() => setIsAuthOpen(true)}
        currentUser={currentUser}
      />

      {/* Main View Router */}
      <div className="flex-1">
        {currentView === 'home' && (
          <HomeView
            onStartNewDocument={handleSelectTemplate}
            onExploreTemplates={handleExploreTemplates}
            onGoToMyDocs={() => setCurrentView('my-docs')}
            selectedCountry={selectedCountry}
            setSelectedCountry={(c) => {
              setSelectedCountry(c);
              setSelectedNorm(REGIONAL_CONFIGS[c].defaultNorm);
            }}
            reviews={reviews}
            onAddReview={handleAddReview}
            userDocuments={documents}
            onOpenDocument={handleOpenDocument}
          />
        )}

        {currentView === 'my-docs' && (
          <MyDocumentsView
            documents={documents}
            onOpenDocument={handleOpenDocument}
            onCreateNewDocument={handleCreateNewDocument}
            onDuplicateDocument={handleDuplicateDocument}
            onDeleteDocument={handleDeleteDocument}
            onRenameDocument={handleRenameDocument}
            onExploreTemplates={() => handleExploreTemplates()}
            onOpenExportModal={(docId) => {
              setActiveDocumentId(docId);
              setIsExportOpen(true);
            }}
            selectedCountry={selectedCountry}
          />
        )}

        {currentView === 'templates' && (
          <TemplateCatalogView
            onSelectTemplate={handleSelectTemplate}
            selectedCountry={selectedCountry}
            setSelectedCountry={(c) => {
              setSelectedCountry(c);
              setSelectedNorm(REGIONAL_CONFIGS[c].defaultNorm);
            }}
            initialInstitutionSearch={templateInstitutionFilter}
            templates={academicTemplates}
          />
        )}

        {currentView === 'editor' && (
          <EditorView
            norm={selectedNorm}
            country={selectedCountry}
            isFocusMode={isFocusMode}
            setIsFocusMode={setIsFocusMode}
            onOpenOcrModal={() => setIsOcrOpen(true)}
            onOpenThesisDefenseModal={() => setIsThesisDefenseOpen(true)}
            onOpenExportModal={() => setIsExportOpen(true)}
            onOpenPanicButton={handlePanicButton}
            onOpenCheckoutModal={() => setIsCheckoutOpen(true)}
            leftSidebarMobileOpen={leftSidebarMobileOpen}
            setLeftSidebarMobileOpen={setLeftSidebarMobileOpen}
            rightSidebarMobileOpen={rightSidebarMobileOpen}
            setRightSidebarMobileOpen={setRightSidebarMobileOpen}
            documentTitle={activeDoc.title}
          />
        )}

        {currentView === 'admin' && (
          <AdminDashboard
            metrics={ecosystemMetrics}
            proofs={paymentProofs}
            users={registeredUsers}
            blacklist={blacklistedEntries}
            liveAlerts={liveSystemAlerts}
            config={globalConfigs}
            templates={academicTemplates}
            onApproveProof={(proofId) => {
              setPaymentProofs((prev) =>
                prev.map((p) => (p.id === proofId ? { ...p, status: 'approved' } : p))
              );
            }}
            onRequestResubmit={(proofId, notes) => {
              setPaymentProofs((prev) =>
                prev.map((p) => (p.id === proofId ? { ...p, status: 'resubmit_requested', adminNotes: notes } : p))
              );
            }}
            onExecuteFullBan={(id, reason) => {
              setRegisteredUsers((prev) =>
                prev.map((u) => (u.id === id ? { ...u, isBanned: true, banReason: reason } : u))
              );
            }}
            onUpdateUserTrustScore={(userId, score, isPro) => {
              setRegisteredUsers((prev) =>
                prev.map((u) => (u.id === userId ? { ...u, trustScore: score, accessStatus: isPro ? 'active_pro' : 'pending_boa_fe' } : u))
              );
            }}
            onRemoveBlacklistItem={(id) => {
              setBlacklistedEntries((prev) => prev.filter((b) => b.id !== id));
            }}
            onAddBlacklistItem={(item) => {
              setBlacklistedEntries((prev) => [
                { ...item, id: `blk-${Date.now()}`, addedAt: new Date().toLocaleString() },
                ...prev,
              ]);
            }}
            onUpdateConfig={(newCfg) => setGlobalConfigs(newCfg)}
            onAddTemplate={handleAddTemplate}
            onDeleteTemplate={handleDeleteTemplate}
            onCloseAdmin={() => setCurrentView('home')}
          />
        )}
      </div>

      {currentView !== 'editor' && currentView !== 'admin' && (
        <Footer
          selectedCountry={selectedCountry}
          onSelectCountry={setSelectedCountry}
          onNavigate={setCurrentView}
        />
      )}

      {/* Botão Pânico Restauro Toast Notification */}
      {panicToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl border border-rose-500/50 flex items-center space-x-3 max-w-lg animate-in slide-in-from-bottom duration-300">
          <AlertTriangle className="w-6 h-6 text-rose-400 flex-shrink-0" />
          <p className="text-xs leading-snug">{panicToast}</p>
          <button
            onClick={() => setPanicToast(null)}
            className="p-1 text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Modals */}
      <OcrCameraModal
        isOpen={isOcrOpen}
        onClose={() => setIsOcrOpen(false)}
        norm={selectedNorm}
        onAddReference={() => {
          // Reference added feedback
        }}
      />

      <ThesisDefenseModal
        isOpen={isThesisDefenseOpen}
        onClose={() => setIsThesisDefenseOpen(false)}
        documentTitle={activeDoc.title}
        norm={selectedNorm}
        country={selectedCountry}
      />

      <ExportModal
        isOpen={isExportOpen}
        onClose={() => setIsExportOpen(false)}
        documentTitle={activeDoc.title}
        norm={selectedNorm}
        country={selectedCountry}
        chapters={activeDoc.chapters}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        countryCode={selectedCountry}
        onProofSubmitted={(newProof) => {
          setPaymentProofs((prev) => [newProof, ...prev]);
        }}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        selectedCountry={selectedCountry}
        onSelectCountry={setSelectedCountry}
        onSuccessLogin={(userData) => {
          setCurrentUser({
            name: userData.name,
            email: userData.email,
            institution: userData.institution,
            countryCode: selectedCountry,
          });
        }}
      />

    </div>
  );
}
