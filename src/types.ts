export type CountryCode = 'BR' | 'CD' | 'CG' | 'GA' | 'MZ' | 'AO' | 'GQ' | 'CM';

export interface RegionalConfig {
  code: CountryCode;
  name: string;
  flag: string;
  currency: string;
  currencySymbol: string;
  pricePerMonth: string;
  defaultNorm: string;
  norms: string[];
  paymentMethods: PaymentMethod[];
  officialLanguage: string;
}

export interface UserReview {
  id: string;
  authorName: string;
  role: string;
  institution: string;
  countryCode: CountryCode;
  rating: number; // 1 to 5
  comment: string;
  date: string;
  verifiedStudent?: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  institution: string;
  countryCode: CountryCode;
  isPro: boolean;
  avatarUrl?: string;
  savedDocsCount: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'pix' | 'mobile_money' | 'bank_transfer';
  icon: string;
  providerName: string;
}

export interface ChapterItem {
  id: string;
  title: string;
  type: 'pre' | 'text' | 'post';
  content: string;
  isLocked?: boolean;
  status?: 'draft' | 'review' | 'done';
  subsections?: ChapterItem[];
}

export type Chapter = ChapterItem;

export interface AdvisorAlert {
  id: string;
  paragraphIndex: number;
  type: 'dogmatic_statement' | 'missing_citation' | 'informal_tone' | 'methodology_gap';
  severity: 'high' | 'medium' | 'info';
  excerpt: string;
  issue: string;
  suggestion: string;
}

export interface AcademicTemplate {
  id: string;
  title: string;
  category: 'monografia' | 'artigo' | 'tese' | 'projeto' | 'relatorio';
  institution?: string;
  institutionName?: string;
  description: string;
  applicableNorms: string[];
  supportedCountries: CountryCode[];
  pageEstimate: string;
  badge: string;
  sections: {
    title: string;
    type: 'pre' | 'text' | 'post';
    previewSnippet: string;
  }[];
}

export interface DefenseQuestion {
  id: number;
  category: string;
  question: string;
  contextHint: string;
}

export interface JuryFeedback {
  score: number;
  juryFeedback: string;
  strengths: string[];
  improvements: string[];
  nextQuestion?: string;
}

export interface CitationReference {
  id: string;
  authors: string[];
  title: string;
  subtitle?: string;
  publisher: string;
  year: string;
  city: string;
  edition?: string;
  formattedText: string;
}

export interface InstitutionalConfig {
  institutionName: string;
  facultyName: string;
  departmentName: string;
  courseName: string;
  fieldArea: 'exactas' | 'humanas' | 'saude' | 'biologicas' | 'sociais';
  
  // Cover styling & colors
  coverTheme: 'classic_white' | 'navy_gold' | 'maroon_gold' | 'emerald_gold' | 'black_gold' | 'royal_silver';
  coverTextColor: string;
  logoPosition: 'top_center' | 'top_left' | 'top_right' | 'none';
  logoUrl?: string;
  
  // Author & Tutor positions
  authorPosition: 'top_below_logo' | 'center_above_title' | 'below_title';
  authorName: string;
  tutorPosition: 'right_box_middle' | 'bottom_left' | 'bottom_right' | 'below_author';
  tutorName: string;
  tutorRole: string; // e.g. "Orientador: Prof. Dr.", "Tutor: Lic."
  coTutorName?: string;
  
  // Title formatting
  titleStyle: 'uppercase_bold' | 'title_case' | 'uppercase_regular';
  subtitleStyle: 'italic_below' | 'regular_below' | 'lowercase_bold';
  
  // Footer & Location
  city: string;
  countryName: string;
  year: string;
  
  // Visual Cover Layout & Regional Frames (Adaptabilidade Regional e Capas Exatas Universais)
  ministryHeader?: string; // e.g. "RÉPUBLIQUE DÉMOCRATIQUE DU CONGO\nMINISTÈRE DE L'ENSEIGNEMENT SUPÉRIEUR ET UNIVERSITAIRE"
  borderStyle?: 'none' | 'full_frame' | 'double_frame' | 'vertical_left_line' | 'top_bottom_rules' | 'ornamental_border' | 'tribal_border';
  titleBoxStyle?: 'none' | 'rounded_box' | 'scroll_banner' | 'shaded_card';
  academicYearRibbon?: boolean; // Formata "Année Académique: 2024-2025" no estilo Fita / Ribbon com bandeiras
  registrationNumber?: string; // e.g. "No. Registo: ____"
  studentIdNumber?: string; // e.g. "24313 - NILDO DA PIEDADE CAMASSA"
  workTypeLabel?: string; // e.g. "Trabalho Individual de Metodologia de Investigação Científica"
  groupMembers?: string; // e.g. "- Joelson Fernandes Nº 31386\n- Ulisses Vanda Nº 31233"
  periodAndShift?: string; // e.g. "Período: Pós-Laboral | Turma: 2024-2025"
  signatureLine?: boolean; // Renders signature line for "Docente" or "Orientador"

  // Typographic & Layout Rules
  fontFamily: 'Times New Roman' | 'Arial' | 'Merriweather' | 'Calibri';
  lineSpacing: '1.5' | '2.0' | '1.15';
  paragraphIndent: '1.25cm' | '1.5cm' | '2.0cm' | '0cm';
  pageNumberPosition: 'top_right' | 'bottom_center' | 'bottom_right' | 'hide_pre_textual';
}

export interface UserDocument {
  id: string;
  title: string;
  institution: string;
  norm: string;
  countryCode: CountryCode;
  category: 'monografia' | 'artigo' | 'tese' | 'projeto' | 'relatorio';
  updatedAt: string;
  status: 'draft' | 'review' | 'done';
  wordCount: number;
  complianceScore: number;
  chapters: ChapterItem[];
  templateId?: string;
  institutionalConfig?: InstitutionalConfig;
}

// ==========================================
// PAINEL DE CONTROLO CENTRAL & ANTIFRAUDE
// ==========================================

export type ProofStatus = 'pending' | 'approved' | 'rejected' | 'resubmit_requested' | 'banned';
export type ConfidenceLevel = 'green' | 'yellow' | 'red';
export type GrantLevel = 'pro_full' | 'pro_watermarked' | 'held';

export interface OcrExtractedData {
  transactionCode: string;
  date: string;
  amountExtracted: number;
  currency: string;
  payerName: string;
  provider: string; // e.g. MTN MoMo, Airtel Money, M-Pesa, PIX
  destinationIbanOrNumber: string;
  fileHash?: string;
  isDuplicateHash: boolean;
  isTamperedDetected: boolean;
  rawText?: string;
  aiNotes?: string;
}

export interface PaymentProofItem {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  deviceFingerprint: string;
  ipAddress: string;
  countryCode: CountryCode;
  paymentMethod: string; // e.g., 'MTN Mobile Money', 'PIX', 'M-Pesa'
  proofType: 'file' | 'sms_code' | 'bank_transfer' | 'ussd_push';
  proofUrlOrContent: string; // Base64 image, PDF text or SMS Code string
  proofFileName?: string;
  amount: number;
  currency: string;
  submittedAt: string;
  
  status: ProofStatus;
  confidenceLevel: ConfidenceLevel;
  trustScore: number; // 0 to 100
  grantLevel: GrantLevel;
  
  ocrExtracted: OcrExtractedData;
  auditNotes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
}

export interface EcosystemUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  countryCode: CountryCode;
  institution: string;
  trustScore: number; // 0 - 100
  status: 'verified' | 'pending_verification' | 'under_audit' | 'banned';
  isPro: boolean;
  grantLevel: GrantLevel;
  deviceFingerprint: string;
  ipAddress: string;
  documentsGenerated: number;
  paymentsCount: number;
  createdAt: string;
  lastActive: string;
  banReason?: string;
}

export interface BlacklistItem {
  id: string;
  type: 'ip' | 'device_fingerprint' | 'phone' | 'export_link';
  value: string;
  reason: string;
  linkedUserId?: string;
  linkedUserName?: string;
  bannedAt: string;
  bannedBy: string;
  active: boolean;
}

export interface LiveFraudAlert {
  id: string;
  timestamp: string;
  type: 'duplicate_hash' | 'tampered_image' | 'blacklisted_phone' | 'device_reused' | 'invalid_amount';
  severity: 'high' | 'critical' | 'medium';
  userName: string;
  userPhone: string;
  details: string;
  proofId?: string;
}

export interface EcosystemMetrics {
  activeUsersToday: number;
  todaySalesUsd: number;
  todaySalesLocal: string;
  pendingAuditsCount: number;
  highRiskSuspectsCount: number;
  approvalRatePercent: number;
  fraudRatePercent: number;
  totalBannedUsers: number;
  edgeWorkerLatencyMs: number;
  databaseStatus: 'healthy' | 'degraded';
}

export interface PaymentAccountConfig {
  countryCode: CountryCode;
  provider: string; // e.g., MTN MoMo, Airtel, Orange, M-Pesa, PIX
  accountName: string;
  numberOrIban: string;
  instructions: string;
  active: boolean;
}

export interface GlobalEcosystemConfig {
  autoApproveConfidenceMin: number; // e.g. 85
  autoHoldConfidenceMin: number; // e.g. 50
  autoBanOnFraudDetected: boolean;
  watermarkUnverifiedExports: boolean;
  resubmitTimeoutHours: number; // 2 hours
  paymentAccounts: PaymentAccountConfig[];
  aiSensitivity: 'low' | 'balanced' | 'strict';
}


