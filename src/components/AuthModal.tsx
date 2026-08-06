import React, { useState, useEffect } from 'react';
import { X, Lock, Mail, User, BookOpen, CheckCircle, Sparkles } from 'lucide-react';
import { CountryCode } from '../types';
import { REGIONAL_CONFIGS } from '../data/normsAndTemplates';
import { getTranslation } from '../lib/translations';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCountry: CountryCode;
  onSelectCountry?: (code: CountryCode) => void;
  onSuccessLogin?: (user: { name: string; email: string; institution: string }) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  selectedCountry,
  onSelectCountry,
  onSuccessLogin,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [institution, setInstitution] = useState('');
  const [country, setCountry] = useState<CountryCode>(selectedCountry);
  const [isLoading, setIsLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    setCountry(selectedCountry);
  }, [selectedCountry]);

  if (!isOpen) return null;

  const currentConfig = REGIONAL_CONFIGS[country] || REGIONAL_CONFIGS.BR;
  const t = getTranslation(country);

  const handleCountryChange = (newCode: CountryCode) => {
    setCountry(newCode);
    if (onSelectCountry) {
      onSelectCountry(newCode);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    setTimeout(() => {
      setIsLoading(false);
      setSuccessMsg(
        mode === 'register'
          ? t.authSuccessRegister
          : t.authSuccessLogin
      );

      if (onSuccessLogin) {
        onSuccessLogin({
          name: name || 'Estudante Acadêmico',
          email: email || 'estudante@universidade.edu',
          institution: institution || currentConfig.name + ' Univ',
        });
      }

      setTimeout(() => {
        setSuccessMsg('');
        onClose();
      }, 1500);
    }, 800);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-slate-950 rounded-3xl max-w-md w-full shadow-2xl border border-slate-800/90 overflow-hidden my-8 animate-in fade-in duration-200 cursor-default text-white relative"
      >
        {/* Glow Effects */}
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />
        
        {/* Header */}
        <div className="bg-slate-900/90 p-6 relative border-b border-slate-800">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <span>{t.authAcademicPortal}</span>
          </div>

          <h2 className="text-xl font-black text-white">
            {mode === 'register' ? t.authCreateAccount : t.authAccessAccount}
          </h2>
          <p className="text-xs text-slate-400 mt-1 leading-relaxed">
            {mode === 'register' ? t.authRegisterSub : t.authLoginSub}
          </p>

          {/* Tab Switcher with Menu Focus Hover Effect */}
          <div className="mt-4 grid grid-cols-2 p-1 bg-slate-950 border border-slate-800 rounded-xl group/authtabs">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2 rounded-lg text-xs font-extrabold transition-all duration-200 cursor-pointer ${
                mode === 'login'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-950/50'
                  : 'text-slate-400 group-hover/authtabs:opacity-60 hover:!opacity-100 hover:text-white'
              }`}
            >
              {t.navLogin}
            </button>
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`py-2 rounded-lg text-xs font-extrabold transition-all duration-200 cursor-pointer ${
                mode === 'register'
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-950/50'
                  : 'text-slate-400 group-hover/authtabs:opacity-60 hover:!opacity-100 hover:text-white'
              }`}
            >
              {t.registerTitle}
            </button>
          </div>
        </div>

        {/* Form Body */}
        <div className="p-6 relative z-10">
          {successMsg ? (
            <div className="p-5 bg-emerald-950/80 border border-emerald-700/80 rounded-2xl text-center space-y-2 shadow-xl">
              <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto" />
              <p className="text-xs font-bold text-emerald-200">{successMsg}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    {t.fullNameLabel}:
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex: Jean-Paul Mabiala / Maria Silva"
                      className="w-full pl-9 pr-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-semibold text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:outline-none"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {t.authEmailInst}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="seu.nome@universidade.edu"
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-semibold text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  {t.passwordLabel}:
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-3 text-slate-500" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-semibold text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:outline-none"
                  />
                </div>
              </div>

              {mode === 'register' && (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {t.universityLabel}:
                    </label>
                    <input
                      type="text"
                      value={institution}
                      onChange={(e) => setInstitution(e.target.value)}
                      placeholder="Ex: UNIKIN, UMNG, UEM, UAN, USP..."
                      className="w-full px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-semibold text-white placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">
                      {t.authCountryNormLabel}
                    </label>
                    <select
                      value={country}
                      onChange={(e) => handleCountryChange(e.target.value as CountryCode)}
                      className="w-full px-3 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-bold text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent focus:outline-none cursor-pointer"
                    >
                      {Object.values(REGIONAL_CONFIGS).map((cfg) => (
                        <option key={cfg.code} value={cfg.code}>
                          {cfg.flag} {cfg.name} ({cfg.defaultNorm})
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500 hover:from-blue-500 hover:to-emerald-400 text-white font-black text-xs rounded-xl shadow-xl shadow-blue-950/50 flex items-center justify-center space-x-2 transition-all mt-6 active:scale-95 cursor-pointer"
              >
                {isLoading ? (
                  <span>{t.authProcessing}</span>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>{mode === 'register' ? t.registerTitle : t.navLogin}</span>
                  </>
                )}
              </button>

            </form>
          )}

          {/* Footer toggle mode */}
          <div className="mt-6 pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
            {mode === 'register' ? (
              <p>
                {t.authAlreadyAccount}{' '}
                <button
                  onClick={() => setMode('login')}
                  className="font-bold text-emerald-400 hover:underline cursor-pointer"
                >
                  {t.authDoLogin}
                </button>
              </p>
            ) : (
              <p>
                {t.authDontAccount}{' '}
                <button
                  onClick={() => setMode('register')}
                  className="font-bold text-emerald-400 hover:underline cursor-pointer"
                >
                  {t.authRegisterFree}
                </button>
              </p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
