import React, { useState } from 'react';
import { UserDocument, CountryCode } from '../types';
import { REGIONAL_CONFIGS } from '../data/normsAndTemplates';
import { getTranslation } from '../lib/translations';
import {
  FileText,
  Search,
  Plus,
  Sparkles,
  Download,
  Copy,
  Trash2,
  Edit3,
  CheckCircle2,
  Clock,
  BookOpen,
  Filter,
  Layers,
  ArrowRight,
  ShieldCheck,
  Eye,
  RefreshCw,
  MoreVertical,
  X,
  Building2,
  FolderPlus,
  Check,
} from 'lucide-react';

interface MyDocumentsViewProps {
  documents: UserDocument[];
  onOpenDocument: (docId: string) => void;
  onCreateNewDocument: (title: string, norm: string, category: UserDocument['category']) => void;
  onDuplicateDocument: (docId: string) => void;
  onDeleteDocument: (docId: string) => void;
  onRenameDocument: (docId: string, newTitle: string) => void;
  onUpdateDocument?: (docId: string, updates: Partial<UserDocument>) => void;
  onExploreTemplates: () => void;
  onOpenExportModal: (docId: string) => void;
  selectedCountry: CountryCode;
}

export const MyDocumentsView: React.FC<MyDocumentsViewProps> = ({
  documents,
  onOpenDocument,
  onCreateNewDocument,
  onDuplicateDocument,
  onDeleteDocument,
  onRenameDocument,
  onUpdateDocument,
  onExploreTemplates,
  onOpenExportModal,
  selectedCountry,
}) => {
  const currentConfig = REGIONAL_CONFIGS[selectedCountry] || REGIONAL_CONFIGS.BR;
  const t = getTranslation(selectedCountry);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'draft' | 'review' | 'done'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Modals inside MyDocuments
  const [isNewDocModalOpen, setIsNewDocModalOpen] = useState(false);
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocNorm, setNewDocNorm] = useState(currentConfig.defaultNorm);
  const [newDocCategory, setNewDocCategory] = useState<UserDocument['category']>('monografia');

  // Full Edit Metadata Modal state
  const [editingDoc, setEditingDoc] = useState<UserDocument | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editInstitution, setEditInstitution] = useState('');
  const [editNorm, setEditNorm] = useState('');
  const [editCategory, setEditCategory] = useState<UserDocument['category']>('monografia');
  const [editStatus, setEditStatus] = useState<'draft' | 'review' | 'done'>('draft');

  // Deletion Confirm Modal State
  const [deletingDoc, setDeletingDoc] = useState<UserDocument | null>(null);

  // Filtering documents
  const filteredDocs = documents.filter((doc) => {
    const matchesSearch =
      doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.norm.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || doc.status === selectedStatus;
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocTitle.trim()) return;
    onCreateNewDocument(newDocTitle.trim(), newDocNorm, newDocCategory);
    setNewDocTitle('');
    setIsNewDocModalOpen(false);
  };

  const handleUpdateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingDoc && editTitle.trim()) {
      if (onUpdateDocument) {
        onUpdateDocument(editingDoc.id, {
          title: editTitle.trim(),
          institution: editInstitution.trim() || editingDoc.institution,
          norm: editNorm || editingDoc.norm,
          category: editCategory,
          status: editStatus,
        });
      } else {
        onRenameDocument(editingDoc.id, editTitle.trim());
      }
      setEditingDoc(null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-24 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Header Banner */}
      <div className="relative py-12 sm:py-16 border-b border-slate-800/80 overflow-hidden">
        
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            <div className="max-w-3xl">
              <div className="inline-flex items-center space-x-2 bg-emerald-950/80 border border-emerald-700/60 px-3.5 py-1.5 rounded-full text-xs font-extrabold text-emerald-300 mb-4 shadow-sm">
                <FileText className="w-4 h-4 text-emerald-400" />
                <span>{t.navMyDocs} — Espaço de Trabalho Acadêmico</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                Meus Trabalhos Acadêmicos
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-3 font-normal leading-relaxed">
                Gerencie seus rascunhos, monografias, dissertações e artigos científicos. Sincronização em tempo real com Google Drive e persistência offline.
              </p>
            </div>

            {/* Top Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={onExploreTemplates}
                className="px-4 py-3 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 rounded-2xl text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer shadow-lg"
              >
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>Catálogo de Modelos</span>
              </button>

              <button
                onClick={() => setIsNewDocModalOpen(true)}
                className="px-5 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-2xl text-xs font-extrabold flex items-center space-x-2 shadow-xl shadow-emerald-950/50 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Criar Novo Trabalho</span>
              </button>
            </div>

          </div>

          {/* Quick Stats Summary Bar */}
          <div className="mt-10 pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-slate-900/90 border border-slate-800/90 rounded-2xl p-4 flex items-center space-x-3.5 shadow-xl">
              <div className="w-11 h-11 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-black text-xl border border-blue-500/30">
                {documents.length}
              </div>
              <div>
                <p className="text-xs font-bold text-white">Total de Trabalhos</p>
                <p className="text-[11px] text-slate-400">Armazenamento Ativo</p>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800/90 rounded-2xl p-4 flex items-center space-x-3.5 shadow-xl">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-extrabold text-2xl border border-emerald-500/30">
                {currentConfig.flag}
              </div>
              <div>
                <p className="text-xs font-bold text-white">{currentConfig.name}</p>
                <p className="text-[11px] text-emerald-400 font-mono font-bold truncate">{currentConfig.defaultNorm}</p>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800/90 rounded-2xl p-4 flex items-center space-x-3.5 shadow-xl">
              <div className="w-11 h-11 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold border border-amber-500/30">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Google Drive API</p>
                <p className="text-[11px] text-slate-400">Sync Offline-First</p>
              </div>
            </div>

            <div className="bg-slate-900/90 border border-slate-800/90 rounded-2xl p-4 flex items-center space-x-3.5 shadow-xl">
              <div className="w-11 h-11 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold border border-purple-500/30">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Worconsince Advisor</p>
                <p className="text-[11px] text-purple-300">Rigor Científico Ativo</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        
        {/* Search & Filter Control Box */}
        <div className="bg-slate-900/90 border border-slate-800/90 rounded-3xl p-5 shadow-2xl space-y-4 mb-8">
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-xs font-extrabold text-emerald-400 uppercase tracking-wider">
              <Filter className="w-4 h-4 text-emerald-400" />
              <span>Filtrar Meus Trabalhos</span>
            </div>
            
            <span className="text-xs text-slate-400 font-mono">
              {filteredDocs.length} de {documents.length} trabalho(s)
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            
            {/* Search Field */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 text-slate-500" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Pesquisar por título do trabalho, universidade, norma ou palavra-chave..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs font-semibold text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none transition-all"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Filters Group */}
            <div className="flex flex-wrap items-center gap-2">
              
              {/* Status Filter Pills */}
              <div className="flex items-center space-x-1 bg-slate-950 border border-slate-800 p-1 rounded-xl">
                {[
                  { id: 'all', label: 'Todos' },
                  { id: 'draft', label: 'Rascunhos' },
                  { id: 'review', label: 'Revisão' },
                  { id: 'done', label: 'Concluídos' },
                ].map((st) => (
                  <button
                    key={st.id}
                    onClick={() => setSelectedStatus(st.id as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      selectedStatus === st.id
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/50'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>

              {/* Category Dropdown */}
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs font-bold text-slate-200 rounded-xl px-3 py-2.5 focus:border-emerald-500 focus:outline-none cursor-pointer"
              >
                <option value="all">Todas as Categorias</option>
                <option value="monografia">Monografia / TCC</option>
                <option value="artigo">Artigo Científico</option>
                <option value="tese">Tese / Dissertação</option>
                <option value="projeto">Projeto de Pesquisa</option>
                <option value="relatorio">Relatório de Estágio</option>
              </select>

            </div>

          </div>

        </div>

        {/* Documents Grid */}
        {filteredDocs.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocs.map((doc) => {
              const totalWords = doc.chapters.reduce((acc, ch) => {
                const plainText = ch.content.replace(/<[^>]+>/g, '');
                return acc + (plainText.match(/\S+/g)?.length || 0);
              }, 0);

              return (
                <div
                  key={doc.id}
                  className="bg-slate-900/90 border border-slate-800/90 rounded-3xl p-6 shadow-xl hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-950/40 transition-all duration-300 flex flex-col justify-between overflow-hidden group relative"
                >
                  
                  {/* Card Header & Metadata */}
                  <div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-1.5">
                        <span className="text-[10px] font-extrabold uppercase bg-emerald-950 text-emerald-300 px-2.5 py-0.5 rounded-full border border-emerald-800/80">
                          {doc.category}
                        </span>
                        <span className="text-[10px] font-mono text-blue-400 font-bold bg-blue-950/80 px-2 py-0.5 rounded-lg border border-blue-800/60">
                          {doc.norm}
                        </span>
                      </div>

                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                        doc.status === 'done'
                          ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                          : doc.status === 'review'
                          ? 'bg-amber-950 text-amber-300 border-amber-800'
                          : 'bg-slate-950 text-slate-400 border-slate-800'
                      }`}>
                        {doc.status === 'done' ? '✓ Concluído' : doc.status === 'review' ? '🔵 Em Revisão' : '🟡 Rascunho'}
                      </span>
                    </div>

                    <h3
                      onClick={() => onOpenDocument(doc.id)}
                      className="font-black text-white text-lg group-hover:text-emerald-300 transition-colors cursor-pointer line-clamp-2 leading-snug mt-2"
                    >
                      {doc.title}
                    </h3>

                    <p className="text-xs text-slate-400 mt-2 flex items-center space-x-1.5 font-medium">
                      <Building2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                      <span className="truncate">{doc.institution || 'Universidade Geral'}</span>
                    </p>

                    {/* Progress & Norm Compliance Indicator */}
                    <div className="mt-4 bg-slate-950 p-3.5 rounded-2xl border border-slate-800">
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="text-slate-400 font-medium text-[11px]">Rigor e Conformidade</span>
                        <span className="font-extrabold text-emerald-400 font-mono">
                          {doc.complianceScore}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                        <div
                          className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full"
                          style={{ width: `${doc.complianceScore}%` }}
                        />
                      </div>
                    </div>

                  </div>

                  {/* Card Meta stats */}
                  <div className="mt-5 pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between font-mono">
                    <span className="flex items-center space-x-1">
                      <FileText className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{totalWords || doc.wordCount} palavras</span>
                    </span>

                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>{doc.updatedAt}</span>
                    </span>
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    
                    <button
                      onClick={() => onOpenDocument(doc.id)}
                      className="flex-1 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-lg shadow-emerald-950/50 transition-all hover:scale-[1.02] cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      <span>Abrir no Editor</span>
                    </button>

                    <div className="flex items-center space-x-1">
                      
                      <button
                        onClick={() => onOpenExportModal(doc.id)}
                        className="p-2.5 bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl transition-colors cursor-pointer"
                        title="Exportar para Google Docs / PDF"
                      >
                        <Download className="w-4 h-4 text-emerald-400" />
                      </button>

                      <button
                        onClick={() => {
                          setEditingDoc(doc);
                          setEditTitle(doc.title);
                          setEditInstitution(doc.institution || '');
                          setEditNorm(doc.norm || currentConfig.defaultNorm);
                          setEditCategory(doc.category || 'monografia');
                          setEditStatus(doc.status || 'draft');
                        }}
                        className="p-2.5 bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl transition-colors cursor-pointer"
                        title="Editar Detalhes e Metadados do Trabalho"
                      >
                        <Edit3 className="w-4 h-4 text-blue-400" />
                      </button>

                      <button
                        onClick={() => onDuplicateDocument(doc.id)}
                        className="p-2.5 bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 rounded-xl transition-colors cursor-pointer"
                        title="Duplicar Trabalho"
                      >
                        <Copy className="w-4 h-4 text-purple-400" />
                      </button>

                      <button
                        onClick={() => setDeletingDoc(doc)}
                        className="p-2.5 bg-slate-950 hover:bg-rose-950/80 text-slate-400 hover:text-rose-300 border border-slate-800 hover:border-rose-900 rounded-xl transition-colors cursor-pointer"
                        title="Eliminar Trabalho"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                    </div>

                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-12 text-center shadow-xl max-w-xl mx-auto my-12">
            <div className="w-16 h-16 rounded-3xl bg-emerald-950/80 border border-emerald-800/80 text-emerald-400 flex items-center justify-center mx-auto mb-4">
              <FileText className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black text-white">
              Nenhum trabalho encontrado
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
              Não encontramos nenhum trabalho com os filtros selecionados. Comece um novo projeto em branco ou escolha um modelo pronto da sua universidade.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => setIsNewDocModalOpen(true)}
                className="w-full sm:w-auto px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs rounded-xl shadow-lg cursor-pointer"
              >
                Criar Novo Trabalho
              </button>
              <button
                onClick={onExploreTemplates}
                className="w-full sm:w-auto px-6 py-2.5 bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 font-bold text-xs rounded-xl transition-colors cursor-pointer"
              >
                Explorar Modelos
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Modal: Create New Document */}
      {isNewDocModalOpen && (
        <div
          onClick={() => setIsNewDocModalOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-950 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-800/90 cursor-default text-white relative overflow-hidden"
          >
            {/* Ambient background blur glow */}
            <div className="absolute -top-12 -right-12 w-40 h-40 bg-emerald-500/10 blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <FolderPlus className="w-5 h-5 text-emerald-400" />
                <h2 className="text-lg font-black text-white">
                  Criar Novo Trabalho Acadêmico
                </h2>
              </div>
              <button
                onClick={() => setIsNewDocModalOpen(false)}
                className="p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Inicie com a folha de estilos oficial formatada de acordo com as normas e padrões da sua universidade.
            </p>

            <form onSubmit={handleCreateSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Título do Trabalho: *
                </label>
                <input
                  type="text"
                  required
                  value={newDocTitle}
                  onChange={(e) => setNewDocTitle(e.target.value)}
                  placeholder="Ex: A Influência da Inteligência Artificial na Educação..."
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-semibold text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Categoria do Documento:
                </label>
                <select
                  value={newDocCategory}
                  onChange={(e) => setNewDocCategory(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-white focus:border-emerald-500 focus:outline-none cursor-pointer"
                >
                  <option value="monografia">Monografia / TCC</option>
                  <option value="artigo">Artigo Científico</option>
                  <option value="tese">Tese / Dissertação</option>
                  <option value="projeto">Projeto de Pesquisa</option>
                  <option value="relatorio">Relatório de Estágio</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Norma Acadêmica Aplicada:
                </label>
                <select
                  value={newDocNorm}
                  onChange={(e) => setNewDocNorm(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-emerald-400 focus:border-emerald-500 focus:outline-none cursor-pointer"
                >
                  {currentConfig.norms.map((norm) => (
                    <option key={norm} value={norm}>
                      {norm}
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-4 flex items-center justify-end space-x-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsNewDocModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-extrabold shadow-lg shadow-emerald-950/50 transition-all cursor-pointer"
                >
                  Criar e Abrir no Editor
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* Modal: Edit Document Metadata */}
      {editingDoc && (
        <div
          onClick={() => setEditingDoc(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-950 rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-800/90 cursor-default text-white relative overflow-hidden"
          >
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
              <h2 className="text-lg font-black text-white flex items-center space-x-2">
                <Edit3 className="w-5 h-5 text-blue-400" />
                <span>Atualizar Informações do Trabalho</span>
              </h2>
              <button
                onClick={() => setEditingDoc(null)}
                className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="space-y-4">
              {/* Título */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Título do Trabalho: *
                </label>
                <input
                  type="text"
                  required
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-semibold text-white focus:border-emerald-500 focus:outline-none"
                />
              </div>

              {/* Instituição */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Instituição / Universidade:
                </label>
                <input
                  type="text"
                  value={editInstitution}
                  onChange={(e) => setEditInstitution(e.target.value)}
                  placeholder="Ex: Université de Kinshasa (UNIKIN), UMNG, UEM, USP..."
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-semibold text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Categoria */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Tipo de Documento:
                  </label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-white focus:border-emerald-500 focus:outline-none cursor-pointer"
                  >
                    <option value="monografia">Monografia / TCC</option>
                    <option value="artigo">Artigo Científico</option>
                    <option value="tese">Tese / Dissertação</option>
                    <option value="projeto">Projeto de Pesquisa</option>
                    <option value="relatorio">Relatório de Estágio</option>
                  </select>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Status Atual:
                  </label>
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-white focus:border-emerald-500 focus:outline-none cursor-pointer"
                  >
                    <option value="draft">Em Rascunho 🟡</option>
                    <option value="review">Em Revisão / Orientação 🔵</option>
                    <option value="done">Concluído / Pronto 🟢</option>
                  </select>
                </div>
              </div>

              {/* Norma */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Norma Acadêmica Aplicada:
                </label>
                <select
                  value={editNorm}
                  onChange={(e) => setEditNorm(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-emerald-400 focus:border-emerald-500 focus:outline-none cursor-pointer"
                >
                  {currentConfig.norms.map((norm) => (
                    <option key={norm} value={norm}>
                      {norm}
                    </option>
                  ))}
                  <option value="UNIKIN (Kinshasa)">UNIKIN (Kinshasa)</option>
                  <option value="UMNG (Marien Ngouabi)">UMNG (Marien Ngouabi)</option>
                  <option value="UOB (Omar Bongo)">UOB (Omar Bongo)</option>
                  <option value="UEM (Eduardo Mondlane)">UEM (Eduardo Mondlane)</option>
                  <option value="ABNT NBR 14724">ABNT NBR 14724</option>
                  <option value="Norme CAMES">Norme CAMES</option>
                </select>
              </div>

              <div className="pt-4 flex items-center justify-end space-x-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingDoc(null)}
                  className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-extrabold shadow-lg shadow-emerald-950/50 transition-all cursor-pointer"
                >
                  Salvar Atualizações
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Delete Confirmation */}
      {deletingDoc && (
        <div
          onClick={() => setDeletingDoc(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-950 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-800/90 cursor-default text-white relative overflow-hidden"
          >
            <div className="w-12 h-12 rounded-2xl bg-rose-950 border border-rose-800 text-rose-400 flex items-center justify-center mb-4">
              <Trash2 className="w-6 h-6" />
            </div>

            <h2 className="text-lg font-black text-white mb-2">
              Confirmar Exclusão de Trabalho
            </h2>

            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Tem certeza de que deseja eliminar o trabalho <strong className="text-white">"{deletingDoc.title}"</strong>? Esta ação removerá os capítulos e o progresso guardados.
            </p>

            <div className="flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={() => setDeletingDoc(null)}
                className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  onDeleteDocument(deletingDoc.id);
                  setDeletingDoc(null);
                }}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-extrabold shadow-lg shadow-rose-950/50 cursor-pointer"
              >
                Eliminar Definitivamente
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
