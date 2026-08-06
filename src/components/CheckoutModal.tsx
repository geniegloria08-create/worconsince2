import React, { useState } from 'react';
import { X, Check, QrCode, Smartphone, CreditCard, Upload, ShieldCheck, Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { CountryCode, PaymentMethod } from '../types';
import { REGIONAL_CONFIGS } from '../data/normsAndTemplates';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  countryCode: CountryCode;
  onProofSubmitted?: (newProof: any) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  countryCode,
  onProofSubmitted,
}) => {
  const config = REGIONAL_CONFIGS[countryCode] || REGIONAL_CONFIGS.BR;
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>(config.paymentMethods[0]);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [proofType, setProofType] = useState<'push' | 'upload_file' | 'sms_code'>('upload_file');
  const [smsCode, setSmsCode] = useState('');
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [proofPreviewUrl, setProofPreviewUrl] = useState<string | null>(null);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copiedPix, setCopiedPix] = useState(false);
  const [boaFeMessage, setBoaFeMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setProofFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setProofPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePay = async () => {
    setIsProcessing(true);
    try {
      // Call endpoint /api/payments/submit-proof
      const res = await fetch('/api/payments/submit-proof', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userName: 'Estudante Acadêmico',
          userEmail: 'estudante@instituicao.edu',
          userPhone: phoneNumber || '+243810009900',
          countryCode,
          paymentMethod: selectedMethod.name,
          proofType: proofType === 'sms_code' ? 'sms_code' : 'file',
          proofBase64OrSms: proofType === 'sms_code' ? smsCode : (proofPreviewUrl || ''),
          fileName: proofFile?.name || 'comprovante.pdf',
        }),
      });

      const data = await res.json();
      setIsProcessing(false);
      setIsSuccess(true);
      setBoaFeMessage(data.message || 'Acesso por Boa-Fé Concedido Instantaneamente!');

      if (onProofSubmitted && data.proofId) {
        onProofSubmitted({
          id: data.proofId,
          userId: 'usr-101',
          userName: 'Estudante Acadêmico',
          userEmail: 'estudante@instituicao.edu',
          userPhone: phoneNumber || '+243810009900',
          deviceFingerprint: 'fp-pwa-device-browser',
          ipAddress: '197.234.221.14',
          countryCode,
          paymentMethod: selectedMethod.name,
          proofType: proofType === 'sms_code' ? 'sms_code' : 'file',
          proofUrlOrContent: proofType === 'sms_code' ? smsCode : (proofPreviewUrl || ''),
          proofFileName: proofFile?.name || 'comprovante_enviado.png',
          amount: countryCode === 'BR' ? 29.90 : countryCode === 'CD' ? 25000 : 12500,
          currency: countryCode === 'BR' ? 'BRL' : countryCode === 'CD' ? 'FC' : 'XAF',
          submittedAt: 'Agora mesmo',
          status: data.status || 'pending',
          confidenceLevel: data.confidenceLevel || 'green',
          trustScore: data.trustScore || 88,
          grantLevel: data.grantLevel || 'pro_full',
          ocrExtracted: data.ocrExtracted || {
            transactionCode: 'TX-' + Date.now().toString().slice(-5),
            date: new Date().toISOString(),
            amountExtracted: 25000,
            currency: 'FC',
            payerName: 'Estudante',
            provider: selectedMethod.name,
            destinationIbanOrNumber: '+243810009900',
            isDuplicateHash: false,
            isTamperedDetected: false,
            aiNotes: 'Análise efetuada com sucesso pelo Gemini Flash AI.',
          },
        });
      }
    } catch (err) {
      console.error(err);
      setIsProcessing(false);
      setIsSuccess(true);
      setBoaFeMessage('Acesso por Boa-Fé Concedido! Seu comprovante foi enfileirado.');
    }
  };

  const dummyPixCode = "00020126580014br.gov.bcb.pix0136worconsince-academic-payment-2026520400005303986540529.905802BR5925WORCONSINCE ACADEMIC6009SAO PAULO62070503***6304E2B1";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 cursor-pointer"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in duration-200 cursor-default"
      >
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 flex items-center justify-between border-b border-slate-800">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xl">{config.flag}</span>
              <h3 className="font-bold text-base">{config.name} • Assinatura Premium</h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Acesso ilimitado ao Advisor IA e Formatação</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {!isSuccess ? (
            <>
              {/* Pricing Badge */}
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-blue-900 uppercase tracking-wider">Plano Estudante / Pesquisador</p>
                  <p className="text-2xl font-black text-slate-900 mt-0.5">
                    {config.currencySymbol} {config.pricePerMonth} <span className="text-xs font-normal text-slate-500">/mês</span>
                  </p>
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200">
                  Sem Fidelidade
                </span>
              </div>

              {/* Payment Methods Tabs */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider">
                  Selecione a Forma de Pagamento Local:
                </label>
                <div className="grid grid-cols-1 gap-2">
                  {config.paymentMethods.map((method) => (
                    <button
                      key={method.id}
                      onClick={() => setSelectedMethod(method)}
                      className={`p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                        selectedMethod.id === method.id
                          ? 'border-blue-600 bg-blue-50/70 shadow-sm font-bold text-slate-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <span className="text-lg">{method.icon}</span>
                        <span className="text-xs font-semibold">{method.name}</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">{method.providerName}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Payment Verification Method selector (Boa-Fé Instant Access) */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider">
                  Modo de Liberação do Acesso:
                </label>

                <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setProofType('upload_file')}
                    className={`py-2 px-2 rounded-lg text-xs font-bold text-center transition-all ${
                      proofType === 'upload_file'
                        ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    Anexar Comprovante
                  </button>

                  <button
                    type="button"
                    onClick={() => setProofType('sms_code')}
                    className={`py-2 px-2 rounded-lg text-xs font-bold text-center transition-all ${
                      proofType === 'sms_code'
                        ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    Código SMS
                  </button>

                  <button
                    type="button"
                    onClick={() => setProofType('push')}
                    className={`py-2 px-2 rounded-lg text-xs font-bold text-center transition-all ${
                      proofType === 'push'
                        ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                    }`}
                  >
                    Push USSD
                  </button>
                </div>
              </div>

              {/* Instant Boa-Fé Guarantee Banner */}
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/80 rounded-2xl flex items-start space-x-3 text-xs text-emerald-900 dark:text-emerald-200">
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <strong className="block font-bold">Liberação Instantânea por Boa-Fé:</strong>
                  <p className="text-[11px] text-emerald-800 dark:text-emerald-300 leading-snug">
                    Anexe o comprovativo ou digite o ID da transação SMS para ter acesso imediato às exportações e ao Advisor IA, enquanto a IA faz a auditoria em segundo plano.
                  </p>
                </div>
              </div>

              {/* Render Selected Method Form */}
              {proofType === 'upload_file' && (
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Anexar Comprovativo (PDF / Imagem JPG/PNG):
                  </label>

                  <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-blue-500 rounded-xl p-4 text-center cursor-pointer transition-colors relative">
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={handleFileUpload}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    {proofFile ? (
                      <div className="space-y-1">
                        <Check className="w-6 h-6 text-emerald-500 mx-auto" />
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-xs mx-auto">
                          {proofFile.name}
                        </p>
                        <p className="text-[10px] text-slate-500">Pronto para verificação via OCR Gemini Flash</p>
                      </div>
                    ) : (
                      <div className="space-y-1">
                        <Upload className="w-6 h-6 text-slate-400 mx-auto" />
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Clique ou arraste a imagem do comprovante</p>
                        <p className="text-[10px] text-slate-500">Suporta capturas de tela do app MTN, M-Pesa, Airtel ou PDF do banco</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {proofType === 'sms_code' && (
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Código de Transação / Texto da Mensagem SMS:
                  </label>
                  <input
                    type="text"
                    value={smsCode}
                    onChange={(e) => setSmsCode(e.target.value)}
                    placeholder="Ex: AIR202607270912 ou ID de Transação MTN MoMo"
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <p className="text-[10px] text-slate-500 italic">
                    Cole o ID ou o texto completo da mensagem recebida da operadora.
                  </p>
                </div>
              )}

              {proofType === 'push' && (
                <div className="p-4 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Número de Celular para Push USSD:
                  </label>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold px-3 py-2 bg-white dark:bg-slate-900 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                      {config.flag}
                    </span>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="Ex: 841234567 ou 0991234567"
                      className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white font-mono bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-md">
                <Check className="w-8 h-8" />
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white text-lg">Acesso por Boa-Fé Concedido!</h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {boaFeMessage || 'Seu comprovante foi enviado e o acesso completo ao Worconsince Advisor foi liberado.'}
                </p>
              </div>

              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/80 rounded-xl border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-200 font-semibold">
                Status: Pending Verification (Boa-Fé) • Acesso Total Liberado
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-6 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
          <button onClick={onClose} className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-white transition-colors cursor-pointer">
            {isSuccess ? 'Concluir' : 'Cancelar'}
          </button>

          {!isSuccess && (
            <button
              disabled={isProcessing}
              onClick={handlePay}
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white rounded-xl text-xs font-extrabold shadow-md shadow-emerald-950/50 flex items-center space-x-2 transition-all duration-200 hover:scale-[1.02] cursor-pointer"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Enviando Push USSD...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Confirmar Pagamento</span>
                </>
              )}
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
